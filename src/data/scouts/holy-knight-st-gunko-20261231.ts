/**
 * Standard scout updated from the in-game English screens on December 16, 2026.
 * Source: IMG_6252–IMG_6254. The official displayed rates are ★4 7%, ★3 35%,
 * ★2 58%, St. Gunko 0.2%, and non-featured BF 0.0193103% per character
 * (Prince Grus and Koby agree). Scout Importer V1 uses the current character
 * master (151 BF) to aggregate the non-featured pool, giving 2.92% BF and
 * 3.88% other ★4 after rounding. The full in-game pool was not captured.
 * Keep the existing ID and banner path to preserve links to this scout.
 */
import type { ScoutBanner, ScoutPickup } from "./type";

const pickups = [
    {
        characterId: "holy-knight-st-gunko",
        rate: 0.2,
    },
] satisfies readonly ScoutPickup[];

const totalPickupRate = pickups.reduce(
    (total, pickup) => total + pickup.rate,
    0,
);

export const scoutHolyKnightStGunko20261231: ScoutBanner = {
    id: "holy-knight-st-gunko-20261231",
    name: "[8th Anniversary] Extreme Bounty Festival",
    bannerImg: "/scouts/holy-knight-st-gunko-20261231.webp",
    startAt: "2026-12-16T14:00:00+09:00",
    endAt: "2027-01-26T10:59:59+09:00",
    pullOptions: {
        single: { pullCount: 1, diamondCost: 5 },
        multi: { pullCount: 11, diamondCost: 50 },
    },
    pickups,
    featuredCharacterId: "holy-knight-st-gunko",
    provisionalNotice:
        "Standard scout using in-game rates; non-featured pool totals are estimated from the character catalog. The once-daily discounted pull, gifts, and ticket scouts are not simulated.",
    rates: {
        pickup: totalPickupRate,
        bf: 2.92,
        "star-4": 3.88,
        "star-3": 35,
        "star-2": 58,
    },
};
