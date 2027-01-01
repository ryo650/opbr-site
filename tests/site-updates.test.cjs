const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { siteUpdates, siteUpdateCategoryLabels, getHomeSiteUpdates, getSortedSiteUpdates } = require('../src/data/site-updates');
const { scouts } = require('../src/data/scouts');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

// Render the server component without requiring a Next server or CSS loader.
require.extensions['.tsx'] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
    fileName: filename,
  });
  module._compile(outputText, filename);
};
require.extensions['.css'] = module => { module.exports = {}; };
const UpdatesList = require('../src/app/(mainPages)/updates/UpdatesList.tsx').default;
const HomeUpdates = require('../src/components/site-updates/HomeUpdates.tsx').default;
const SiteUpdateCard = require('../src/components/site-updates/SiteUpdateCard.tsx').default;

test('site update data has valid dates, unique IDs, and existing local links', async () => {
  const ids = new Set();
  const redirects = await require('../next.config.ts').default.redirects();
  for (const update of siteUpdates) {
    assert.match(update.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!ids.has(update.id), `Duplicate update ID: ${update.id}`);
    ids.add(update.id);
    assert.match(update.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(`${update.date}T00:00:00Z`).toISOString().slice(0, 10), update.date);
    assert.ok(Object.hasOwn(siteUpdateCategoryLabels, update.category));
    assert.ok(update.title.trim() && update.description.trim());
    assert.ok(update.links.length > 0);
    if (update.featuredRank !== undefined) {
      assert.ok(Number.isInteger(update.featuredRank) && update.featuredRank > 0);
    }
    for (const image of [update.image].flat().filter(Boolean)) {
      assert.match(image.src, /^\/(?!\/)/);
      assert.ok(fs.existsSync(path.join(__dirname, '../public', new URL(image.src, 'http://localhost').pathname)));
      assert.ok(image.alt.trim());
      assert.ok(image.width > 0 && image.height > 0);
      assert.ok(['medal', 'banner', 'character'].includes(image.kind));
    }
    for (const link of update.links) {
      assert.ok(link.label.trim());
      assert.match(link.href, /^\/(?!\/)/);
      const scoutId = link.href.match(/^\/scout-simulator\/([^/]+)$/)?.[1];
      const guideId = link.href.match(/^\/characters\/([a-z0-9-]+)$/)?.[1];
      if (scoutId) {
        const destination = redirects.find(redirect => redirect.source === link.href)?.destination;
        const redirectedScoutId = destination?.match(/^\/scout-simulator\/([^/]+)$/)?.[1];
        assert.ok(scouts.some(scout => scout.id === (redirectedScoutId ?? scoutId)), link.href);
      } else if (guideId) {
        assert.ok(fs.existsSync(path.join(__dirname, '../src/app/(mainPages)/characters/[characterId]/page.tsx')), link.href);
        assert.ok(fs.existsSync(path.join(__dirname, '../src/data/character-guides', `${guideId}.ts`)), link.href);
      } else {
        assert.ok(fs.existsSync(path.join(__dirname, '../src/app/(mainPages)', link.href, 'page.tsx')), link.href);
      }
    }
  }
});

test('Home prioritizes featured rank, fills with newest items, limits to three, and deduplicates', () => {
  const item = (id, date, featuredRank) => ({ ...siteUpdates[0], id, date, featuredRank });
  const updates = [
    item('old-featured', '2026-09-01', 2),
    item('recent', '2026-10-01'),
    item('first-featured', '2026-09-02', 1),
    item('other', '2026-09-30'),
    item('first-featured', '2026-09-02', 1),
  ];
  const before = updates.map(update => update.id);
  assert.deepEqual(getHomeSiteUpdates(updates).map(update => update.id), ['first-featured', 'old-featured', 'recent']);
  assert.deepEqual(getHomeSiteUpdates(updates.filter(update => update.featuredRank === undefined)).map(update => update.id), ['recent', 'other']);
  assert.equal(getSortedSiteUpdates(updates).length, 4);
  assert.deepEqual(getHomeSiteUpdates([]), []);
  assert.deepEqual(getHomeSiteUpdates(updates, 0), []);
  assert.deepEqual(updates.map(update => update.id), before);
});

