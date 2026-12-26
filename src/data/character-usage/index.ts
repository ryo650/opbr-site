import { characterUsage20260802 } from "./snapshots/2026-08-02";
import { characterUsage20260819 } from "./snapshots/2026-08-19";
import { characterUsage20260826 } from "./snapshots/2026-08-26";
import { characterUsage20260902 } from "./snapshots/2026-09-02";
import { characterUsage20260909 } from "./snapshots/2026-09-09";
import { characterUsage20260919 } from "./snapshots/2026-09-19";
import { characterUsage20260926 } from "./snapshots/2026-09-27";
import { characterUsage20261010 } from "./snapshots/2026-10-10";

import { characterUsage20261216, characterUsage20261216Source } from "./snapshots/2026-12-16";
import { characterUsage20261226, characterUsage20261226Source } from "./snapshots/2026-12-26";

// Provisional provenance is kept separately. Public inclusion is explicitly listed below.
export const provisionalCharacterUsageSnapshots = [
  { snapshot: characterUsage20261216, source: characterUsage20261216Source },
  { snapshot: characterUsage20261226, source: characterUsage20261226Source },
] as const;

export const characterUsageSnapshots = [
  characterUsage20260802,
  characterUsage20260819,
  characterUsage20260826,
  characterUsage20260902,
  characterUsage20260909,
  characterUsage20260919,
  characterUsage20260926,
  characterUsage20261010,
  characterUsage20261216, // Editorially approved for display with a provisional notice.
  characterUsage20261226, // Proposed in draft PR with visible sequential-observation and reobservation notices.
].sort(
  (a, b) =>
    new Date(a.date).getTime() -
    new Date(b.date).getTime(),
);

export const latestCharacterUsage =
  characterUsageSnapshots.at(-1);

export const previousCharacterUsage =
  characterUsageSnapshots.at(-2) ?? null;

export * from "./type";
export * from "./helpers";

export * from "./processing";
