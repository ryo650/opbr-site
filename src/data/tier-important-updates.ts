export type TierName = "god" | "SS" | "S" | "A" | "B" | "C" | "D";
export type TierChangeKind = "rise" | "fall" | "new" | "adjustment";

export type ImportantTierChange = {
  characterId: string;
  kind: TierChangeKind;
  fromTier: TierName | null; // null for a new entry or a rise from unranked
  toTier: TierName;
  reason?: string; // Optional editorial detail; never an official ranking
  retainedAssessment?: true; // Explicitly preserve a directional marker despite an opposite tier movement.
};

export type ImportantTierUpdate = {
  id: string;
  status: "draft" | "published";
  publishedAt: string; // ISO timestamp with an explicit timezone
  title: string;
  summary: string;
  officialAdjustment?: {
    date: string; // YYYY-MM-DD, the official notice's date
    summary: string; // verified facts only; keep evaluation in change.reason
    sourceUrl: string;
  };
  changes: ImportantTierChange[];
};

const odenBuffOctober8Review: ImportantTierUpdate = {
    id: "2026-10-08-post-buff-tier-review",
    status: "published",
    publishedAt: "2026-10-08T17:40:00+09:00",
    title: "Oden Buff Meta Impact: 7 ranking changes",
    summary: "Only Oden received a character buff. His buffs have shifted the meta, changing the relative value of other characters: six rises and one drop in our rankings.",
    changes: [
      {
        characterId: "daimyo-of-kuri-kozuki-oden",
        kind: "rise",
        fromTier: null,
        toTier: "A",
        reason: "Recent buffs improve Oden's Treasure-capturing value, placing him at the top of A Tier.",
      },
      {
        characterId: "blackbeard-pirates-kuzan",
        kind: "rise",
        fromTier: "A",
        toTier: "A",
      },
      {
        characterId: "ama-no-murakumo-sword-kizaru",
        kind: "fall",
        fromTier: "B",
        toTier: "C",
      },
      {
        characterId: "seraphim-s-snake",
        kind: "rise",
        fromTier: "C",
        toTier: "B",
      },
      {
        characterId: "divine-departure-shanks",
        kind: "rise",
        fromTier: "D",
        toTier: "C",
      },
      {
        characterId: "father-and-daughter-kuma-bonny",
        kind: "rise",
        fromTier: "B",
        toTier: "A",
      },
      {
        characterId: "unexpected-collaboration-rob-lucci",
        kind: "rise",
        fromTier: "B",
        toTier: "B",
      },
    ],
};

