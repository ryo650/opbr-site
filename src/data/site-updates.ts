type SiteUpdateImage = {
  src: `/${string}`;
  alt: string;
  width: number;
  height: number;
  kind: "medal" | "banner" | "character";
};

export type SiteUpdate = {
  id: string;
  /** Site publication date in UTC (YYYY-MM-DD), not a game event date. */
  date: string;
  title: string;
  category: "content" | "guide" | "feature";
  description: string;
  /** Optional Home priority. Lower positive numbers appear first. */
  featuredRank?: number;
  image?: SiteUpdateImage | [SiteUpdateImage, SiteUpdateImage];
  links: readonly { href: `/${string}`; label: string }[];
};

export const siteUpdateCategoryLabels: Record<SiteUpdate["category"], string> = {
  content: "Content added",
  guide: "Guide update",
  feature: "Site feature",
};

// Only record additions available on the published site. See docs/site-updates.md.
export const siteUpdates: readonly SiteUpdate[] = [
  {
    id: "elbaph-luffy-meta-tier-list-20270101",
    date: "2027-01-01",
    title: "Tier List updated after Elbaph Luffy's release",
    category: "content",
    featuredRank: 1,
    image: {
      src: "/characters/white/elbaph-monkey-d-luffy.webp",
      alt: "Elbaph Monkey D. Luffy character artwork",
      width: 505,
      height: 525,
      kind: "character",
    },
    description:
      "Elbaph Luffy enters at the top of A Tier. Explore the updated rankings following his arrival, including seven Up and five Down assessments.",
    links: [{ href: "/tier-list", label: "View the updated Tier List" }],
  },
  { id: "st-gunko-pre-release-guide", date: "2026-12-15", title: "St. Gunko pre-release guide added", category: "guide", featuredRank: 1, image: { src: "/characters/red/holy-knight-st-gunko.png", alt: "St. Gunko character artwork", width: 500, height: 500, kind: "character" }, description: "Explore the pre-release St. Gunko guide, including announced abilities, skill and SP Capture clips, predicted matchups, and gameplay tips.", links: [{ href: "/characters/holy-knight-st-gunko", label: "Read Gunko's guide" }] },
  {
    id: "lucci-shanks-buffs-tier-list-20261112",
    date: "2026-11-12",
    title: "Tier List updated after Lucci and Shanks buffs",
    category: "content",
    featuredRank: 1,
    image: [
      {
        src: "/characters/blue/awakened-form-rob-lucci.webp",
        alt: "Awakened Form Rob Lucci",
        width: 320,
        height: 340,
        kind: "character",
      },
      {
        src: "/characters/green/film-red-shanks.webp",
        alt: "FILM RED Shanks",
        width: 431,
        height: 414,
        kind: "character",
      },
    ],
    description:
      "After their buffs, Awakened Form Rob Lucci moves from B to SS Tier and FILM RED Shanks moves from C to A Tier. See the latest rankings and other tier changes.",
    links: [{ href: "/tier-list", label: "View the updated Tier List" }],
  },
  {
    id: "st-topman-warcury-pre-release-guide",
    date: "2026-10-20",
    title: "St. Topman Warcury pre-release guide added",
    category: "guide",
    featuredRank: 1,
    image: {
      src: "/characters/black/the-five-elders-st-topman-warcury.webp?v=96be9b0c9a5d",
      alt: "St. Topman Warcury character artwork",
      width: 876,
      height: 676,
      kind: "character",
    },
    description:
      "Explore the pre-release Character Guide for St. Topman Warcury, including his Defensive Shield, Defender/Attacker switching, skill and Normal Attack videos, predicted matchups, and practical gameplay tips ahead of his October 21 debut.",
    links: [
      { href: "/characters/the-five-elders-st-topman-warcury", label: "Read Warcury's guide" },
    ],
  },
  {
    id: "five-elders-warcury-peter-ex-scout-20261021",
    date: "2026-10-20",
    title: "Five Elders: Warcury & Peter EX Scout updated",
    category: "content",
    featuredRank: 1,
    image: {
      src: "/scouts/the-five-elders-st-topman-warcury-20261111.webp",
      alt: "St. Topman Warcury and St. Shepherd Ju Peter Extreme Bounty Festival banner",
      width: 1946,
      height: 1032,
      kind: "banner",
    },
    description:
      "Try the updated Extreme Bounty Festival featuring St. Topman Warcury and St. Shepherd Ju Peter in the Scout Simulator, with featured rates of 0.2% each. The scout ends on November 11, 2026 at 13:59:59 JST.",
    links: [
      {
        href: "/scout-simulator/the-five-elders-st-topman-warcury-20261111",
        label: "Try the Five Elders Scout",
      },
    ],
  },
  {
    id: "st-shepherd-ju-peter-pre-release-guide",
    date: "2026-10-20",
    title: "St. Shepherd Ju Peter pre-release guide added",
    category: "guide",
    featuredRank: 1,
    image: {
      src: "/characters/black/the-five-elders-st-shepherd-ju-peter.webp?v=3778d4be853d",
      alt: "St. Shepherd Ju Peter character artwork",
      width: 888,
      height: 719,
      kind: "character",
    },
    description:
      "A pre-release Character Guide for St. Shepherd Ju Peter is now available. Explore SP Capture, strengths and weaknesses, predicted matchups, and gameplay tips ahead of his October 21 debut.",
    links: [
      { href: "/characters/the-five-elders-st-shepherd-ju-peter", label: "Read Peter's guide" },
    ],
  },
  {
    id: "halloween-perona-and-uta-medals",
    // 774021265d7f307abdcfd60b1c0c816441b216ee: 2026-10-01T22:36:22Z.
    date: "2026-10-01",
    title: "Halloween Perona and Uta medals added",
    category: "content",
    featuredRank: 1,
    image: {
      src: "/medals/halloween-perona.webp",
      alt: "Pink Halloween Perona medal artwork",
      width: 200,
      height: 200,
      kind: "medal",
    },
    description:
      "Halloween Perona Medal and I'll Trick You Medal are now in the Medal Builder catalog. Search for either medal to explore its traits and build a combination.",
    links: [{ href: "/medal-builder", label: "Explore in Medal Builder" }],
  },
  {
    id: "uta-birthday-scouts-2026",
    // 126e7dbaa81f065f326a50bdd8ad4995dd799b60: 2026-10-01T22:35:14Z.
    date: "2026-10-01",
    title: "Two Uta birthday scouts added",
    category: "content",
    image: {
      src: "/scouts/happy-halloween-uta-20261027.webp",
      alt: "Happy Halloween Uta on the 2026 birthday celebration scout banner",
      width: 1899,
      height: 991,
      kind: "banner",
    },
    description:
      "The Scout Simulator now includes the 2026 Uta's Birthday Celebration and 2026 Almost Uta's Birthday Bounty Festival banners. Open either banner to view its featured characters and try the simulator.",
    links: [
      {
        href: "/scout-simulator/happy-halloween-uta-20261027",
        label: "Uta's Birthday Celebration",
      },
      {
        href: "/scout-simulator/singer-of-the-new-genesis-uta-20261030",
        label: "Almost Uta's Birthday",
      },
    ],
  },
];

export function getSortedSiteUpdates(updates: readonly SiteUpdate[]): SiteUpdate[] {
  const seen = new Set<string>();
  return updates.filter((update) => {
    if (seen.has(update.id)) return false;
    seen.add(update.id);
    return true;
  }).sort((a, b) => b.date.localeCompare(a.date));
}

export function getHomeSiteUpdates(updates: readonly SiteUpdate[], limit = 3): SiteUpdate[] {
  const sorted = getSortedSiteUpdates(updates);
  const featured = sorted.filter((update) => update.featuredRank !== undefined)
    .sort((a, b) => (a.featuredRank ?? Infinity) - (b.featuredRank ?? Infinity));
  const recent = sorted.filter((update) => update.featuredRank === undefined);
  return [...featured, ...recent].slice(0, Math.max(0, limit));
}
