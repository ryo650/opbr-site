import type { TierName } from "./tier-important-updates";

type TierRow = {
  tier: TierName;
  colorClass: string;
  characterIds: string[];
  hidden?: boolean;
};

// Source: user screenshot, November 12, 2026 at 10:30:39 JST, left to right.
// November 12 follow-up places Egghead Sanji immediately after Kuma & Bonney.
// November 14 adds Genius Scientist Vegapunk at the top of C and moves FILM RED Shanks to the end of S.
// The November 14 follow-up places Awakened Form Rob Lucci first in S.
// November 15 moves Bonney and Lucci ahead of Peter in SS and puts Sabo first in S.
// November 19 adds Stussy and reorders A/B/C; November 15 placements are archived in tier-list-archive.ts.
// November 24 adds S-Bear and S-Hawk and reorders Kizaru, Kuzan and black Roger.
// December 7 moves white Shanks out of the rankings and updates B Tier.
// December 9 adds Gaban to A, places Kyros first in B, and moves S-Bear to the end of B.
// December 16 Gunko meta review: screenshot order, with the requested B/C follow-ups.
// December 16 follow-up swaps Warcury and Zoro & Sanji, placing Ju Peter directly after Zoro & Sanji.
// December 17 follow-up: Lucci, Mars and Ju Peter lead S; Sabo closes S; White Nika leads A; Law and Kizaru move down.
// December 18 swaps Whitebeard and black Lucci, retaining all current assessment marks.
// December 19 places Nusjuro and Gaban higher in B, adding blue Pica and white Oden before Stussy.
// December 21 moves Kuzan immediately before Gaban and Nusjuro immediately before Kuma & Bonney in B.
// December 26 adds Kalgara and attacker Sengoku to B, moves Egghead Sanji to B, and reorders Pacifista Mk. III in C.
// December 29 moves green Oden to Kuzan's previous B Tier position, reorders Kuzan, Yamato, Teach and black Roger, and places white Nika immediately after Warcury in A.
// January 1, 2027: Elbaph Luffy meta review, matching the user screenshot (left to right), with Egghead Jinbe added after Blackbeard, followed by Pica and Gaban before Dorry.
// January 1 follow-up: Zoro & Sanji take Shanks' former position in A; Shanks moves immediately after black Lucci. Assessment marks remain unchanged.
// January 2 follow-up: black Roger moves to B immediately after Gaban, retaining his Up assessment.
export const tierList: TierRow[] = [
  { tier: "god", colorClass: "god", hidden: true, characterIds: [] },
  {
    tier: "SS",
    colorClass: "SS",
    characterIds: [
      "holy-knight-st-gunko",
    ],
  },
  {
    tier: "S",
    colorClass: "S",
    characterIds: [
      "the-five-elders-st-marcus-mars",
      "awakened-form-rob-lucci",
      "the-five-elders-st-shepherd-ju-peter",
    ],
  },
  {
    tier: "A",
    colorClass: "A",
    characterIds: [
      "elbaph-monkey-d-luffy",
      "the-wings-zoro-sanji",
      "future-where-i-m-the-most-free-jewelry-bonney",
      "animal-kingdom-pirates-lead-performer-king",
      "the-four-emperors-monkey-d-luffy",
      "flame-emperor-sabo",
      "the-five-elders-st-topman-warcury",
      "unexpected-collaboration-rob-lucci",
      "film-red-shanks",
      "winner-island-trafalgar-law",
    ],
  },
  {
    tier: "B",
    colorClass: "B",
    characterIds: [
      "battle-of-monsters-on-onigashima-kaido",
      "the-four-emperors-marshall-d-teach",
      "egghead-jinbe",
      "don-quixote-pirates-supreme-officer-pica",
      "the-pirate-king-s-left-arm-scopper-gaban",
      "great-pirate-gol-d-roger",
      "the-blue-dorry",
      "father-and-daughter-kuma-bonny",
      "great-pirate-edward-newgate",
      "happy-halloween-uta",
      "paramount-war-sengoku",
      "ama-no-murakumo-sword-kizaru",
      "the-five-elders-st-ethanbaron-v-nusjuro",
      "blackbeard-pirates-kuzan",
      "egghead-tony-tony-chopper",
      "the-great-warrior-of-shandora-kalgara",
    ],
  },
  {
    tier: "C",
    colorClass: "C",
    characterIds: [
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
      "egghead-sanji",
    ],
  },
  { tier: "D", colorClass: "D", hidden: true, characterIds: [] },
];

// Visibility only affects the public ranking table. Hidden placements still resolve in updates.
export const visibleTierList = tierList.filter((row) => !row.hidden && row.characterIds.length > 0);