test('equal featured ranks use newest dates and source order for date ties', () => {
  const updates = [
    { ...siteUpdates[0], id: 'older', date: '2026-09-01', featuredRank: 1 },
    { ...siteUpdates[0], id: 'newer-a', date: '2026-10-01', featuredRank: 1 },
    { ...siteUpdates[0], id: 'newer-b', date: '2026-10-01', featuredRank: 1 },
  ];
  assert.deepEqual(getHomeSiteUpdates(updates).map(update => update.id), ['newer-a', 'newer-b', 'older']);
});

test('Home uses h2/h3 hierarchy, always links to all updates, and handles empty data', () => {
  const html = renderToStaticMarkup(React.createElement(HomeUpdates, { updates: siteUpdates }));
  assert.match(html, /<h2 id="home-updates-heading">/);
  assert.equal((html.match(/<h3\b/g) || []).length, Math.min(3, siteUpdates.length));
  assert.doesNotMatch(html, /<h1\b/);
  assert.match(html, /href="\/updates"/);
  const empty = renderToStaticMarkup(React.createElement(HomeUpdates, { updates: [] }));
  assert.match(empty, /New additions to OPBR Guide will appear here/);
  assert.match(empty, /href="\/updates"/);
  assert.doesNotMatch(empty, /<article\b/);
});

test('cards reserve image dimensions, supply alt text, and render without optional images', () => {
  const medalUpdate = siteUpdates.find(update => update.id === 'halloween-perona-and-uta-medals');
  const html = renderToStaticMarkup(React.createElement(SiteUpdateCard, { update: medalUpdate }));
  assert.match(html, /width="200"/);
  assert.match(html, /height="200"/);
  assert.match(html, /alt="Pink Halloween Perona medal artwork"/);
  assert.match(html, /aspect-ratio:200 \/ 200/);
  const withoutImage = { ...medalUpdate, image: undefined };
  const fallback = renderToStaticMarkup(React.createElement(SiteUpdateCard, { update: withoutImage }));
  assert.doesNotMatch(fallback, /<img\b/);
  assert.match(fallback, /Halloween Perona and Uta medals added/);
  assert.match(fallback, /href="\/medal-builder"/);
});

test('Peter guide announcement uses the existing character portrait on Home and Updates', () => {
  const peter = siteUpdates.find(update => update.id === 'st-shepherd-ju-peter-pre-release-guide');
  assert.ok(peter);
  assert.equal(peter.image.kind, 'character');
  assert.equal(peter.image.src, '/characters/black/the-five-elders-st-shepherd-ju-peter.webp?v=3778d4be853d');
  assert.equal(peter.image.width, 888);
  assert.equal(peter.image.height, 719);
  assert.ok(fs.existsSync(path.join(__dirname, '../public', new URL(peter.image.src, 'http://localhost').pathname)));
  const html = renderToStaticMarkup(React.createElement(SiteUpdateCard, { update: peter }));
  assert.ok(html.includes('St. Shepherd Ju Peter character artwork'));
  assert.ok(html.includes('aspect-ratio:888 / 719'));
  assert.ok(html.includes('href="/characters/the-five-elders-st-shepherd-ju-peter"'));
  const home = renderToStaticMarkup(React.createElement(HomeUpdates, { updates: [peter] }));
  assert.ok(home.includes('the-five-elders-st-shepherd-ju-peter'));
  const updates = renderToStaticMarkup(React.createElement(UpdatesList, { updates: siteUpdates }));
  assert.ok(updates.includes('St. Shepherd Ju Peter pre-release guide added'));
});

