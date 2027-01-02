const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getImportantTierUpdateState, getTierChangeLabel } = require('../src/lib/tier-important-updates');
const { importantTierUpdates } = require('../src/data/tier-important-updates');
const { tierList, visibleTierList } = require('../src/data/tierList');
const { tierListOctober10, tierListBeforeOctober22Reorder, tierListOctober22, tierListNovember4, tierListNovember15, tierListNovember19, tierListNovember24, tierListDecember7, tierListDecember9, tierListDecember16Gunko, tierListDecember16FollowUp, tierListDecember17, tierListDecember18, tierListDecember19, tierListDecember21, tierListDecember26, tierListDecember29, tierListJanuary1 } = require('../src/data/tier-list-archive');
const { characters } = require('../src/data/characters');
const { demoUpdate, demoNow, getDemoScenario } = require('./fixtures/tier-important-updates');
const day = 24 * 60 * 60 * 1000;
const october21Events = importantTierUpdates.filter((event) => event.publishedAt < '2026-10-22');
const october22Events = importantTierUpdates.filter((event) => event.publishedAt < '2026-10-23');
// Synthetic scenarios need synthetic placements, independent of live editorial changes.
const demoRankings = tierList.map((row) => ({
  ...row,
  characterIds: [
    ...row.characterIds.filter((id) => !demoUpdate.changes.some((change) => change.characterId === id)),
    ...demoUpdate.changes.filter((change) => change.toTier === row.tier).map((change) => change.characterId),
  ],
}));
const state = (events, now = demoNow, rankings = demoRankings) => getImportantTierUpdateState(events, rankings, now);

test('no event is inferred from rankings, drafts, invalid dates or scheduled publications', () => {
  for (const scenario of ['empty', 'draft', 'future']) {
    const { events, now } = getDemoScenario(scenario);
    assert.equal(state(events, now).update, null);
    assert.deepEqual(state(events, now).badges, {});
  }
  assert.equal(state([{ ...demoUpdate, publishedAt: 'invalid' }]).update, null);
  assert.equal(state([{ ...demoUpdate, changes: [] }]).update, null);
  assert.equal(state([], demoNow, [...tierList].reverse()).update, null);
});

test('publication is inclusive and the 14-day cutoff is exclusive, retaining the dated summary', () => {
  const start = Date.parse(demoUpdate.publishedAt);
  assert.equal(state([demoUpdate], start - 1).update, null);
  assert.equal(Object.keys(state([demoUpdate], start).badges).length, 5);
  assert.equal(Object.keys(state([demoUpdate], start + 14 * day - 1).badges).length, 5);
  const expired = state([demoUpdate], start + 14 * day);
  assert.deepEqual(expired.badges, {});
  assert.equal(expired.update.id, demoUpdate.id);
});

test('latest explicit published event wins, and replaces all prior badges at its timestamp', () => {
  const next = { ...demoUpdate, id: 'next', publishedAt: '2026-10-03T00:00:00Z', changes: [demoUpdate.changes[3]] };
  const cutoff = Date.parse(next.publishedAt);
  const before = state([next, demoUpdate], cutoff - 1);
  assert.equal(before.update.id, demoUpdate.id);
  assert.ok(Object.values(before.badges).every((badge) => badge.expiresAt === cutoff));
  const after = state([demoUpdate, next], cutoff);
  assert.equal(after.update.id, 'next');
  assert.deepEqual(Object.keys(after.badges), ['seraphim-s-snake']);
  const draft = { ...next, status: 'draft' };
  assert.equal(state([demoUpdate, draft], cutoff).update.id, demoUpdate.id);
  assert.equal(Object.values(state([demoUpdate, draft]).badges)[0].expiresAt, Date.parse(demoUpdate.publishedAt) + 14 * day);
});

test('historical tier mismatch or removal suppresses misleading badges without rewriting the event', () => {
  const { events, now } = getDemoScenario('mismatch');
  const result = state(events, now);
  const id = demoUpdate.changes[0].characterId;
  assert.equal(result.badges[id], undefined);
  assert.equal(result.currentTiers[id], 'SS');
  assert.equal(result.update.changes[0].toTier, 'S');
  const removed = demoRankings.map((row) => ({ ...row, characterIds: row.characterIds.filter((characterId) => characterId !== id) }));
  assert.equal(state([demoUpdate], now, removed).badges[id], undefined);
});

test('all four editorial change kinds are represented; same-tier adjustment can receive a marker', () => {
  assert.deepEqual(new Set(Object.values(state([demoUpdate]).badges).map((badge) => badge.kind)), new Set(['rise', 'fall', 'new', 'adjustment']));
});

test('rise can represent an existing character moving from unranked into a tier', () => {
  const event = {
    ...demoUpdate,
    id: 'unranked-rise',
    changes: [{
      characterId: 'happy-halloween-uta',
      kind: 'rise',
      fromTier: null,
      toTier: 'B',
      reason: 'Buffed into the ranked list.',
    }],
  };
  const result = state([event], Date.parse(event.publishedAt), [{ tier: 'B', characterIds: ['happy-halloween-uta'] }]);
  assert.equal(result.badges['happy-halloween-uta'].kind, 'rise');
  assert.equal(result.update.changes[0].fromTier, null);
});

test('registered production events have explicit, coherent editorial data and official sources', () => {
  const ranks = ['god', 'SS', 'S', 'A', 'B', 'C', 'D'];
  const ids = new Set();
  for (const event of importantTierUpdates) {
    assert.ok(event.id && !ids.has(event.id));
    ids.add(event.id);
    assert.match(event.publishedAt, /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/);
    assert.ok(Number.isFinite(Date.parse(event.publishedAt)));
    assert.ok(event.title.trim() && event.summary.trim() && event.changes.length);
    assert.ok(['draft', 'published'].includes(event.status));
    if (event.officialAdjustment) {
      assert.match(event.officialAdjustment.date, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(event.officialAdjustment.summary.trim());
      assert.equal(new URL(event.officialAdjustment.sourceUrl).protocol, 'https:');
    }
    const affected = new Set();
    for (const change of event.changes) {
      assert.ok(characters[change.characterId] && !affected.has(change.characterId));
      affected.add(change.characterId);
      assert.ok(ranks.includes(change.toTier));
      if (change.reason !== undefined) assert.ok(change.reason.trim());
      if (change.kind === 'new') assert.equal(change.fromTier, null);
      else if (!(change.kind === 'rise' && change.fromTier === null)) assert.ok(ranks.includes(change.fromTier));
      if (change.retainedAssessment) {
        assert.ok(['rise', 'fall'].includes(change.kind));
        assert.ok(change.reason && ranks.includes(change.fromTier));
        const previous = importantTierUpdates
          .filter((entry) => Date.parse(entry.publishedAt) < Date.parse(event.publishedAt))
          .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))[0];
        assert.equal(previous.changes.find(({ characterId }) => characterId === change.characterId)?.kind, change.kind);
      } else if (change.kind === 'rise') {
        if (change.fromTier !== null) assert.ok(ranks.indexOf(change.toTier) <= ranks.indexOf(change.fromTier));
      } else if (change.kind === 'fall') assert.ok(ranks.indexOf(change.toTier) >= ranks.indexOf(change.fromTier));
      else if (change.kind === 'adjustment') assert.equal(change.fromTier, change.toTier);
      else assert.equal(change.kind, 'new');
    }
  }
});

test('buffed characters can rise within a tier and receive an UP badge', () => {
  const event = {
    ...demoUpdate,
    id: 'within-tier-rise',
    changes: [{
      characterId: 'blackbeard-pirates-kuzan',
      kind: 'rise',
      fromTier: 'A',
      toTier: 'A',
      reason: 'Moved higher in A after buffs.',
    }],
  };
  const result = state([event], Date.parse(event.publishedAt), tierListOctober10);
  assert.equal(result.badges['blackbeard-pirates-kuzan'].kind, 'rise');
  assert.equal(result.update.changes[0].toTier, 'A');
});

