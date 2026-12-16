import type { CharacterUsageSnapshot } from "../type";

// Global League Score Ranking, ranks 1–100, Party Details Main/Sub only.
// 200 slots were observed; 193 are matched to the current character catalog.
// This entire snapshot is provisional: the rank-7 profile-to-rank link is unverified.
// Keep out of characterUsageSnapshots (public analytics) pending editorial approval.
export const characterUsage20261216 = {
  date: "2026-12-16",
  targetPlayers: 100,
  usage: {
    "holy-knight-st-gunko": 36,
    "the-five-elders-st-shepherd-ju-peter": 29,
    "the-five-elders-st-topman-warcury": 21,
    "the-wings-zoro-sanji": 18,
    "awakened-form-rob-lucci": 15,
    "winner-island-trafalgar-law": 9,
    "animal-kingdom-pirates-lead-performer-king": 9,
    "the-four-emperors-monkey-d-luffy": 8,
    "unexpected-collaboration-rob-lucci": 5,
    "the-pirate-king-s-left-arm-scopper-gaban": 5,
    "ama-no-murakumo-sword-kizaru": 5,
    "film-red-shanks": 4,
    "flame-emperor-sabo": 4,
    "the-five-elders-st-marcus-mars": 4,
    "kaido-s-son-yamato": 3,
    "father-and-daughter-kuma-bonny": 2,
    "the-five-elders-st-ethanbaron-v-nusjuro": 2,
    "the-four-emperors-marshall-d-teach": 2,
    "future-where-i-m-the-most-free-jewelry-bonney": 1,
    "happy-halloween-uta": 1,
    "veau-vengeance-sanji": 1,
    "legendary-gladiator-kyros": 1,
    "naval-science-team-battle-weapon-pacifista-mk-iii": 1,
    "battle-of-monsters-on-onigashima-kaido": 1,
    "daimyo-of-kuri-kozuki-oden": 1,
    "bounty-hunter-johnny": 1,
    "tontatta-pirates-captain-leo": 1,
    "genius-scientist-vegapunk": 1,
    "kuja-pirates-captain-boa-hancock": 1,
    "king-of-the-pirates-gol-d-roger": 1,
  },
} satisfies CharacterUsageSnapshot;

// Provenance and unresolved counts are preserved outside the standard usage map.
export const characterUsage20261216Source = {
  status: "provisional",
  region: "global",
  ranking: "League Score Ranking",
  rankRange: [1, 100],
  observationWindow: {
    approximateStart: "2026-12-16T17:18:00+09:00",
    approximateEnd: "2026-12-16T17:34:00+09:00",
  },
  collection: "manual visual observation",
  partySlots: ["Main", "Sub"],
  supportExcluded: true,
  observedSlots: 200,
  unresolved: [
    { sourceName: "Free / Jewelry Bonney", count: 7 },
  ],
  limitations: [
    "Leaderboard ranks may have changed during observation.",
    "The profile-to-rank association for rank 7 was not verified; the entire count is provisional.",
    "Free / Jewelry Bonney has no exact catalog match and is intentionally unassigned, distinct from Future Where I'm the Most Free / Jewelry Bonney.",
  ],
} as const;