// Preserve the October 21 publication exactly as a separate historical review.
const warcuryJuPeterOctober21Review: ImportantTierUpdate = {
    id: "2026-10-21-warcury-ju-peter-meta",
    status: "published",
    publishedAt: "2026-10-21T16:00:51+09:00",
    title: "Warcury & Ju Peter Meta: 15 ranking changes and 2 new entries",
    summary: "Warcury and St. Shepherd Ju Peter enter SS Tier. Their arrival shifts the meta: eight characters move up and seven move down in relative ranking. Up/Down reflects our assessment of the current meta, not character buffs or nerfs.",
    changes: [
      {
        characterId: "the-five-elders-st-shepherd-ju-peter",
        kind: "new",
        fromTier: null,
        toTier: "SS",
        reason: "Enters SS Tier immediately after St. Topman Warcury.",
      },
      {
        characterId: "the-five-elders-st-topman-warcury",
        kind: "new",
        fromTier: null,
        toTier: "SS",
        reason: "Enters SS Tier at the top of the October 21 ranking.",
      },
      {
        characterId: "flame-emperor-sabo",
        kind: "rise",
        fromTier: "A",
        toTier: "S",
        reason: "Rises to the top of S Tier in the meta following Warcury and Ju Peter's arrival.",
      },
      {
        characterId: "winner-island-trafalgar-law",
        kind: "rise",
        fromTier: "A",
        toTier: "S",
        reason: "Rises to S Tier as his relative value increases in the new meta.",
      },
      {
        characterId: "unexpected-collaboration-rob-lucci",
        kind: "rise",
        fromTier: "B",
        toTier: "S",
        reason: "Rises to S Tier as his relative value increases in the new meta.",
      },
      {
        characterId: "king-of-the-pirates-gol-d-roger",
        kind: "rise",
        fromTier: "C",
        toTier: "B",
        reason: "Green Roger rises to the top of B Tier in the new meta.",
      },
      {
        characterId: "legendary-hero-monkey-d-garp",
        kind: "rise",
        fromTier: "C",
        toTier: "B",
        reason: "Rises to second in B Tier in the new meta.",
      },
      {
        characterId: "film-red-shanks",
        kind: "rise",
        fromTier: null,
        toTier: "C",
        reason: "Enters the ranked data in C Tier as his relative value increases in the new meta.",
      },
      {
        characterId: "ama-no-murakumo-sword-kizaru",
        kind: "rise",
        fromTier: "C",
        toTier: "B",
        reason: "Rises to B Tier, immediately after Kuma & Bonney, as his relative value increases in the current meta.",
      },
      {
        characterId: "navy-hq-fleet-admiral-akainu",
        kind: "rise",
        fromTier: "C",
        toTier: "A",
        reason: "Rises to A Tier, immediately after Blackbeard, as his relative value increases in the current meta.",
      },
      {
        characterId: "the-five-elders-st-ethanbaron-v-nusjuro",
        kind: "fall",
        fromTier: "SS",
        toTier: "A",
        reason: "Moves to the top of A Tier as his relative ranking falls in the new meta.",
      },
      {
        characterId: "the-four-emperors-monkey-d-luffy",
        kind: "fall",
        fromTier: "SS",
        toTier: "C",
        reason: "White Nika moves to the front of C Tier as his relative ranking falls in the new meta.",
      },
      {
        characterId: "the-wings-zoro-sanji",
        kind: "fall",
        fromTier: "S",
        toTier: "B",
        reason: "Zoro & Sanji move to the end of B Tier as their relative ranking falls in the new meta.",
      },
      {
        characterId: "blackbeard-pirates-kuzan",
        kind: "fall",
        fromTier: "A",
        toTier: "B",
        reason: "Moves to B Tier as his relative ranking falls in the new meta.",
      },
      {
        characterId: "father-and-daughter-kuma-bonny",
        kind: "fall",
        fromTier: "A",
        toTier: "B",
        reason: "Moves to B Tier as their relative ranking falls in the new meta.",
      },
      {
        characterId: "daimyo-of-kuri-kozuki-oden",
        kind: "fall",
        fromTier: "A",
        toTier: "B",
        reason: "Moves to B Tier as his relative ranking falls in the new meta.",
      },
      {
        characterId: "the-four-emperors-marshall-d-teach",
        kind: "fall",
        fromTier: "A",
        toTier: "B",
        reason: "Blackbeard moves to B Tier, immediately before Zoro & Sanji, as his relative evaluation falls in the current meta; this is not a character nerf.",
      },
    ],
  };

// Explicit editorial carry-forward list; independent of the ranking table.
const retainedOctober21AssessmentIds = new Set([
  "the-five-elders-st-shepherd-ju-peter",
  "the-five-elders-st-topman-warcury",
  "flame-emperor-sabo",
  "winner-island-trafalgar-law",
  "king-of-the-pirates-gol-d-roger",
  "film-red-shanks",
  "ama-no-murakumo-sword-kizaru",
  "navy-hq-fleet-admiral-akainu",
  "the-five-elders-st-ethanbaron-v-nusjuro",
  "the-wings-zoro-sanji",
  "father-and-daughter-kuma-bonny",
  "the-four-emperors-marshall-d-teach",
]);