test('October 10 meta follow-up retains the October 8 review and marks both same-tier directions', () => {
  const followUp = importantTierUpdates.find((event) => event.id === '2026-10-10-oden-meta-follow-up');
  const october8 = importantTierUpdates.find((event) => event.id === '2026-10-08-post-buff-tier-review');
  assert.deepEqual(followUp.changes.slice(2), october8.changes);
  assert.equal(followUp.changes.length, 9);
  assert.equal(followUp.officialAdjustment, undefined);
  const historicalEvents = [followUp, october8];
  const start = Date.parse(followUp.publishedAt);
  assert.equal(state(historicalEvents, start - 1, tierListOctober10).update.id, october8.id);
  const result = state(historicalEvents, start, tierListOctober10);
  assert.equal(result.update.id, followUp.id);
  assert.equal(Object.keys(result.badges).length, 9);
  for (const [id, kind] of [['the-wings-zoro-sanji', 'fall'], ['the-five-elders-st-marcus-mars', 'rise']]) {
    const change = followUp.changes.find((item) => item.characterId === id);
    assert.equal(change.fromTier, 'S');
    assert.equal(change.toTier, 'S');
    assert.equal(change.kind, kind);
    assert.equal(result.badges[id].kind, kind);
    assert.match(change.reason, /Oden's buff/);
    assert.match(change.reason, /not received a balance adjustment/);
  }
  assert.deepEqual(tierListOctober10.find((row) => row.tier === 'S').characterIds, [
    'the-five-elders-st-marcus-mars',
    'future-where-i-m-the-most-free-jewelry-bonney',
    'the-wings-zoro-sanji',
  ]);
  assert.equal(Object.keys(state(historicalEvents, start + 14 * day - 1, tierListOctober10).badges).length, 9);
  assert.deepEqual(state(historicalEvents, start + 14 * day, tierListOctober10).badges, {});
});

test('October 21 meta review retains 8 rises, 7 falls and 2 new entries', () => {
  const update = importantTierUpdates.find((event) => event.id === '2026-10-21-warcury-ju-peter-meta');
  const start = Date.parse(update.publishedAt);
  assert.equal(state(october21Events, start - 1, tierListBeforeOctober22Reorder).update.id, '2026-10-10-oden-meta-follow-up');
  const result = state(october21Events, start, tierListBeforeOctober22Reorder);
  assert.equal(result.update.id, update.id);
  assert.deepEqual(tierListBeforeOctober22Reorder.find(({ tier }) => tier === 'SS').characterIds, [
    'the-five-elders-st-topman-warcury',
    'the-five-elders-st-shepherd-ju-peter',
  ]);
  const warcury = update.changes.find(({ characterId }) => characterId === 'the-five-elders-st-topman-warcury');
  const peter = update.changes.find(({ characterId }) => characterId === 'the-five-elders-st-shepherd-ju-peter');
  assert.match(warcury.reason, /at the top of/);
  assert.match(peter.reason, /immediately after St. Topman Warcury/);
  const expected = {
    rise: ['flame-emperor-sabo', 'winner-island-trafalgar-law', 'unexpected-collaboration-rob-lucci', 'king-of-the-pirates-gol-d-roger', 'legendary-hero-monkey-d-garp', 'film-red-shanks', 'ama-no-murakumo-sword-kizaru', 'navy-hq-fleet-admiral-akainu'],
    fall: ['the-five-elders-st-ethanbaron-v-nusjuro', 'the-four-emperors-monkey-d-luffy', 'the-wings-zoro-sanji', 'blackbeard-pirates-kuzan', 'father-and-daughter-kuma-bonny', 'daimyo-of-kuri-kozuki-oden', 'the-four-emperors-marshall-d-teach'],
    new: ['the-five-elders-st-shepherd-ju-peter', 'the-five-elders-st-topman-warcury'],
  };
  for (const [kind, ids] of Object.entries(expected)) {
    assert.deepEqual(Object.keys(result.badges).filter((id) => result.badges[id].kind === kind).sort(), [...ids].sort());
  }
  assert.equal(Object.keys(result.badges).length, 17);
  assert.equal(update.officialAdjustment, undefined);
  assert.match(update.summary, /relative ranking/);
  assert.match(update.summary, /not character buffs or nerfs/);
  assert.equal(result.badges['the-five-elders-st-marcus-mars'], undefined);
  assert.equal(result.badges['seraphim-s-snake'], undefined);
  assert.equal(result.badges['ama-no-murakumo-sword-kizaru'].kind, 'rise');
  assert.equal(result.badges['navy-hq-fleet-admiral-akainu'].kind, 'rise');
  assert.equal(result.badges['animal-kingdom-pirates-lead-performer-king'], undefined);
  assert.equal(result.badges['the-red-broggy'], undefined);
  assert.equal(result.badges['the-four-emperors-marshall-d-teach'].kind, 'fall');
  assert.equal(result.badges['red-rock-monkey-d-luffy'], undefined);
  assert.equal(result.badges['happy-halloween-uta'], undefined);
  assert.equal(result.badges['the-four-emperors-monkey-d-luffy'].kind, 'fall');
  assert.equal(result.badges['the-wings-zoro-sanji'].kind, 'fall');
  assert.equal(Object.keys(state(october21Events, start + 14 * day - 1, tierListBeforeOctober22Reorder).badges).length, 17);
  assert.deepEqual(state(october21Events, start + 14 * day, tierListBeforeOctober22Reorder).badges, {});
});

test('October 22 placements satisfy all follow-ups, with blue Lucci last in B', () => {
  const row = (tier) => tierListOctober22.find((row) => row.tier === tier);
  assert.deepEqual(row('B').characterIds.slice(0, 3), [
    'ama-no-murakumo-sword-kizaru', 'the-wings-zoro-sanji', 'the-four-emperors-marshall-d-teach',
  ]);
  assert.equal(row('B').characterIds.at(-1), 'awakened-form-rob-lucci');
  const whiteNika = row('B').characterIds.indexOf('the-four-emperors-monkey-d-luffy');
  assert.ok(whiteNika >= 0);
  assert.deepEqual(row('B').characterIds.slice(whiteNika, whiteNika + 3), [
    'the-four-emperors-monkey-d-luffy', 'great-pirate-edward-newgate', 'egghead-tony-tony-chopper',
  ]);
  assert.deepEqual(row('B').characterIds.slice(2, 4), [
    'the-four-emperors-marshall-d-teach', 'king-of-the-pirates-gol-d-roger',
  ]);
  assert.deepEqual(row('C').characterIds.slice(0, 3), [
    'blackbeard-pirates-kuzan', 'legendary-hero-monkey-d-garp', 'daimyo-of-kuri-kozuki-oden',
  ]);
  assert.equal(row('A').characterIds.at(-1), 'unexpected-collaboration-rob-lucci');
  assert.notEqual(row('C').hidden, true);
  assert.deepEqual(tierListOctober22.filter((row) => row.hidden).map((row) => row.tier), ['god', 'D']);
});

test('October 22 reorder preserves the roster and all other characters’ relative tier order', () => {
  const moved = new Set([
    'ama-no-murakumo-sword-kizaru', 'awakened-form-rob-lucci', 'the-wings-zoro-sanji',
    'the-four-emperors-monkey-d-luffy', 'great-pirate-edward-newgate', 'blackbeard-pirates-kuzan',
    'daimyo-of-kuri-kozuki-oden', 'unexpected-collaboration-rob-lucci',
    'legendary-hero-monkey-d-garp', 'the-four-emperors-marshall-d-teach',
  ]);
  const placements = tierListOctober22.flatMap((row) => row.characterIds);
  assert.equal(new Set(placements).size, placements.length);
  assert.deepEqual([...placements].sort(), tierListBeforeOctober22Reorder.flatMap((row) => row.characterIds).sort());
  for (const row of tierListOctober22) {
    for (const id of row.characterIds) assert.ok(characters[id], id);
    const previous = tierListBeforeOctober22Reorder.find((old) => old.tier === row.tier);
    assert.equal(row.colorClass, previous.colorClass);
    assert.equal(row.hidden, previous.hidden);
    assert.deepEqual(row.characterIds.filter((id) => !moved.has(id)), previous.characterIds.filter((id) => !moved.has(id)));
  }
  assert.equal(placements.includes('red-rock-monkey-d-luffy'), false);
  assert.equal(characters['red-rock-monkey-d-luffy']?.element, 'black');
  for (const row of tierListOctober10) {
    for (const id of row.characterIds) assert.ok(characters[id], id);
  }
  assert.equal(tierListOctober10.find((row) => row.tier === 'D').characterIds.length, 6);
  assert.equal(tierListOctober10.find((row) => row.tier === 'C').characterIds.length, 13);
});

test('October 22 reorder retains the five historical tier mismatches before the explicit marker follow-up', () => {
  const update = importantTierUpdates.find((event) => event.id === '2026-10-21-warcury-ju-peter-meta');
  const start = Date.parse(update.publishedAt);
  const previous = state(october21Events, start, tierListBeforeOctober22Reorder);
  const current = state(october21Events, start, tierListOctober22);
  assert.equal(current.update, update);
  assert.equal(october21Events.length, 4);
  assert.equal(update.changes.length, 17);
  const suppressed = [
    'unexpected-collaboration-rob-lucci', 'the-four-emperors-monkey-d-luffy', 'daimyo-of-kuri-kozuki-oden',
    'legendary-hero-monkey-d-garp', 'blackbeard-pirates-kuzan',
  ];
  const expected = { ...previous.badges };
  for (const id of suppressed) {
    assert.ok(expected[id]);
    delete expected[id];
    assert.notEqual(current.currentTiers[id], update.changes.find((change) => change.characterId === id).toTier);
  }
  assert.deepEqual(current.badges, expected);
  assert.equal(Object.keys(current.badges).length, 12);
  assert.equal(current.badges['ama-no-murakumo-sword-kizaru'].kind, 'rise');
  assert.equal(current.badges['the-wings-zoro-sanji'].kind, 'fall');
  assert.equal(current.badges['the-four-emperors-marshall-d-teach'].kind, 'fall');
  for (const id of ['awakened-form-rob-lucci', 'great-pirate-edward-newgate', 'egghead-tony-tony-chopper']) {
    assert.equal(current.badges[id], undefined);
  }
  assert.deepEqual(state(october21Events, start + 14 * day - 1, tierListOctober22).badges, expected);
  const expired = state(october21Events, start + 14 * day, tierListOctober22);
  assert.deepEqual(expired.badges, {});
  assert.equal(expired.update, update);
});

test('October 22 explicit assessments carry prior markers whose placements still match', () => {
  const followUp = importantTierUpdates.find((event) => event.id === '2026-10-22-tier-assessment-follow-up');
  const start = Date.parse(followUp.publishedAt);
  const before = state(october22Events, start - 1, tierListOctober22);
  const current = state(october22Events, start, tierListOctober22);
  assert.equal(before.update.id, '2026-10-21-warcury-ju-peter-meta');
  assert.equal(Object.keys(before.badges).length, 12);
  assert.ok(Object.values(before.badges).every((badge) => badge.expiresAt === start));
  assert.equal(current.update, followUp);
  assert.equal(october22Events.length, 5);
  assert.equal(followUp.changes.length, 17);
  assert.equal(new Set(followUp.changes.map((change) => change.characterId)).size, 17);
  const requested = {
    'the-four-emperors-monkey-d-luffy': ['fall', 'B'],
    'blackbeard-pirates-kuzan': ['fall', 'C'],
    'great-pirate-gol-d-roger': ['fall', 'C'],
    'legendary-hero-monkey-d-garp': ['rise', 'C'],
    'animal-kingdom-pirates-lead-performer-king': ['rise', 'A'],
  };
  for (const [id, [kind, tier]] of Object.entries(requested)) {
    assert.equal(current.badges[id].kind, kind, id);
    const change = followUp.changes.find((change) => change.characterId === id);
    assert.equal(change.fromTier, tier);
    assert.equal(change.toTier, tier);
    assert.equal(current.currentTiers[id], tier);
    assert.match(change.reason, /tier and position are unchanged/);
  }
  // The later Kizaru correction records A. The archived October 22 table had him in B.
  const kizaru = 'ama-no-murakumo-sword-kizaru';
  assert.equal(before.badges[kizaru].kind, 'rise');
  assert.equal(current.badges[kizaru], undefined);
  const retained = Object.entries(before.badges).filter(([id]) => id !== kizaru);
  for (const [id, badge] of retained) {
    assert.equal(current.badges[id].kind, badge.kind, id);
    assert.match(followUp.changes.find((change) => change.characterId === id).reason, /carried forward from the October 21 review/);
  }
  assert.deepEqual(Object.keys(current.badges).sort(), [...retained.map(([id]) => id), ...Object.keys(requested)].sort());
  assert.deepEqual(['rise', 'fall', 'new'].map((kind) => Object.values(current.badges).filter((badge) => badge.kind === kind).length), [7, 7, 2]);
  for (const id of ['unexpected-collaboration-rob-lucci', 'daimyo-of-kuri-kozuki-oden', 'awakened-form-rob-lucci', 'great-pirate-edward-newgate', 'egghead-tony-tony-chopper']) {
    assert.equal(current.badges[id], undefined, id);
  }
  assert.equal(followUp.officialAdjustment, undefined);
  assert.match(followUp.summary, /not character buffs or nerfs/);
  assert.equal(Object.keys(state(october22Events, start + 14 * day - 1, tierListOctober22).badges).length, 16);
  const expired = state(october22Events, start + 14 * day, tierListOctober22);
  assert.deepEqual(expired.badges, {});
  assert.equal(expired.update, followUp);
});

test('November 19 placements follow the requested A/B/C order without dropping existing characters', () => {
  const placements = tierListNovember19.flatMap(({ characterIds }) => characterIds);
  assert.equal(placements.length, 36);
  assert.equal(new Set(placements).size, placements.length);
  assert.ok(placements.every((id) => characters[id]));
  assert.equal(characters['vegapunk-s-spy-stussy'].role, 'defender');
  assert.deepEqual(tierListNovember19.map(({ tier, characterIds }) => [tier, characterIds]), [
    ['god', []],
    ['SS', [
      'future-where-i-m-the-most-free-jewelry-bonney',
      'awakened-form-rob-lucci',
      'the-five-elders-st-shepherd-ju-peter',
    ]],
    ['S', [
      'flame-emperor-sabo',
      'the-five-elders-st-topman-warcury',
      'film-red-shanks',
    ]],
    ['A', [
      'the-four-emperors-monkey-d-luffy',
      'winner-island-trafalgar-law',
      'animal-kingdom-pirates-lead-performer-king',
      'great-pirate-edward-newgate',
      'the-five-elders-st-ethanbaron-v-nusjuro',
      'ama-no-murakumo-sword-kizaru',
      'vegapunk-s-spy-stussy',
    ]],
    ['B', [
      'battle-of-monsters-on-onigashima-kaido',
      'the-five-elders-st-marcus-mars',
      'seraphim-s-snake',
      'father-and-daughter-kuma-bonny',
      'unexpected-collaboration-rob-lucci',
      'the-four-emperors-marshall-d-teach',
      'the-wings-zoro-sanji',
      'king-of-the-pirates-gol-d-roger',
      'kaido-s-son-yamato',
      'egghead-sanji',
      'egghead-tony-tony-chopper',
      'happy-halloween-uta',
    ]],
    ['C', [
      'seraphim-s-shark',
      'genius-scientist-vegapunk',
      'great-pirate-gol-d-roger',
      'punk-02-lilith',
      'legendary-hero-monkey-d-garp',
      'asl-ace-sabo-luffy',
      'blackbeard-pirates-kuzan',
      'red-rock-monkey-d-luffy',
      'navy-hq-fleet-admiral-akainu',
      'man-who-dreams-of-becoming-the-king-of-the-pirates-monkey-d-luffy',
      'divine-departure-shanks',
    ]],
    ['D', []],
  ]);
  assert.deepEqual(visibleTierList.map(({ tier }) => tier), ['SS', 'S', 'A', 'B', 'C']);
});

const november14Rankings = tierListNovember15.map((row) => ({
  ...row,
  characterIds: {
    SS: ['the-five-elders-st-shepherd-ju-peter', 'future-where-i-m-the-most-free-jewelry-bonney'],
    S: ['awakened-form-rob-lucci', 'the-five-elders-st-topman-warcury', 'flame-emperor-sabo', 'film-red-shanks'],
  }[row.tier] ?? row.characterIds,
}));

const rankingsBeforeLucciMove = november14Rankings.map((row) => ({
  ...row,
  characterIds: row.tier === 'SS'
    ? [...row.characterIds, 'awakened-form-rob-lucci']
    : row.characterIds.filter((id) => id !== 'awakened-form-rob-lucci'),
}));

test('November 12 shows the requested markers after removing nine directions and both New markers', () => {
  const update = importantTierUpdates.find(({ id }) => id === '2026-11-12-shanks-lucci-tier-review');
  const start = Date.parse(update.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListNovember4);
  const previousRankings = rankingsBeforeLucciMove.map((row) => ({
    ...row,
    characterIds: row.tier === 'A'
      ? ['film-red-shanks', ...row.characterIds]
      : row.characterIds.filter((id) => id !== 'film-red-shanks' && id !== 'genius-scientist-vegapunk'),
  }));
  const after = state(importantTierUpdates, start, previousRankings);
  const ranks = tierList.map(({ tier }) => tier);
  assert.equal(before.update.id, '2026-11-04-ryokugyu-b-tier-rise');
  assert.equal(after.update, update);
  assert.equal(before.badges['the-five-elders-st-topman-warcury'].kind, 'new');
  assert.equal(before.badges['the-five-elders-st-shepherd-ju-peter'].kind, 'new');
  assert.equal(after.badges['the-five-elders-st-topman-warcury'].kind, 'fall');
  assert.equal(after.badges['the-five-elders-st-shepherd-ju-peter'], undefined);

  const removedMarkers = new Set([
    'the-wings-zoro-sanji',
    'ama-no-murakumo-sword-kizaru',
    'egghead-sanji',
    'father-and-daughter-kuma-bonny',
    'the-four-emperors-marshall-d-teach',
    'great-pirate-gol-d-roger',
    'legendary-hero-monkey-d-garp',
    'asl-ace-sabo-luffy',
    'red-rock-monkey-d-luffy',
  ]);
  for (const id of removedMarkers) {
    assert.ok(after.currentTiers[id], id);
    assert.equal(after.badges[id], undefined, id);
    assert.ok(!update.changes.some(({ characterId }) => characterId === id), id);
  }

  for (const [id, toTier] of Object.entries(after.currentTiers)) {
    if (removedMarkers.has(id)) continue;
    const fromTier = before.currentTiers[id];
    const previousKind = before.badges[id]?.kind;
    if (fromTier === toTier) {
      assert.equal(after.badges[id]?.kind, previousKind === 'new' ? undefined : previousKind, id);
    } else {
      const kind = !fromTier || ranks.indexOf(toTier) < ranks.indexOf(fromTier) ? 'rise' : 'fall';
      const change = update.changes.find(({ characterId }) => characterId === id);
      assert.equal(after.badges[id].kind, kind, id);
      assert.equal(change.fromTier, fromTier ?? null, id);
      assert.equal(change.toTier, toTier, id);
    }
  }
  assert.equal(Object.keys(after.badges).length, 15);
  assert.ok(Object.keys(after.badges).every((id) => after.currentTiers[id]));
});

test('the November 14 follow-up marks the Shanks promotion and carries the other active markers', () => {
  const update = importantTierUpdates.find(({ id }) => id === '2026-11-14-film-red-shanks-s-tier');
  const previous = importantTierUpdates.find(({ id }) => id === '2026-11-12-shanks-lucci-tier-review');
  const start = Date.parse(update.publishedAt);
  const result = state(importantTierUpdates, start, rankingsBeforeLucciMove);
  assert.equal(result.update, update);
  assert.deepEqual(update.changes[0], {
    characterId: 'film-red-shanks', kind: 'rise', fromTier: 'A', toTier: 'S',
  });
  assert.deepEqual(update.changes.slice(1), previous.changes.filter(({ characterId }) => characterId !== 'film-red-shanks'));
  assert.equal(result.currentTiers['film-red-shanks'], 'S');
  assert.equal(result.badges['film-red-shanks'].kind, 'rise');
  assert.equal(result.badges['genius-scientist-vegapunk'], undefined);
  assert.equal(Object.keys(result.badges).length, 15);
});

test('the Lucci follow-up keeps his Up marker from B to S and preserves all fourteen other markers', () => {
  const update = importantTierUpdates.find(({ id }) => id === '2026-11-14-awakened-lucci-s-tier');
  const start = Date.parse(update.publishedAt);
  const before = state(importantTierUpdates, start - 1, rankingsBeforeLucciMove);
  const after = state(importantTierUpdates, start, november14Rankings);
  const lucci = 'awakened-form-rob-lucci';
  assert.equal(before.badges[lucci].kind, 'rise');
  assert.equal(after.update, update);
  assert.deepEqual(update.changes[0], {
    characterId: lucci, kind: 'rise', fromTier: 'B', toTier: 'S',
  });
  assert.equal(after.currentTiers[lucci], 'S');
  assert.deepEqual(
    Object.fromEntries(Object.entries(after.badges).map(([id, badge]) => [id, badge.kind])),
    Object.fromEntries(Object.entries(before.badges).map(([id, badge]) => [id, badge.kind])),
  );
});

test('November 15 retains every Up and Down marker while placing Lucci in SS', () => {
  const update = importantTierUpdates.find(({ id }) => id === '2026-11-15-bonney-lucci-sabo-placement');
  const start = Date.parse(update.publishedAt);
  const before = state(importantTierUpdates, start - 1, november14Rankings);
  const after = state(importantTierUpdates, start, tierListNovember15);
  const markerKinds = (badges) => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(after.update, update);
  assert.equal(after.currentTiers['awakened-form-rob-lucci'], 'SS');
  assert.equal(after.badges['awakened-form-rob-lucci'].kind, 'rise');
  assert.equal(Object.keys(after.badges).length, 15);
  assert.deepEqual(markerKinds(after.badges), markerKinds(before.badges));
  assert.deepEqual(state([update], start + 14 * day, tierListNovember15).badges, {});
});

test('November 19 keeps all 15 existing directions and adds only Stussy Up', () => {
  const update = importantTierUpdates.find(({ id }) => id === '2026-11-19-tier-list-reorder-stussy-up');
  const start = Date.parse(update.publishedAt);
  const previous = state(importantTierUpdates, start - 1, tierListNovember15);
  const current = state(importantTierUpdates, start, tierListNovember19);
  assert.equal(current.update, update);
  assert.equal(Object.keys(previous.badges).length, 15);
  assert.equal(Object.keys(current.badges).length, 16);
  for (const [id, badge] of Object.entries(previous.badges)) {
    assert.equal(current.badges[id]?.kind, badge.kind, id);
  }
  assert.equal(current.badges['vegapunk-s-spy-stussy'].kind, 'rise');
  assert.equal(current.badges['the-five-elders-st-ethanbaron-v-nusjuro'].kind, 'fall');
  assert.equal(current.badges['the-five-elders-st-marcus-mars'], undefined);
  assert.equal(current.badges['unexpected-collaboration-rob-lucci'], undefined);
});

test('November 24 places the five requested characters and preserves all other placements and assessments', () => {
  const update = importantTierUpdates.find(({ id }) => id === '2026-11-24-tier-list-reorder-s-bear-kizaru-up');
  const start = Date.parse(update.publishedAt);
  const previous = state(importantTierUpdates, start - 1, tierListNovember19);
  const current = state(importantTierUpdates, start, tierListNovember24);
  const moved = new Set(["seraphim-s-bear","seraphim-s-hawk","blackbeard-pirates-kuzan","ama-no-murakumo-sword-kizaru","great-pirate-gol-d-roger"]);
  const previousIds = tierListNovember19.flatMap(({ characterIds }) => characterIds);
  const currentIds = tierListNovember24.flatMap(({ characterIds }) => characterIds);
  assert.equal(currentIds.length, previousIds.length + 2);
  assert.equal(new Set(currentIds).size, currentIds.length);
  assert.ok(currentIds.every((id) => characters[id]));
  assert.ok(previousIds.every((id) => currentIds.includes(id)));
  for (const row of tierListNovember19) {
    const actual = tierListNovember24.find(({ tier }) => tier === row.tier);
    assert.deepEqual(actual.characterIds.filter((id) => !moved.has(id)), row.characterIds.filter((id) => !moved.has(id)));
  }
  for (const [tier, id, target] of [
    ['A', 'ama-no-murakumo-sword-kizaru', 'animal-kingdom-pirates-lead-performer-king'],
    ['B', 'seraphim-s-bear', 'king-of-the-pirates-gol-d-roger'],
    ['B', 'great-pirate-gol-d-roger', 'kaido-s-son-yamato'],
    ['C', 'seraphim-s-hawk', 'legendary-hero-monkey-d-garp'],
  ]) {
    const placements = tierListNovember24.find((row) => row.tier === tier).characterIds;
    assert.ok(placements.includes(id));
    assert.equal(placements.indexOf(id) + 1, placements.indexOf(target));
  }
  assert.equal(tierListNovember24.find(({ tier }) => tier === 'C').characterIds[0], 'blackbeard-pirates-kuzan');
  const markerKinds = (badges) => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(current.update, update);
  assert.equal(Object.keys(previous.badges).length, 16);
  assert.deepEqual(markerKinds(current.badges), {
    ...markerKinds(previous.badges),
    'seraphim-s-bear': 'rise',
    'ama-no-murakumo-sword-kizaru': 'rise',
  });
  assert.equal(current.badges['blackbeard-pirates-kuzan'].kind, 'fall');
  assert.equal(current.badges['seraphim-s-hawk'], undefined);
  assert.equal(current.badges['great-pirate-gol-d-roger'], undefined);
});

test('December 7 moves only the five requested characters and preserves the other assessment markers', () => {
  const update = importantTierUpdates.find(({ id }) => id === '2026-12-07-tier-list-b-tier-reorder');
  const start = Date.parse(update.publishedAt);
  const previous = state(importantTierUpdates, start - 1, tierListNovember24);
  const current = state(importantTierUpdates, start, tierListDecember7);
  const shanks = 'divine-departure-shanks';
  const kuzan = 'blackbeard-pirates-kuzan';
  const stussy = 'vegapunk-s-spy-stussy';
  const jabra = 'cp9-jabra';
  const blueno = 'cp9-blueno';
  const changed = new Set([shanks, kuzan, stussy, jabra, blueno]);
  const previousIds = tierListNovember24.flatMap(({ characterIds }) => characterIds);
  const currentIds = tierListDecember7.flatMap(({ characterIds }) => characterIds);

  assert.deepEqual(new Set(currentIds), new Set([...previousIds.filter((id) => id !== shanks), jabra, blueno]));
  assert.equal(new Set(currentIds).size, currentIds.length);
  assert.ok(currentIds.every((id) => characters[id]));
  assert.deepEqual(
    tierListDecember7.map((row) => ({ ...row, characterIds: row.characterIds.filter((id) => !changed.has(id)) })),
    tierListNovember24.map((row) => ({ ...row, characterIds: row.characterIds.filter((id) => !changed.has(id)) })),
  );

  const bTier = tierListDecember7.find(({ tier }) => tier === 'B').characterIds;
  for (const sequence of [
    [kuzan, 'unexpected-collaboration-rob-lucci', stussy],
    ['the-four-emperors-marshall-d-teach', jabra],
    ['happy-halloween-uta', blueno],
  ]) {
    const index = bTier.indexOf(sequence[0]);
    assert.ok(index >= 0, sequence[0]);
    assert.deepEqual(bTier.slice(index, index + sequence.length), sequence);
  }

  assert.equal(current.update, update);
  assert.equal(previous.badges[kuzan].kind, 'fall');
  assert.equal(previous.badges[shanks].kind, 'rise');
  assert.equal(previous.badges[stussy].kind, 'rise');
  const markerKinds = (badges) => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  const expected = markerKinds(previous.badges);
  delete expected[kuzan];
  delete expected[shanks];
  assert.deepEqual(markerKinds(current.badges), expected);
  assert.equal(current.currentTiers[shanks], undefined);
  assert.equal(current.badges[stussy].kind, 'rise');
});

test('December 9 places Gaban after Nusjuro, raises Kyros, and moves S-Bear to the end of B', () => {
  const gaban = 'the-pirate-king-s-left-arm-scopper-gaban';
  const nusjuro = 'the-five-elders-st-ethanbaron-v-nusjuro';
  const kyros = 'legendary-gladiator-kyros';
  const sBear = 'seraphim-s-bear';
  const expected = structuredClone(tierListDecember7);
  const aTier = expected.find(({ tier }) => tier === 'A').characterIds;
  const bTier = expected.find(({ tier }) => tier === 'B').characterIds;
  aTier.splice(aTier.indexOf(nusjuro) + 1, 0, gaban);
  bTier.splice(bTier.indexOf(sBear), 1);
  bTier.unshift(kyros);
  bTier.push(sBear);
  assert.deepEqual(tierListDecember9, expected);

  const update = importantTierUpdates.find(({ id }) => id === '2026-12-09-tier-list-gaban-kyros');
  const start = Date.parse(update.publishedAt);
  const previous = state(importantTierUpdates, start - 1, tierListDecember7);
  const current = state(importantTierUpdates, start, tierListDecember9);
  const markerKinds = (badges) => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(current.update, update);
  assert.deepEqual(markerKinds(current.badges), { ...markerKinds(previous.badges), [kyros]: 'rise' });
});

test('dated public summary preserves history and distinguishes it from current tiers and ordering', () => {
  const fs = require('node:fs');
  const ts = require('typescript');
  const React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  require.extensions['.tsx'] = (module, filename) => {
    const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
      fileName: filename,
    });
    module._compile(outputText, filename);
  };
  require.extensions['.css'] = module => { module.exports = {}; };
  const ImportantTierUpdate = require('../src/components/tier-list/ImportantTierUpdate.tsx').default;
  const update = importantTierUpdates.find((event) => event.id === '2026-10-21-warcury-ju-peter-meta');
  const current = state(october22Events, Date.parse(update.publishedAt), tierListOctober22);
  for (const compact of [true, false]) {
    const html = renderToStaticMarkup(React.createElement(ImportantTierUpdate, {update, currentTiers: current.currentTiers, compact}));
    assert.match(html, /assessment at publication, including order within tiers/);
    assert.match(html, /Current placements and order are shown in the Tier List above/);
    assert.match(html, /October 21, 2026/);
    assert.match(html, /At publication: S. Current tier: A/);
    assert.match(html, /At publication: C. Current tier: B/);
    assert.match(html, /At publication: B. Current tier: C/);
    assert.match(html, /Show 14 more characters/);
    if (compact) assert.match(html, /8 Up · 7 Down · 2 New/);
    else assert.match(html, /Zoro &amp; Sanji move to the end of B Tier/);
  }
  const followUp = importantTierUpdates.find((event) => event.id === '2026-10-22-tier-assessment-follow-up');
  const latest = state(october22Events, Date.parse(followUp.publishedAt), tierListOctober22);
  for (const compact of [true, false]) {
    const html = renderToStaticMarkup(React.createElement(ImportantTierUpdate, {update: followUp, currentTiers: latest.currentTiers, compact}));
    assert.match(html, /October 22, 2026/);
    assert.match(html, /current tiers and positions are unchanged/);
    assert.match(html, /12 other active markers are carried forward/);
    assert.match(html, /Show 14 more characters/);
    assert.equal((html.match(/Higher within tier/g) || []).length, 2);
    assert.equal((html.match(/Lower within tier/g) || []).length, 3);
    assert.match(html, /At publication: A. Current tier: B/);
    if (compact) assert.match(html, /8 Up · 7 Down · 2 New/);
  }
  const retainedUpdate = importantTierUpdates.find(({ id }) => id === '2026-12-17-gunko-meta-follow-up');
  const retainedState = state(importantTierUpdates, Date.parse(retainedUpdate.publishedAt), tierListDecember17);
  const retainedHtml = renderToStaticMarkup(React.createElement(ImportantTierUpdate, { update: retainedUpdate, currentTiers: retainedState.currentTiers }));
  assert.match(retainedHtml, /Up retained/);
  assert.match(retainedHtml, /Moves from SS to the top of S Tier while retaining/);
  const TierUpdateBadge = require('../src/components/tier-list/TierUpdateBadge.tsx').default;
  const badgeHtml = renderToStaticMarkup(React.createElement(TierUpdateBadge, { badge: retainedState.badges['awakened-form-rob-lucci'], characterName: 'Rob Lucci', preview: true }));
  assert.match(badgeHtml, /Rob Lucci: Up retained/);
});


