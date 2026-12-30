/* Generated with the Scout Importer V1 core from reviewed Step 1 rates. */

import type {
    ScoutBanner,
    ScoutPickup,
} from "./type";

const pickups = [
    {
        characterId: "awakened-form-rob-lucci",
        rate: 0.05,
    },
    {
        characterId: "gear-five-monkey-d-luffy",
        rate: 0.05,
    },
    {
        characterId: "battle-of-monsters-on-onigashima-kaido",
        rate: 0.05,
    },
    {
        characterId: "kaido-s-son-yamato",
        rate: 0.05,
    },
] satisfies readonly ScoutPickup[];

const totalPickupRate = pickups.reduce(
    (total, pickup) => total + pickup.rate,
    0,
);

export const scoutAwakenedFormRobLucci20270122: ScoutBanner = {
    id: "awakened-form-rob-lucci-20270122",
    name: "5-Step [2026 Final] Extreme Bounty Festival",
    bannerImg: "/scouts/awakened-form-rob-lucci-20270122.webp",
    startAt: "2026-12-29T14:00:00+09:00",
    endAt: "2027-01-22T13:59:59+09:00",
    pullOptions: {
        single: { pullCount: 1, diamondCost: 5 },
        multi: { pullCount: 11, diamondCost: 50 },
    },
    pickups,
    featuredCharacterId: "awakened-form-rob-lucci",
    rates: {
        pickup: totalPickupRate,
        bf: 2.86,
        "star-4": 3.94,
        "star-3": 35,
        "star-2": 58,
    },
};
