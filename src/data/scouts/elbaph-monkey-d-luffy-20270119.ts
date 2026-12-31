// Reviewed Step 1 rates. The estimated BF subtotal uses 148 × 0.0135135% ≈ 2%, as in the previous 1% BF format.

import type {
    ScoutBanner,
    ScoutPickup,
} from "./type";

const pickups = [
    {
        characterId: "elbaph-monkey-d-luffy",
        rate: 1,
    },
] satisfies readonly ScoutPickup[];

const totalPickupRate = pickups.reduce(
    (total, pickup) => total + pickup.rate,
    0,
);

export const scoutElbaphMonkeyDLuffy20270119: ScoutBanner = {
    id: "elbaph-monkey-d-luffy-20270119",
    name: "5-Step [2027 New Year's] Bounty Festival",
    bannerImg: "/scouts/elbaph-monkey-d-luffy-20270119.webp",
    startAt: "2026-12-31T14:00:00+09:00",
    endAt: "2027-01-19T13:59:59+09:00",
    pullOptions: {
        single: { pullCount: 1, diamondCost: 5 },
        multi: { pullCount: 11, diamondCost: 50 },
    },
    pickups,
    featuredCharacterId: "elbaph-monkey-d-luffy",
    provisionalNotice: "Normal rates only. Step discounts and guaranteed pulls are excluded. Non-featured characters use the simulator’s shared pool and estimated category rates.",
    rates: {
        pickup: totalPickupRate,
        bf: 2,
        "star-4": 4,
        "star-3": 35,
        "star-2": 58,
    },
};