test('December 16 Gunko ranking follows the screenshot and explicit editorial changes', () => {
  const expected = {
    "SS": [
      "holy-knight-st-gunko",
      "awakened-form-rob-lucci"
    ],
    "S": [
      "flame-emperor-sabo",
      "the-five-elders-st-shepherd-ju-peter",
      "the-five-elders-st-topman-warcury",
      "the-four-emperors-monkey-d-luffy"
    ],
    "A": [
      "winner-island-trafalgar-law",
      "future-where-i-m-the-most-free-jewelry-bonney",
      "the-wings-zoro-sanji",
      "ama-no-murakumo-sword-kizaru",
      "great-pirate-edward-newgate",
      "the-five-elders-st-marcus-mars",
      "animal-kingdom-pirates-lead-performer-king"
    ],
    "B": [
      "battle-of-monsters-on-onigashima-kaido",
      "father-and-daughter-kuma-bonny",
      "unexpected-collaboration-rob-lucci",
      "film-z-zephyr",
      "seraphim-s-snake",
      "the-five-elders-st-ethanbaron-v-nusjuro",
      "film-red-shanks",
      "great-pirate-gol-d-roger",
      "the-pirate-king-s-left-arm-scopper-gaban",
      "the-four-emperors-marshall-d-teach",
      "blackbeard-pirates-kuzan",
      "vegapunk-s-spy-stussy",
      "asl-ace-sabo-luffy",
      "egghead-tony-tony-chopper"
    ],
    "C": [
      "the-five-elders-st-jaygarcia-saturn",
      "unexpected-collaboration-kaku",
      "egghead-sanji",
      "navy-hq-fleet-admiral-akainu",
      "happy-halloween-uta",
      "kaido-s-son-yamato",
      "germa-66-vinsmoke-niji",
      "daimyo-of-kuri-kozuki-oden",
      "the-iron-giant-emet",
      "the-blue-dorry",
      "the-red-broggy",
      "seraphim-s-shark",
      "punk-02-lilith",
      "naval-science-team-battle-weapon-pacifista-mk-iii"
    ]
  };
  assert.deepEqual(Object.fromEntries(tierListDecember16Gunko.filter(row => !row.hidden && row.characterIds.length > 0).map(({tier, characterIds}) => [tier, characterIds])), expected);
  assert.equal(tierListDecember16Gunko.find(({tier}) => tier === 'D').hidden, true);
  assert.deepEqual(tierListDecember16Gunko.find(({tier}) => tier === 'D').characterIds, []);
  const ids = tierListDecember16Gunko.flatMap(({characterIds}) => characterIds);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(id => characters[id]));
  const event = importantTierUpdates.find(({id}) => id === '2026-12-16-gunko-meta-tier-review');
  const result = state(importantTierUpdates, Date.parse(event.publishedAt), tierListDecember16Gunko);
  assert.equal(result.update, event);
  assert.deepEqual(Object.fromEntries(Object.entries(result.badges).map(([id, badge]) => [id, badge.kind])), {
    "holy-knight-st-gunko": "new",
    "awakened-form-rob-lucci": "rise",
    "the-four-emperors-monkey-d-luffy": "rise",
    "the-wings-zoro-sanji": "rise",
    "the-five-elders-st-marcus-mars": "rise",
    "unexpected-collaboration-rob-lucci": "rise",
    "film-z-zephyr": "rise",
    "seraphim-s-snake": "rise",
    "battle-of-monsters-on-onigashima-kaido": "rise",
    "the-five-elders-st-jaygarcia-saturn": "rise",
    "unexpected-collaboration-kaku": "rise",
    "the-five-elders-st-ethanbaron-v-nusjuro": "fall",
    "film-red-shanks": "fall",
    "the-pirate-king-s-left-arm-scopper-gaban": "fall",
    "blackbeard-pirates-kuzan": "fall",
    "the-four-emperors-marshall-d-teach": "fall"
  });
});