// Editorial opt-in only. Reordering tierList.ts never creates an event.
const october22TierAssessmentFollowUp: ImportantTierUpdate = {
    id: "2026-10-22-tier-assessment-follow-up",
    status: "published",
    publishedAt: "2026-10-22T14:51:42+09:00",
    title: "October 22 Tier Review: 5 assessment updates",
    summary: "White Nika, Kuzan and black Roger receive Down assessments; Garp and King receive Up assessments. Their current tiers and positions are unchanged. The 12 other active markers are carried forward from the October 21 review. Up/Down reflects our relative assessment, not character buffs or nerfs.",
    changes: [
      {
        characterId: "the-four-emperors-monkey-d-luffy",
        kind: "fall",
        fromTier: "B",
        toTier: "B",
        reason: "White Nika receives a lower relative assessment within B Tier. His current tier and position are unchanged.",
      },
      {
        characterId: "blackbeard-pirates-kuzan",
        kind: "fall",
        fromTier: "C",
        toTier: "C",
        reason: "Kuzan receives a lower relative assessment within C Tier. His current tier and position are unchanged.",
      },
      {
        characterId: "great-pirate-gol-d-roger",
        kind: "fall",
        fromTier: "C",
        toTier: "C",
        reason: "Black Roger receives a lower relative assessment within C Tier. His current tier and position are unchanged.",
      },
      {
        characterId: "legendary-hero-monkey-d-garp",
        kind: "rise",
        fromTier: "C",
        toTier: "C",
        reason: "Garp receives a higher relative assessment within C Tier. His current tier and position are unchanged.",
      },
      {
        characterId: "animal-kingdom-pirates-lead-performer-king",
        kind: "rise",
        fromTier: "A",
        toTier: "A",
        reason: "King receives a higher relative assessment within A Tier. His current tier and position are unchanged.",
      },
      ...warcuryJuPeterOctober21Review.changes
        .filter((change) => retainedOctober21AssessmentIds.has(change.characterId))
        .map((change) => ({
          ...change,
          // Keep Kizaru's requested Up marker at his current A-tier placement.
          toTier: change.characterId === "ama-no-murakumo-sword-kizaru" ? "A" : change.toTier,
          reason: "Assessment carried forward from the October 21 review. Refer to the current Tier List for placement and order.",
        })),
    ],
};

const november4TierReview: ImportantTierUpdate = {
    id: "2026-11-04-ryokugyu-b-tier-rise",
    status: "published",
    publishedAt: "2026-11-04T09:33:00+09:00",
    title: "November 4 Tier Review: Sanji, Sengoku and Ryokugyu Up",
    summary: "Egghead Sanji joins B Tier before black Uta, and blue Attacker Sengoku joins C Tier after Kuzan. Both receive Up markers alongside red Ryokugyu, whose Up assessment is preserved. All 17 previous assessments are carried forward unchanged. Up/Down reflects OPBR Guide's relative assessment, not an official character buff or nerf.",
    changes: [
      {
        characterId: "egghead-sanji",
        kind: "rise",
        fromTier: null,
        toTier: "B",
        reason: "Added immediately before black Uta in B Tier with an Up assessment.",
      },
      {
        characterId: "paramount-war-sengoku",
        kind: "rise",
        fromTier: null,
        toTier: "C",
        reason: "The blue Attacker Sengoku joins C Tier directly after Kuzan, with an Up assessment.",
      },
      {
        characterId: "groves-of-wrath-ryokugyu",
        kind: "rise",
        fromTier: null,
        toTier: "B",
        reason: "Newly included in B Tier just ahead of blue Rob Lucci, with a higher relative assessment in the current Tier List.",
      },
      ...october22TierAssessmentFollowUp.changes,
    ],
};

const retainedNovember4AssessmentIds = new Set([
  "blackbeard-pirates-kuzan",
  "animal-kingdom-pirates-lead-performer-king",
  "flame-emperor-sabo",
  "king-of-the-pirates-gol-d-roger",
]);

const november12TierReview: ImportantTierUpdate = {
    id: "2026-11-12-shanks-lucci-tier-review",
    status: "published",
    publishedAt: "2026-11-12T10:30:39+09:00",
    title: "November 12 Tier Review: FILM RED Shanks and Awakened Lucci",
    summary: "This review reflects the updated rankings following the buffs to FILM RED Shanks and Awakened Form Rob Lucci. Four assessments carry forward from November 4.",
    changes: [
      {
        characterId: "awakened-form-rob-lucci",
        kind: "rise",
        fromTier: "B",
        toTier: "SS",
      },
      {
        characterId: "film-red-shanks",
        kind: "rise",
        fromTier: "C",
        toTier: "A",
      },
      {
        characterId: "future-where-i-m-the-most-free-jewelry-bonney",
        kind: "rise",
        fromTier: "S",
        toTier: "SS",
      },
      {
        characterId: "the-five-elders-st-topman-warcury",
        kind: "fall",
        fromTier: "SS",
        toTier: "S",
      },
      {
        characterId: "the-four-emperors-monkey-d-luffy",
        kind: "rise",
        fromTier: "B",
        toTier: "A",
      },
      {
        characterId: "winner-island-trafalgar-law",
        kind: "fall",
        fromTier: "S",
        toTier: "A",
      },
      {
        characterId: "the-five-elders-st-ethanbaron-v-nusjuro",
        kind: "fall",
        fromTier: "A",
        toTier: "B",
      },
      {
        characterId: "battle-of-monsters-on-onigashima-kaido",
        kind: "rise",
        fromTier: "C",
        toTier: "B",
      },
      {
        characterId: "kaido-s-son-yamato",
        kind: "fall",
        fromTier: "A",
        toTier: "B",
      },
      {
        characterId: "navy-hq-fleet-admiral-akainu",
        kind: "fall",
        fromTier: "A",
        toTier: "C",
      },
      {
        characterId: "divine-departure-shanks",
        kind: "rise",
        fromTier: null,
        toTier: "C",
      },
      ...november4TierReview.changes
        .filter(({ characterId }) => retainedNovember4AssessmentIds.has(characterId))
        .map((change) => ({
          ...change,
          reason: "Assessment carried forward from the November 4 review.",
        })),
    ],
};