test('Five Elders announcement matches the updated scout on Home and Updates', () => {
  const update = siteUpdates.find(item => item.id === 'five-elders-warcury-peter-ex-scout-20261021');
  const scout = scouts.find(item => item.id === 'the-five-elders-st-topman-warcury-20261111');
  assert.ok(update);
  assert.ok(scout);
  assert.equal(update.date, '2026-10-20');
  assert.equal(update.image.kind, 'banner');
  assert.equal(update.image.src, scout.bannerImg);
  assert.deepEqual([update.image.width, update.image.height], [1946, 1032]);
  assert.ok(fs.existsSync(path.join(__dirname, '../public', update.image.src)));
  assert.equal(update.links[0].href, `/scout-simulator/${scout.id}`);
  assert.deepEqual(scout.pickups.map(pickup => pickup.rate), [0.2, 0.2]);
  assert.equal(scout.endAt, '2026-11-11T13:59:59+09:00');
  assert.match(update.description, /featured rates of 0\.2% each/);
  assert.match(update.description, /November 11, 2026 at 13:59:59 JST/);
  assert.doesNotMatch(update.description, /0\.1%|November 30|provisional|scheduled/);
  const html = renderToStaticMarkup(React.createElement(SiteUpdateCard, { update }));
  assert.ok(html.includes('St. Topman Warcury and St. Shepherd Ju Peter Extreme Bounty Festival banner'));
  assert.ok(html.includes('aspect-ratio:1946 / 1032'));
  const home = renderToStaticMarkup(React.createElement(HomeUpdates, { updates: siteUpdates.filter(item => item.date <= update.date) }));
  const updates = renderToStaticMarkup(React.createElement(UpdatesList, { updates: siteUpdates }));
  for (const rendered of [home, updates]) {
    assert.ok(rendered.includes('Five Elders: Warcury &amp; Peter EX Scout updated'));
    assert.ok(rendered.includes(update.description));
    assert.ok(rendered.includes(`href="/scout-simulator/${scout.id}"`));
    assert.ok(rendered.includes(encodeURIComponent(scout.bannerImg)));
    assert.doesNotMatch(rendered, /0\.1%|November 30|provisional/);
  }
});

test('Warcury guide announcement uses its character portrait on Home and Updates', () => {
  const warcury = siteUpdates.find(update => update.id === 'st-topman-warcury-pre-release-guide');
  assert.ok(warcury);
  assert.equal(warcury.category, 'guide');
  assert.equal(warcury.image.kind, 'character');
  assert.equal(warcury.image.src, '/characters/black/the-five-elders-st-topman-warcury.webp?v=96be9b0c9a5d');
  assert.deepEqual([warcury.image.width, warcury.image.height], [876, 676]);
  assert.ok(fs.existsSync(path.join(__dirname, '../public', new URL(warcury.image.src, 'http://localhost').pathname)));
  assert.equal(warcury.links[0].href, '/characters/the-five-elders-st-topman-warcury');
  const card = renderToStaticMarkup(React.createElement(SiteUpdateCard, { update: warcury }));
  assert.ok(card.includes('St. Topman Warcury character artwork'));
  assert.ok(card.includes('aspect-ratio:876 / 676'));
  assert.ok(card.includes('href="/characters/the-five-elders-st-topman-warcury"'));
  assert.ok(getHomeSiteUpdates(siteUpdates.filter(item => item.date <= warcury.date)).some(({ id }) => id === warcury.id));
  const updates = renderToStaticMarkup(React.createElement(UpdatesList, { updates: siteUpdates }));
  assert.ok(updates.includes('St. Topman Warcury pre-release guide added'));
});