test('December 16 follow-up swaps Warcury and Zoro & Sanji and places Ju Peter immediately after them', () => {
  const expected = structuredClone(tierListDecember16Gunko);
  const s = expected.find(row => row.tier === 'S').characterIds;
  const a = expected.find(row => row.tier === 'A').characterIds;
  const warcury = 'the-five-elders-st-topman-warcury';
  const wings = 'the-wings-zoro-sanji';
  const peter = 'the-five-elders-st-shepherd-ju-peter';
  s[s.indexOf(warcury)] = wings;
  a[a.indexOf(wings)] = warcury;
  s.splice(s.indexOf(peter), 1);
  s.splice(s.indexOf(wings) + 1, 0, peter);
  assert.deepEqual(tierListDecember16FollowUp, expected);
  const event = importantTierUpdates.find(({id}) => id === '2026-12-16-warcury-zoro-sanji-follow-up');
  const start = Date.parse(event.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListDecember16Gunko);
  const after = state(importantTierUpdates, start, tierListDecember16FollowUp);
  const kinds = badges => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(after.update, event);
  assert.deepEqual(kinds(after.badges), { ...kinds(before.badges), [warcury]: 'fall', [wings]: 'rise' });
  assert.equal(after.currentTiers[wings], 'S');
  assert.equal(after.currentTiers[warcury], 'A');
  assert.equal(after.badges[peter], undefined);
});

