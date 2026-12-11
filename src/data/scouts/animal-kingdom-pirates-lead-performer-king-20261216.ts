/* Generated with Scout Importer V1 from reviewed Step 1 rates. */

import type {
    ScoutBanner,
    ScoutPickup,
} from "./type";

const pickups = [
    {
        characterId: "animal-kingdom-pirates-lead-performer-king",
        rate: 0.4477611,
    },
    {
        characterId: "top-secret-special-force-captain-of-sword-x-drake",
        rate: 0.8333333,
    },
] satisfies readonly ScoutPickup[];

const totalPickupRate = pickups.reduce(
    (total, pickup) => total + pickup.rate,
    0,
);

export const scoutAnimalKingdomPiratesLeadPerformerKing20261216: ScoutBanner = {
    id: "animal-kingdom-pirates-lead-performer-king-20261216",
    name: "4-Step Almost 8th Anniversary Scout #2",
    bannerImg: "/scouts/animal-kingdom-pirates-lead-performer-king-20261216.webp",
    startAt: "2026-12-10T14:00:00+09:00",
    endAt: "2026-12-16T13:59:59+09:00",
    pullOptions: {
        single: { pullCount: 1, diamondCost: 5 },
        multi: { pullCount: 10, diamondCost: 50 },
    },
    pickups,
    featuredCharacterId: "animal-kingdom-pirates-lead-performer-king",
    provisionalNotice: "Standard scout using Step 1 rates and shared non-featured character pools.",
    rates: {
        pickup: totalPickupRate,
        bf: 29.55,
        "star-4": 69.1689056,
        "star-3": 0,
        "star-2": 0,
    },
};