const november14ShanksReview: ImportantTierUpdate = {
    id: "2026-11-14-film-red-shanks-s-tier",
    status: "published",
    publishedAt: "2026-11-14T18:34:28+09:00",
    title: "FILM RED Shanks rises to S Tier",
    summary: "FILM RED Shanks moves from A to the end of S Tier, immediately after Flame Emperor Sabo. The other assessments from November 12 carry forward.",
    changes: [
      {
        characterId: "film-red-shanks",
        kind: "rise",
        fromTier: "A",
        toTier: "S",
      },
      ...november12TierReview.changes.filter(({ characterId }) => characterId !== "film-red-shanks"),
    ],
};

const november14LucciReview: ImportantTierUpdate = {
    id: "2026-11-14-awakened-lucci-s-tier",
    status: "published",
    publishedAt: "2026-11-14T18:42:32+09:00",
    title: "Awakened Form Rob Lucci moves to S Tier",
    summary: "Awakened Form Rob Lucci now leads S Tier. His Up marker reflects his rise from B Tier before the November 12 review. The other active assessments carry forward.",
    changes: [
      {
        characterId: "awakened-form-rob-lucci",
        kind: "rise",
        fromTier: "B",
        toTier: "S",
      },
      ...november14ShanksReview.changes.filter(({ characterId }) => characterId !== "awakened-form-rob-lucci"),
    ],
};

// Keep the November 15 published marker set intact for the historical review.
const november15PlacementChanges = november14LucciReview.changes.map((change) =>
  change.characterId === "awakened-form-rob-lucci" ? { ...change, toTier: "SS" as const } : change
);

const november19TierReorder: ImportantTierUpdate = {
  id: "2026-11-19-tier-list-reorder-stussy-up",
  status: "published",
  publishedAt: "2026-11-19T16:02:00+09:00",
  title: "November 19 Tier List: Stussy joins A Tier",
  summary: "Stussy joins the end of A Tier with an Up assessment. Whitebeard, Nusjuro, Kizaru, Mars, black Lucci, S-Snake, Kuma & Bonney, Lilith and S-Shark are repositioned. The previously displayed Up/Down markers are carried forward unchanged; tier movements alone do not create additional badges.",
  changes: [
    {
      characterId: "vegapunk-s-spy-stussy",
      kind: "rise",
      fromTier: null,
      toTier: "A",
      reason: "Vegapunk's Spy Stussy (green Defender) joins at the end of A Tier with an Up assessment.",
    },
    ...november15PlacementChanges.map((change) =>
      change.characterId === "the-five-elders-st-ethanbaron-v-nusjuro"
        ? {
            ...change,
            fromTier: "SS" as const,
            toTier: "A" as const,
            reason: "The existing Down assessment from the earlier SS-era review is carried forward despite this placement change from B to A.",
          }
        : change
    ),
  ],
};