test('December 17 moves only requested placements and preserves assessment directions except the three Down markers', () => {
  const expected = structuredClone(tierListDecember16FollowUp);
  const rank = (name) => expected.find(({ tier }) => tier === name).characterIds;
  const moved = ['awakened-form-rob-lucci', 'the-five-elders-st-marcus-mars', 'the-five-elders-st-shepherd-ju-peter', 'flame-emperor-sabo', 'the-four-emperors-monkey-d-luffy', 'winner-island-trafalgar-law', 'ama-no-murakumo-sword-kizaru'];
  for (const row of expected) row.characterIds = row.characterIds.filter((id) => !moved.includes(id));
  rank('S').unshift('awakened-form-rob-lucci', 'the-five-elders-st-marcus-mars', 'the-five-elders-st-shepherd-ju-peter');
  rank('S').push('flame-emperor-sabo');
  rank('A').unshift('the-four-emperors-monkey-d-luffy');
  rank('A').push('winner-island-trafalgar-law');
  rank('B').splice(rank('B').indexOf('father-and-daughter-kuma-bonny') + 1, 0, 'ama-no-murakumo-sword-kizaru');
  assert.deepEqual(tierListDecember17, expected);
  const ids = tierListDecember17.flatMap(({ characterIds }) => characterIds);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(id => characters[id]));
  assert.equal(ids.length, tierListDecember16FollowUp.flatMap(({ characterIds }) => characterIds).length);
  const event = importantTierUpdates.find(({ id }) => id === '2026-12-17-gunko-meta-follow-up');
  const start = Date.parse(event.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListDecember16FollowUp);
  const after = state(importantTierUpdates, start, tierListDecember17);
  const kinds = badges => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(after.update, event);
  assert.deepEqual(kinds(after.badges), { ...kinds(before.badges), 'ama-no-murakumo-sword-kizaru': 'fall', 'winner-island-trafalgar-law': 'fall', 'flame-emperor-sabo': 'fall' });
  assert.equal(after.badges['the-five-elders-st-shepherd-ju-peter'], undefined);
  assert.equal(after.badges['awakened-form-rob-lucci'].retainedAssessment, true);
  assert.equal(getTierChangeLabel(after.badges['awakened-form-rob-lucci']).label, 'Up retained');
  assert.equal(after.badges['the-four-emperors-monkey-d-luffy'].retainedAssessment, true);
  assert.equal(getTierChangeLabel(after.badges['the-four-emperors-monkey-d-luffy']).label, 'Up retained');
  assert.equal(after.currentTiers['the-four-emperors-monkey-d-luffy'], 'A');
  assert.equal(after.currentTiers['awakened-form-rob-lucci'], 'S');
  assert.equal(after.currentTiers['the-five-elders-st-marcus-mars'], 'S');
  assert.equal(after.currentTiers['ama-no-murakumo-sword-kizaru'], 'B');
  assert.equal(after.currentTiers['winner-island-trafalgar-law'], 'A');
  assert.deepEqual(state([event], start + 14 * day, tierListDecember17).badges, {});
});

