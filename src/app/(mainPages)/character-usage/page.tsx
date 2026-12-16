import type { Metadata } from "next";
import { characterUsageSnapshots, provisionalCharacterUsageSnapshots, getAvailableCharacterIds, processCharacterUsageSnapshots } from "@/data/character-usage";
import { characters } from "@/data/characters";
import CharacterUsageAnalytics from "./CharacterUsageAnalytics";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/character-usage" },
  title: "Top League Character Usage | OPBR",
  description: "Explore estimated character usage among top One Piece Bounty Rush League Battle players.",
};

export default function CharacterUsagePage() {
  const snapshots = processCharacterUsageSnapshots(characterUsageSnapshots);
  const availableCharacters = getAvailableCharacterIds(characterUsageSnapshots)
    .map((id) => characters[id])
    .sort((a, b) => a.name.localeCompare(b.name));
  const latest = snapshots.at(-1);
  const publishedProvisional = provisionalCharacterUsageSnapshots.filter(({ snapshot }) => snapshots.some(({ date }) => date === snapshot.date));
  const latestIsProvisional = publishedProvisional.some(({ snapshot }) => snapshot.date === latest?.date);
  const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

  return (
    <main id="main-content" tabIndex={-1} className={`${styles.page} upper-page-background`}>
      <div className={styles.content}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>League Battle Analytics</p>
          <h1>Top League Character Usage</h1>
          <p className={styles.description}>Manually recorded from the teams used by top League Battle players, then translated into estimated player usage.</p>
          {latest ? (
            <dl className={styles.heroStats}>
              <div><dt>Latest update</dt><dd>{formatDate(latest.date)}{latestIsProvisional ? " (Provisional)" : ""}</dd></div>
              <div><dt>Target players</dt><dd>{latest.targetPlayers}</dd></div>
              <div><dt>Recorded slots</dt><dd>{latest.recordedSlots}</dd></div>
              <div><dt>Data coverage</dt><dd>{latest.coverage.toFixed(1)}%</dd></div>
            </dl>
          ) : <p className={styles.empty}>No character usage snapshots are available yet.</p>}
          <p className={styles.disclaimer}>Data is collected manually and may contain minor counting errors.</p>
          {publishedProvisional.map(({ snapshot, source }) => (
            <p key={snapshot.date} className={styles.disclaimer}>
              <strong>Provisional data — {formatDate(snapshot.date)}.</strong>{" "}
              Global League Score Ranking, ranks 1–100, observed Main and Sub only (Support excluded). {source.limitations.join(" ")} Data coverage measures recorded slots, not verification.
            </p>
          ))}
        </header>
        {latest && (
          <CharacterUsageAnalytics
            snapshots={snapshots}
            availableCharacters={availableCharacters}
          />
        )}
      </div>
    </main>
  );
}