const november24TierReorder: ImportantTierUpdate = {
  id: "2026-11-24-tier-list-reorder-s-bear-kizaru-up",
  status: "published",
  publishedAt: "2026-11-24T16:15:00+09:00",
  title: "November 24 Tier List: S-Bear and Kizaru Up",
  summary: "S-Bear joins B Tier immediately before green Roger, and Kizaru moves ahead of King in A Tier. Both receive Up assessments. S-Hawk joins C Tier before Garp, Kuzan moves to the top of C, and black Roger moves into B Tier before Yamato. All previous assessment directions, including Kuzan's Down marker, carry forward unchanged. These are OPBR Guide's relative rankings, not official balance adjustments.",
  changes: [
    {
      characterId: "seraphim-s-bear",
      kind: "rise",
      fromTier: null,
      toTier: "B",
      reason: "Joins B Tier immediately before green Roger with an Up assessment.",
    },
    {
      characterId: "ama-no-murakumo-sword-kizaru",
      kind: "rise",
      fromTier: "A",
      toTier: "A",
      reason: "Moves higher within A Tier, immediately before King.",
    },
    ...november19TierReorder.changes,
  ],
};

const december7TierReorder: ImportantTierUpdate = {
  id: "2026-12-07-tier-list-b-tier-reorder",
  status: "published",
  publishedAt: "2026-12-07T14:42:00+09:00",
  title: "December 7 Tier List: B Tier changes",
  summary: "Divine Departure Shanks leaves the ranked list. In B Tier, Kuzan goes immediately before black Lucci, CP9 Jabra immediately after Blackbeard, and CP9 Blueno immediately after Halloween Uta. Stussy moves from A Tier to immediately after black Lucci in B Tier. Kuzan's Down marker is removed, and Stussy keeps her existing Up marker.",
  changes: november24TierReorder.changes
    .filter(({ characterId }) => characterId !== "blackbeard-pirates-kuzan" && characterId !== "divine-departure-shanks")
    .map((change) => change.characterId === "vegapunk-s-spy-stussy"
      ? { ...change, toTier: "B", reason: "Stussy moves from the end of A Tier to immediately after black Lucci in B Tier and keeps her November 19 Up assessment." }
      : change),
};

const december9TierReorder: ImportantTierUpdate = {
  id: "2026-12-09-tier-list-gaban-kyros",
  status: "published",
  publishedAt: "2026-12-09T15:42:45+09:00",
  title: "December 9 Tier List",
  summary: "Gaban enters A Tier immediately after Nusjuro. Kyros rises to the top of B Tier, and S-Bear moves to the bottom of B Tier.",
  changes: [
    {
      characterId: "legendary-gladiator-kyros",
      kind: "rise",
      fromTier: null,
      toTier: "B",
      reason: "Rises from unranked to the top of B Tier.",
    },
    ...december7TierReorder.changes.map((change) => change.characterId === "seraphim-s-bear"
      ? { ...change, reason: "Moves to the bottom of B Tier and keeps his existing Up assessment." }
      : change),
  ],
};

const december16GunkoReview: ImportantTierUpdate = {
    id: "2026-12-16-gunko-meta-tier-review",
    status: "published",
    publishedAt: "2026-12-16T16:53:37+09:00",
    title: "St. Gunko Meta: Tier List Update",
    summary: "St. Gunko enters SS Tier. Following her arrival, ten characters receive Up assessments and five receive Down assessments. These are relative evaluations in the current meta, not official balance adjustments.",
    changes: [
      { characterId: "holy-knight-st-gunko", kind: "new", fromTier: null, toTier: "SS" },
      { characterId: "awakened-form-rob-lucci", kind: "rise", fromTier: "SS", toTier: "SS" },
      { characterId: "the-four-emperors-monkey-d-luffy", kind: "rise", fromTier: "A", toTier: "S" },
      { characterId: "the-wings-zoro-sanji", kind: "rise", fromTier: "B", toTier: "A" },
      { characterId: "the-five-elders-st-marcus-mars", kind: "rise", fromTier: "B", toTier: "A" },
      { characterId: "unexpected-collaboration-rob-lucci", kind: "rise", fromTier: "B", toTier: "B" },
      { characterId: "film-z-zephyr", kind: "rise", fromTier: null, toTier: "B" },
      { characterId: "seraphim-s-snake", kind: "rise", fromTier: "B", toTier: "B" },
      { characterId: "battle-of-monsters-on-onigashima-kaido", kind: "rise", fromTier: "B", toTier: "B" },
      { characterId: "the-five-elders-st-jaygarcia-saturn", kind: "rise", fromTier: null, toTier: "C" },
      { characterId: "unexpected-collaboration-kaku", kind: "rise", fromTier: null, toTier: "C" },
      { characterId: "the-five-elders-st-ethanbaron-v-nusjuro", kind: "fall", fromTier: "A", toTier: "B" },
      { characterId: "film-red-shanks", kind: "fall", fromTier: "S", toTier: "B" },
      { characterId: "the-pirate-king-s-left-arm-scopper-gaban", kind: "fall", fromTier: "A", toTier: "B" },
      { characterId: "blackbeard-pirates-kuzan", kind: "fall", fromTier: "B", toTier: "B" },
      { characterId: "the-four-emperors-marshall-d-teach", kind: "fall", fromTier: "B", toTier: "B" },
    ],
};