test('December 18 swaps only Whitebeard and black Lucci while retaining all assessment directions', () => {
  const expected = structuredClone(tierListDecember17);
  const whitebeard = 'great-pirate-edward-newgate';
  const lucci = 'unexpected-collaboration-rob-lucci';
  const a = expected.find(({ tier }) => tier === 'A').characterIds;
  const b = expected.find(({ tier }) => tier === 'B').characterIds;
  a[a.indexOf(whitebeard)] = lucci;
  b[b.indexOf(lucci)] = whitebeard;
  assert.deepEqual(tierListDecember18, expected);
  const event = importantTierUpdates.find(({ id }) => id === '2026-12-18-whitebeard-black-lucci-swap');
  const start = Date.parse(event.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListDecember17);
  const after = state(importantTierUpdates, start, tierListDecember18);
  const kinds = badges => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(after.update, event);
  assert.deepEqual(kinds(after.badges), kinds(before.badges));
  assert.equal(after.currentTiers[lucci], 'A');
  assert.equal(after.badges[lucci].kind, 'rise');
  assert.equal(after.currentTiers[whitebeard], 'B');
  assert.equal(after.badges[whitebeard], undefined);
  assert.equal(after.badges['awakened-form-rob-lucci'].retainedAssessment, true);
  assert.equal(after.badges['the-four-emperors-monkey-d-luffy'].retainedAssessment, true);
  assert.deepEqual(state([event], start + 14 * day, tierListDecember18).badges, {});
});

