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
export const tierList: TierRow[] = [
  { tier: "god", colorClass: "god", hidden: true, characterIds: [] },
  {
    tier: "SS",
    colorClass: "SS",
    characterIds: [
      "holy-knight-st-gunko",
      "awakened-form-rob-lucci",
    ],
  },
  {
    tier: "S",
    colorClass: "S",
    characterIds: [
      "flame-emperor-sabo",
      "the-wings-zoro-sanji",
      "the-five-elders-st-shepherd-ju-peter",
      "the-four-emperors-monkey-d-luffy",
    ],
  },
  {
    tier: "A",
    colorClass: "A",
    characterIds: [
      "winner-island-trafalgar-law",
      "future-where-i-m-the-most-free-jewelry-bonney",
      "the-five-elders-st-topman-warcury",
      "ama-no-murakumo-sword-kizaru",
      "great-pirate-edward-newgate",
      "the-five-elders-st-marcus-mars",
      "animal-kingdom-pirates-lead-performer-king",
    ],
  },
  {
    tier: "B",
    colorClass: "B",
    characterIds: [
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
      "egghead-tony-tony-chopper",
    ],
  },
  {
    tier: "C",
    colorClass: "C",
    characterIds: [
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
      "naval-science-team-battle-weapon-pacifista-mk-iii",
    ],
  },
  { tier: "D", colorClass: "D", hidden: true, characterIds: [] },
];

// Visibility only affects the public ranking table. Hidden placements still resolve in updates.
export const visibleTierList = tierList.filter((row) => !row.hidden && row.characterIds.length > 0);