const december16WarcuryFollowUp: ImportantTierUpdate = {
  id: "2026-12-16-warcury-zoro-sanji-follow-up",
  status: "published",
  publishedAt: "2026-12-16T19:27:09+09:00",
  title: "December 16 Tier Review: Zoro & Sanji Up, Warcury Down",
  summary: "Zoro & Sanji rise from A to S Tier and retain their Up assessment. Warcury moves from S to A with a Down assessment. Ju Peter is placed immediately after Zoro & Sanji in S Tier. All other assessments carry forward; these are relative evaluations, not official balance adjustments.",
  changes: [
    { characterId: "the-five-elders-st-topman-warcury", kind: "fall", fromTier: "S", toTier: "A" },
    { characterId: "the-wings-zoro-sanji", kind: "rise", fromTier: "A", toTier: "S" },
    ...december16GunkoReview.changes.filter(({ characterId }) => characterId !== "the-wings-zoro-sanji"),
  ],
};

const december17TierFollowUp: ImportantTierUpdate = {
  id: "2026-12-17-gunko-meta-follow-up",
  status: "published",
  publishedAt: "2026-12-17T11:37:57+09:00",
  title: "December 17 Tier Review: S Tier reorder, Kizaru and Law Down",
  summary: "Awakened Form Rob Lucci moves to the top of S Tier and retains his Up assessment despite moving from SS to S. St. Marcus Mars follows with his Up marker, then Ju Peter and Zoro & Sanji. Flame Emperor Sabo receives a Down assessment at the end of S Tier. White Nika moves from S to the top of A Tier and retains his Up assessment. Winner Island Law moves to the end of A Tier and Kizaru moves immediately after Kuma & Bonney in B Tier; both receive Down assessments. All other markers carry forward. These are relative evaluations, not official balance adjustments.",
  changes: [
    { characterId: "ama-no-murakumo-sword-kizaru", kind: "fall", fromTier: "A", toTier: "B" },
    { characterId: "winner-island-trafalgar-law", kind: "fall", fromTier: "A", toTier: "A" },
    { characterId: "flame-emperor-sabo", kind: "fall", fromTier: "S", toTier: "S" },
    { characterId: "awakened-form-rob-lucci", kind: "rise", fromTier: "SS", toTier: "S", retainedAssessment: true, reason: "Moves from SS to the top of S Tier while retaining the previously displayed Up assessment." },
    { characterId: "the-four-emperors-monkey-d-luffy", kind: "rise", fromTier: "S", toTier: "A", retainedAssessment: true, reason: "Moves from S to the top of A Tier while retaining the previously displayed Up assessment." },
    ...december16WarcuryFollowUp.changes
      .filter(({ characterId }) => characterId !== "awakened-form-rob-lucci" && characterId !== "the-four-emperors-monkey-d-luffy")
      .map((change) => change.characterId === "the-five-elders-st-marcus-mars" ? { ...change, toTier: "S" as const, reason: "Moves to S Tier and keeps the existing Up assessment." } : change),
  ],
};

const december18TierFollowUp: ImportantTierUpdate = {
  id: "2026-12-18-whitebeard-black-lucci-swap",
  status: "published",
  publishedAt: "2026-12-18T23:48:25+09:00",
  title: "December 18 Tier Review: Whitebeard and Rob Lucci swap",
  summary: "Whitebeard and Unexpected Collaboration Rob Lucci exchange positions in A and B Tier. Rob Lucci retains his Up assessment in A Tier; Whitebeard remains without a marker in B Tier. All other placements and assessment directions carry forward. These are relative evaluations, not official balance adjustments.",
  changes: december17TierFollowUp.changes.map((change) =>
    change.characterId === "unexpected-collaboration-rob-lucci"
      ? { ...change, toTier: "A" as const, reason: "Moves into Whitebeard's previous A Tier position and keeps his existing Up assessment." }
      : change),
};