test('December 19 reorders Nusjuro and Gaban and adds blue Pica and white Oden to B Tier without changing markers', () => {
  const expected = structuredClone(tierListDecember18);
  const b = expected.find(({ tier }) => tier === 'B').characterIds;
  const nusjuro = 'the-five-elders-st-ethanbaron-v-nusjuro';
  const gaban = 'the-pirate-king-s-left-arm-scopper-gaban';
  const pica = 'don-quixote-pirates-supreme-officer-pica';
  const oden = 'heir-to-the-shogun-of-wano-kozuki-oden';
  const beforeIds = expected.flatMap(({ characterIds }) => characterIds);
  assert.ok(!beforeIds.includes(pica) && !beforeIds.includes(oden));
  for (const id of [nusjuro, gaban]) b.splice(b.indexOf(id), 1);
  b.splice(b.indexOf('great-pirate-edward-newgate'), 0, nusjuro);
  b.splice(b.indexOf('father-and-daughter-kuma-bonny'), 0, gaban);
  b.splice(b.indexOf('vegapunk-s-spy-stussy'), 0, pica, oden);
  assert.deepEqual(tierListDecember19, expected);
  const ids = tierListDecember19.flatMap(({ characterIds }) => characterIds);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), [...beforeIds, pica, oden].sort());
  assert.ok(ids.every(id => characters[id]));
  assert.equal(characters[pica].element, 'blue');
  assert.equal(characters[oden].element, 'white');
  const event = importantTierUpdates.find(({ id }) => id === '2026-12-19-b-tier-placement');
  const start = Date.parse(event.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListDecember18);
  const after = state(importantTierUpdates, start, tierListDecember19);
  const kinds = badges => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(after.update, event);
  assert.deepEqual(kinds(after.badges), kinds(before.badges));
  assert.equal(after.badges[nusjuro].kind, 'fall');
  assert.equal(after.badges[gaban].kind, 'fall');
  assert.equal(after.badges[pica], undefined);
  assert.equal(after.badges[oden], undefined);
  for (const id of [nusjuro, gaban, pica, oden]) assert.equal(after.currentTiers[id], 'B');
  assert.deepEqual(state([event], start + 14 * day, tierListDecember19).badges, {});
});

test('December 21 moves Kuzan and Nusjuro in B Tier, removing only Kuzan’s marker', () => {
  const expected = structuredClone(tierListDecember19);
  const b = expected.find(({ tier }) => tier === 'B').characterIds;
  const kuzan = 'blackbeard-pirates-kuzan';
  const nusjuro = 'the-five-elders-st-ethanbaron-v-nusjuro';
  const gaban = 'the-pirate-king-s-left-arm-scopper-gaban';
  const kumaBonney = 'father-and-daughter-kuma-bonny';
  for (const id of [kuzan, nusjuro]) b.splice(b.indexOf(id), 1);
  b.splice(b.indexOf(gaban), 0, kuzan);
  b.splice(b.indexOf(kumaBonney), 0, nusjuro);
  assert.deepEqual(tierListDecember21, expected);
  const ids = tierListDecember21.flatMap(({ characterIds }) => characterIds);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), tierListDecember19.flatMap(({ characterIds }) => characterIds).sort());
  assert.ok(ids.every(id => characters[id]));
  const event = importantTierUpdates.find(({ id }) => id === '2026-12-21-kuzan-nusjuro-placement');
  const start = Date.parse(event.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListDecember19);
  const after = state(importantTierUpdates, start, tierListDecember21);
  const kinds = badges => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(after.update, event);
  assert.equal(before.badges[kuzan].kind, 'fall');
  const expectedKinds = kinds(before.badges);
  delete expectedKinds[kuzan];
  assert.deepEqual(kinds(after.badges), expectedKinds);
  assert.equal(after.badges[kuzan], undefined);
  assert.equal(after.badges[nusjuro].kind, 'fall');
  assert.equal(after.badges[gaban].kind, 'fall');
  assert.equal(after.currentTiers[kuzan], 'B');
  assert.equal(after.currentTiers[nusjuro], 'B');
  assert.deepEqual(state([event], start + 14 * day, tierListDecember21).badges, {});
});


test('December 26 adds Kalgara and attacker Sengoku to B and moves Sanji and Pacifista as requested without new markers', () => {
  const expected = structuredClone(tierListDecember21);
  const b = expected.find(({ tier }) => tier === 'B').characterIds;
  const c = expected.find(({ tier }) => tier === 'C').characterIds;
  const kalgara = 'the-great-warrior-of-shandora-kalgara';
  const sengoku = 'paramount-war-sengoku';
  const pacifista = 'naval-science-team-battle-weapon-pacifista-mk-iii';
  const sanji = 'egghead-sanji';
  const beforeIds = expected.flatMap(({ characterIds }) => characterIds);
  assert.ok(!beforeIds.includes(kalgara) && !beforeIds.includes(sengoku));
  b.splice(b.indexOf('great-pirate-edward-newgate') + 1, 0, kalgara, sengoku);
  for (const id of [sanji, pacifista]) c.splice(c.indexOf(id), 1);
  b.splice(b.indexOf('don-quixote-pirates-supreme-officer-pica') + 1, 0, sanji);
  c.splice(c.indexOf('unexpected-collaboration-kaku'), 0, pacifista);
  assert.deepEqual(tierListDecember26, expected);
  const ids = tierListDecember26.flatMap(({ characterIds }) => characterIds);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), [...beforeIds, kalgara, sengoku].sort());
  assert.ok(ids.every(id => characters[id]));
  assert.equal(characters[sengoku].role, 'attacker');
  assert.equal(characters[sengoku].element, 'blue');
  const event = importantTierUpdates.find(({ id }) => id === '2026-12-26-tier-placement');
  const start = Date.parse(event.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListDecember21);
  const after = state(importantTierUpdates, start, tierListDecember26);
  const kinds = badges => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(after.update, event);
  assert.deepEqual(kinds(after.badges), kinds(before.badges));
  for (const id of [kalgara, sengoku, sanji]) {
    assert.equal(after.currentTiers[id], 'B');
    assert.equal(after.badges[id], undefined);
  }
  assert.equal(after.currentTiers[pacifista], 'C');
  assert.equal(after.badges[pacifista], undefined);
  assert.deepEqual(state([event], start + 14 * day, tierListDecember26).badges, {});
});