test('the Lucci and Shanks tier update led both news lists when published and retains both character portraits', () => {
  const id = 'lucci-shanks-buffs-tier-list-20261112';
  const history = siteUpdates.filter(item => item.date <= '2026-11-12');
  assert.equal(getHomeSiteUpdates(history)[0].id, id);
  assert.equal(getSortedSiteUpdates(history)[0].id, id);
  const home = renderToStaticMarkup(React.createElement(HomeUpdates, { updates: history }));
  const updates = renderToStaticMarkup(React.createElement(UpdatesList, { updates: siteUpdates }));
  for (const html of [home, updates]) {
    const card = html.match(new RegExp(`<article[^>]*aria-labelledby="update-${id}"[^>]*>.*?</article>`))?.[0];
    assert.ok(card);
    assert.match(card, /Awakened Form Rob Lucci moves from B to SS Tier/);
    assert.match(card, /FILM RED Shanks moves from C to A Tier/);
    assert.match(card, /href="\/tier-list"/);
    assert.equal((card.match(/<img\b/g) || []).length, 2);
    assert.ok(card.includes(encodeURIComponent('/characters/blue/awakened-form-rob-lucci.webp')));
    assert.ok(card.includes(encodeURIComponent('/characters/green/film-red-shanks.webp')));
  }
});

test('empty updates render an explanation and a working home link', () => {
  const html = renderToStaticMarkup(React.createElement(UpdatesList, { updates: [] }));
  assert.match(html, /No updates yet/);
  assert.match(html, /href="\/"/);
  assert.doesNotMatch(html, /<article/);
});

test('long titles render safely, dates sort newest first, and input order is preserved', () => {
  const longTitle = `${'A long title for newly added guide content '.repeat(8)}<script>alert(1)</script>`;
  const updates = [
    { ...siteUpdates[0], id: 'older', date: '2026-09-01', title: longTitle },
    { ...siteUpdates[1], id: 'newer', date: '2026-10-01' },
  ];
  const html = renderToStaticMarkup(React.createElement(UpdatesList, { updates }));
  assert.ok(html.indexOf('id="update-newer"') < html.indexOf('id="update-older"'));
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /<time dateTime="2026-10-01">Oct 1, 2026<\/time>/);
  assert.deepEqual(updates.map(update => update.id), ['older', 'newer']);
});


test('Elbaph Luffy tier update leads Home and Updates with the existing portrait and Tier List link', () => {
  const id = 'elbaph-luffy-meta-tier-list-20270101';
  const update = siteUpdates.find(item => item.id === id);
  assert.ok(update);
  assert.equal(update.date, '2027-01-01');
  assert.equal(update.image.src, '/characters/white/elbaph-monkey-d-luffy.webp');
  assert.equal(update.image.kind, 'character');
  assert.deepEqual([update.image.width, update.image.height], [505, 525]);
  assert.ok(fs.existsSync(path.join(__dirname, '../public', update.image.src)));
  assert.equal(getHomeSiteUpdates(siteUpdates)[0].id, id);
  assert.equal(getSortedSiteUpdates(siteUpdates)[0].id, id);
  const { tierList } = require('../src/data/tierList');
  const { importantTierUpdates } = require('../src/data/tier-important-updates');
  assert.equal(tierList.find(row => row.tier === 'A').characterIds[0], 'elbaph-monkey-d-luffy');
  const review = importantTierUpdates.find(item => item.id === '2027-01-01-elbaph-luffy-meta-review');
  assert.equal(review.changes.filter(change => change.kind === 'rise').length, 7);
  assert.equal(review.changes.filter(change => change.kind === 'fall').length, 5);
  const home = renderToStaticMarkup(React.createElement(HomeUpdates, { updates: siteUpdates }));
  const updates = renderToStaticMarkup(React.createElement(UpdatesList, { updates: siteUpdates }));
  for (const html of [home, updates]) {
    const card = html.match(new RegExp(`<article[^>]*aria-labelledby="update-${id}"[^>]*>.*?</article>`))?.[0];
    assert.ok(card);
    assert.ok(card.includes('Elbaph Luffy enters at the top of A Tier'));
    assert.ok(card.includes(encodeURIComponent(update.image.src)));
    assert.ok(card.includes('Elbaph Monkey D. Luffy character artwork'));
    assert.ok(card.includes('href="/tier-list"'));
  }
});