const december19TierFollowUp: ImportantTierUpdate = {
  id: "2026-12-19-b-tier-placement",
  status: "published",
  publishedAt: "2026-12-19T09:03:57+09:00",
  title: "December 19 Tier Review: B Tier placements",
  summary: "Nusjuro moves immediately before Whitebeard and Gaban immediately before Kuma & Bonney in B Tier. Both retain their Down assessments. Blue Pica and white Oden enter B Tier immediately before Stussy, in that order, without new assessment markers. All other placements and markers carry forward. These are relative evaluations, not official balance adjustments.",
  changes: december18TierFollowUp.changes,
};

const december21TierFollowUp: ImportantTierUpdate = {
  id: "2026-12-21-kuzan-nusjuro-placement",
  status: "published",
  publishedAt: "2026-12-21T11:46:26+09:00",
  title: "December 21 Tier Review: Kuzan and Nusjuro",
  summary: "Kuzan moves immediately before Gaban in B Tier and his Down marker is removed. Nusjuro moves immediately before Kuma & Bonney in B Tier and retains his Down assessment. All other placements and markers carry forward. These are relative evaluations, not official balance adjustments.",
  changes: december19TierFollowUp.changes.filter(({ characterId }) => characterId !== "blackbeard-pirates-kuzan"),
};

const december26TierFollowUp: ImportantTierUpdate = {
  id: "2026-12-26-tier-placement",
  status: "published",
  publishedAt: "2026-12-26T16:21:06+09:00",
  title: "December 26 Tier Review: B and C Tier placements",
  summary: "Kalgara and Paramount War Sengoku enter B Tier between Whitebeard and Zephyr in that order. Egghead Sanji moves into B Tier immediately after Pica, and Pacifista Mk. III moves immediately before Unexpected Collaboration Kaku in C Tier. Existing assessment markers carry forward; no new markers are added. These are relative evaluations, not official balance adjustments.",
  changes: december21TierFollowUp.changes,
};

const december29TierFollowUp: ImportantTierUpdate = {
  id: "2026-12-29-tier-placement",
  status: "published",
  publishedAt: "2026-12-29T09:43:37+09:00",
  title: "December 29 Tier Review: A and B Tier placements",
  summary: "White Nika moves immediately after Warcury in A Tier. Green Oden moves from C Tier into Kuzan's former B Tier position, immediately before Gaban. Blackbeard moves immediately after Gaban. Kuzan moves immediately after Whitebeard, followed by Kaido's Son Yamato, who moves up from C Tier. Black Roger moves immediately after Pica. Existing assessment markers carry forward; no new markers are added. These are relative evaluations, not official balance adjustments.",
  changes: december26TierFollowUp.changes,
};

const january1ElbaphReview: ImportantTierUpdate = {
  id: "2027-01-01-elbaph-luffy-meta-review",
  status: "published",
  publishedAt: "2027-01-01T11:09:44+09:00",
  title: "Elbaph Luffy Meta: 7 Up, 5 Down and 1 new character",
  summary: "Elbaph Luffy debuts at the top of A Tier. The rankings reflect the new meta following his arrival, with seven Up and five Down assessments. Egghead Jinbe enters B Tier immediately after Blackbeard. These are relative evaluations, not official balance adjustments.",
  changes: [
    { characterId: "elbaph-monkey-d-luffy", kind: "new", fromTier: null, toTier: "A" },
    { characterId: "film-red-shanks", kind: "rise", fromTier: "B", toTier: "A" },
    { characterId: "animal-kingdom-pirates-lead-performer-king", kind: "rise", fromTier: "A", toTier: "A" },
    { characterId: "great-pirate-gol-d-roger", kind: "rise", fromTier: "B", toTier: "A" },
    { characterId: "the-four-emperors-marshall-d-teach", kind: "rise", fromTier: "B", toTier: "B" },
    { characterId: "egghead-jinbe", kind: "rise", fromTier: null, toTier: "B" },
    { characterId: "the-blue-dorry", kind: "rise", fromTier: "C", toTier: "B" },
    { characterId: "happy-halloween-uta", kind: "rise", fromTier: "C", toTier: "B" },
    { characterId: "the-wings-zoro-sanji", kind: "fall", fromTier: "S", toTier: "A" },
    { characterId: "flame-emperor-sabo", kind: "fall", fromTier: "S", toTier: "A" },
    { characterId: "ama-no-murakumo-sword-kizaru", kind: "fall", fromTier: "B", toTier: "B" },
    { characterId: "the-five-elders-st-ethanbaron-v-nusjuro", kind: "fall", fromTier: "B", toTier: "B" },
    { characterId: "blackbeard-pirates-kuzan", kind: "fall", fromTier: "B", toTier: "B" },
  ],
};