test('December 29 moves green Oden and Yamato from C to B, and reorders Kuzan, Blackbeard, black Roger and white Nika', () => {
  const expected = structuredClone(tierListDecember26);
  const a = expected.find(({ tier }) => tier === 'A').characterIds;
  const b = expected.find(({ tier }) => tier === 'B').characterIds;
  const c = expected.find(({ tier }) => tier === 'C').characterIds;
  const nika = 'the-four-emperors-monkey-d-luffy';
  const warcury = 'the-five-elders-st-topman-warcury';
  const oden = 'daimyo-of-kuri-kozuki-oden';
  const kuzan = 'blackbeard-pirates-kuzan';
  const teach = 'the-four-emperors-marshall-d-teach';
  const roger = 'great-pirate-gol-d-roger';
  const yamato = 'kaido-s-son-yamato';
  const gaban = 'the-pirate-king-s-left-arm-scopper-gaban';
  const whitebeard = 'great-pirate-edward-newgate';
  const pica = 'don-quixote-pirates-supreme-officer-pica';
  assert.ok(c.includes(oden) && c.includes(yamato));
  assert.equal(characters[nika].element, 'white');
  assert.ok(a.includes(nika) && a.includes(warcury));
  a.splice(a.indexOf(nika), 1);
  a.splice(a.indexOf(warcury) + 1, 0, nika);
  assert.equal(characters[oden].element, 'green');
  assert.equal(characters[yamato].element, 'red');
  assert.equal(characters[roger].element, 'black');
  assert.equal(characters[teach].element, 'black');
  assert.equal(b[b.indexOf(kuzan) + 1], gaban);
  b.splice(b.indexOf(kuzan), 1, oden);
  for (const id of [teach, roger]) b.splice(b.indexOf(id), 1);
  for (const id of [oden, yamato]) c.splice(c.indexOf(id), 1);
  b.splice(b.indexOf(gaban) + 1, 0, teach);
  b.splice(b.indexOf(whitebeard) + 1, 0, kuzan, yamato);
  b.splice(b.indexOf(pica) + 1, 0, roger);
  assert.deepEqual(tierListDecember29, expected);
  const ids = tierListDecember29.flatMap(({ characterIds }) => characterIds);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), tierListDecember26.flatMap(({ characterIds }) => characterIds).sort());
  assert.ok(ids.every(id => characters[id]));
  const event = importantTierUpdates.find(({ id }) => id === '2026-12-29-tier-placement');
  const previous = importantTierUpdates.find(({ id }) => id === '2026-12-26-tier-placement');
  const start = Date.parse(event.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListDecember26);
  const after = state(importantTierUpdates, start, tierListDecember29);
  const kinds = badges => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.equal(before.update, previous);
  assert.equal(after.update, event);
  assert.deepEqual(event.changes, previous.changes);
  assert.deepEqual(kinds(after.badges), kinds(before.badges));
  assert.equal(after.badges[teach].kind, 'fall');
  assert.equal(after.currentTiers[nika], 'A');
  assert.equal(after.badges[nika].kind, 'rise');
  assert.equal(a[a.indexOf(warcury) + 1], nika);
  for (const id of [oden, kuzan, teach, roger, yamato]) assert.equal(after.currentTiers[id], 'B');
  for (const id of [oden, kuzan, roger, yamato]) assert.equal(after.badges[id], undefined);
  assert.deepEqual(state([event], start + 14 * day, tierListDecember29).badges, {});
});


test('January 1 Elbaph Luffy meta review matches the screenshot with requested placement follow-ups and replaces previous assessment markers', () => {
  const expectedRows = [
    [
      "SS",
      [
        "holy-knight-st-gunko"
      ]
    ],
    [
      "S",
      [
        "the-five-elders-st-marcus-mars",
        "awakened-form-rob-lucci",
        "the-five-elders-st-shepherd-ju-peter"
      ]
    ],
    [
      "A",
      [
        "elbaph-monkey-d-luffy",
        "the-wings-zoro-sanji",
        "future-where-i-m-the-most-free-jewelry-bonney",
        "animal-kingdom-pirates-lead-performer-king",
        "the-four-emperors-monkey-d-luffy",
        "great-pirate-gol-d-roger",
        "flame-emperor-sabo",
        "the-five-elders-st-topman-warcury",
        "unexpected-collaboration-rob-lucci",
        "film-red-shanks",
        "winner-island-trafalgar-law"
      ]
    ],
    [
      "B",
      [
        "battle-of-monsters-on-onigashima-kaido",
        "the-four-emperors-marshall-d-teach",
        "egghead-jinbe",
        "don-quixote-pirates-supreme-officer-pica",
        "the-pirate-king-s-left-arm-scopper-gaban",
        "the-blue-dorry",
        "father-and-daughter-kuma-bonny",
        "great-pirate-edward-newgate",
        "happy-halloween-uta",
        "paramount-war-sengoku",
        "ama-no-murakumo-sword-kizaru",
        "the-five-elders-st-ethanbaron-v-nusjuro",
        "blackbeard-pirates-kuzan",
        "egghead-tony-tony-chopper",
        "the-great-warrior-of-shandora-kalgara"
      ]
    ],
    [
      "C",
      [
        "kaido-s-son-yamato",
        "the-five-elders-st-jaygarcia-saturn",
        "seraphim-s-snake",
        "film-z-zephyr",
        "vegapunk-s-spy-stussy",
        "daimyo-of-kuri-kozuki-oden",
        "the-red-broggy",
        "navy-hq-sword-koby",
        "asl-ace-sabo-luffy",
        "heir-to-the-shogun-of-wano-kozuki-oden",
        "egghead-sanji"
      ]
    ]
  ];
  assert.deepEqual(tierListJanuary1.filter(row => !row.hidden && row.characterIds.length > 0).map(({ tier, characterIds }) => [tier, characterIds]), expectedRows);
  const ids = tierListJanuary1.flatMap(({ characterIds }) => characterIds);
  const previousIds = tierListDecember29.flatMap(({ characterIds }) => characterIds);
  assert.equal(ids.length, 41);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(id => characters[id]));
  assert.deepEqual(ids.filter(id => !previousIds.includes(id)).sort(), ["egghead-jinbe","elbaph-monkey-d-luffy","navy-hq-sword-koby"]);
  assert.deepEqual(previousIds.filter(id => !ids.includes(id)).sort(), ["germa-66-vinsmoke-niji","naval-science-team-battle-weapon-pacifista-mk-iii","navy-hq-fleet-admiral-akainu","punk-02-lilith","seraphim-s-shark","the-iron-giant-emet","unexpected-collaboration-kaku"]);
  assert.equal(characters['film-red-shanks'].element, 'green');
  assert.equal(characters['great-pirate-gol-d-roger'].element, 'black');
  assert.equal(characters['happy-halloween-uta'].element, 'black');
  assert.equal(characters['navy-hq-sword-koby'].element, 'red');
  assert.equal(characters['egghead-jinbe'].element, 'black');
  const event = importantTierUpdates.find(({ id }) => id === '2027-01-01-elbaph-luffy-meta-review');
  const start = Date.parse(event.publishedAt);
  assert.equal(state(importantTierUpdates, start - 1, tierListDecember29).update.id, '2026-12-29-tier-placement');
  const after = state(importantTierUpdates, start, tierListJanuary1);
  assert.equal(after.update, event);
  assert.deepEqual(Object.fromEntries(Object.entries(after.badges).map(([id, badge]) => [id, badge.kind])), {
    'elbaph-monkey-d-luffy': 'new',
    'film-red-shanks': 'rise',
    'animal-kingdom-pirates-lead-performer-king': 'rise',
    'great-pirate-gol-d-roger': 'rise',
    'the-four-emperors-marshall-d-teach': 'rise',
    'egghead-jinbe': 'rise',
    'the-blue-dorry': 'rise',
    'happy-halloween-uta': 'rise',
    'the-wings-zoro-sanji': 'fall',
    'flame-emperor-sabo': 'fall',
    'ama-no-murakumo-sword-kizaru': 'fall',
    'the-five-elders-st-ethanbaron-v-nusjuro': 'fall',
    'blackbeard-pirates-kuzan': 'fall',
  });
  const previous = state(importantTierUpdates, start - 1, tierListDecember29);
  for (const change of event.changes) {
    assert.equal(change.fromTier, previous.currentTiers[change.characterId] ?? null);
    assert.equal(change.toTier, after.currentTiers[change.characterId]);
  }
  assert.deepEqual(state([event], start + 14 * day, tierListJanuary1).badges, {});
});


test('January 2 moves only black Roger immediately after Gaban in B and retains all assessment directions', () => {
  const expected = structuredClone(tierListJanuary1);
  const a = expected.find(row => row.tier === 'A').characterIds;
  const b = expected.find(row => row.tier === 'B').characterIds;
  const roger = 'great-pirate-gol-d-roger';
  const gaban = 'the-pirate-king-s-left-arm-scopper-gaban';
  assert.ok(a.includes(roger) && b.includes(gaban));
  a.splice(a.indexOf(roger), 1);
  b.splice(b.indexOf(gaban) + 1, 0, roger);
  assert.deepEqual(tierList, expected);
  const event = importantTierUpdates.find(({ id }) => id === '2027-01-02-black-roger-placement');
  const start = Date.parse(event.publishedAt);
  const before = state(importantTierUpdates, start - 1, tierListJanuary1);
  const after = state(importantTierUpdates, start, tierList);
  assert.equal(before.update.id, '2027-01-01-elbaph-luffy-meta-review');
  assert.equal(after.update, event);
  const kinds = badges => Object.fromEntries(Object.entries(badges).map(([id, badge]) => [id, badge.kind]));
  assert.deepEqual(kinds(after.badges), kinds(before.badges));
  assert.equal(after.currentTiers[roger], 'B');
  assert.equal(after.badges[roger].kind, 'rise');
  assert.equal(after.badges[roger].retainedAssessment, true);
  assert.equal(getTierChangeLabel(after.badges[roger]).symbol, '↑');
  assert.deepEqual(state([event], start + 14 * day, tierList).badges, {});
});
