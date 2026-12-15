/**
 * Pre-release preparation for OPBR Guide's standard Scout Simulator.
 * The site owner approved the provisional non-pickup rates and a month-end
 * closing date. Update the closing date and other unverified settings on release.
 *
 * Pickup rate: supplied by the site owner (0.2%).
 * Character release time: the supplied official announcement image.
 * The scout's actual schedule, official title, pull costs and non-pickup
 * rates still need to be checked against the in-game scout.
 * The provisional normal-pull rates reuse the single-pickup Awakened Form
 * Rob Lucci model in main.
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
    name: "Extreme Bounty Festival",
    bannerImg: "/scouts/holy-knight-st-gunko-20261231.webp",
    startAt: "2026-12-16T14:00:00+09:00",
    endAt: "2026-12-31T13:59:59+09:00", // Provisional; actual end date pending.
    pullOptions: {
        single: { pullCount: 1, diamondCost: 5 },
        multi: { pullCount: 11, diamondCost: 50 },
    },
    pickups,
    featuredCharacterId: "holy-knight-st-gunko",
    provisionalNotice:
        "Pre-release estimate: St. Gunko is the only featured character at 0.2% per pull. The scout schedule, non-featured rates, and pull costs are provisional and may differ from the in-game scout. No guaranteed pulls, step-up rewards or ticket scouts are simulated.",
    rates: {
        pickup: totalPickupRate,
        bf: 2.86,
        "star-4": 3.94,
        "star-3": 35,
        "star-2": 58,
    },
};