const january2RogerFollowUp: ImportantTierUpdate = {
  id: "2027-01-02-black-roger-placement",
  status: "published",
  publishedAt: "2027-01-02T10:26:36+09:00",
  title: "January 2 Tier Review: Black Roger placement",
  summary: "Black Roger moves immediately after Gaban in B Tier while retaining his Up assessment. All other placements and assessment markers remain unchanged. These are relative evaluations, not official balance adjustments.",
  changes: january1ElbaphReview.changes.map((change) =>
    change.characterId === "great-pirate-gol-d-roger"
      ? { ...change, fromTier: "A" as const, toTier: "B" as const, retainedAssessment: true, reason: "Moves from A to B Tier immediately after Gaban while keeping the existing Up assessment." }
      : change),
};

export const importantTierUpdates: ImportantTierUpdate[] = [
  january2RogerFollowUp,
  january1ElbaphReview,
  december29TierFollowUp,
  december26TierFollowUp,
  december21TierFollowUp,
  december19TierFollowUp,
  december18TierFollowUp,
  december17TierFollowUp,
  december16WarcuryFollowUp,
  december16GunkoReview,
  december9TierReorder,
  december7TierReorder,
  november24TierReorder,
  november19TierReorder,
  {
    id: "2026-11-15-bonney-lucci-sabo-placement",
    status: "published",
    publishedAt: "2026-11-15T07:29:35+09:00",
    title: "Bonney, Lucci and Sabo ranking update",
    summary: "Bonney leads SS Tier, followed by Awakened Form Rob Lucci and Ju Peter. Flame Emperor Sabo leads S Tier. The existing Up and Down assessments carry forward.",
    changes: november15PlacementChanges,
  },
  november14LucciReview,
  november14ShanksReview,
  november12TierReview,
  november4TierReview,
  october22TierAssessmentFollowUp,
  warcuryJuPeterOctober21Review,
  {
    id: "2026-10-10-oden-meta-follow-up",
    status: "published",
    publishedAt: "2026-10-10T13:50:00+09:00",
    title: "Oden Buff Meta Impact: 2 additional ranking changes",
    summary: "Following our October 8 review, Zoro & Sanji move to the bottom of S Tier and St. Marcus Mars moves to the top. These are relative ranking changes caused by Oden's buff and its impact on the meta, not balance adjustments to either character. The seven October 8 changes are retained below: seven rises and two drops across the combined review.",
    changes: [
      {
        characterId: "the-wings-zoro-sanji",
        kind: "fall",
        fromTier: "S",
        toTier: "S",
        reason: "Down to the bottom of S Tier: Oden's buff has shifted the meta, lowering Zoro & Sanji's relative evaluation. Zoro & Sanji themselves have not received a balance adjustment.",
      },
      {
        characterId: "the-five-elders-st-marcus-mars",
        kind: "rise",
        fromTier: "S",
        toTier: "S",
        reason: "Up to the top of S Tier: Oden's buff has shifted the meta, raising St. Marcus Mars's relative evaluation. St. Marcus Mars himself has not received a balance adjustment.",
      },
      // The latest event owns all markers; retain the October 8 review's seven changes.
      ...odenBuffOctober8Review.changes,
    ],
  },
  odenBuffOctober8Review,
  {
    id: "2026-10-03-halloween-uta-rise",
    status: "published",
    publishedAt: "2026-10-03T19:00:00+09:00",
    title: "Happy Halloween Uta rises into B Tier",
    summary: "Recent buffs move Happy Halloween Uta from unranked into B Tier.",
    changes: [
      {
        characterId: "happy-halloween-uta",
        kind: "rise",
        fromTier: null,
        toTier: "B",
        reason:
          "The recent buffs greatly improved Uta’s Treasure control and durability. Above 50% HP, she can ignore enemies while capturing Treasure and while charging her team’s Treasure Gauge up to 150%, making her significantly more reliable in contested Treasure Areas.",
      },
    ],
  },
];
