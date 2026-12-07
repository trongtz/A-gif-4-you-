import { SingleScreenExperience } from "@/components/pages/SingleScreenExperience";
import { getPublicStats } from "@/lib/publicStats";

/** The counter is shared by everyone, so the page is rebuilt at most once a minute instead of per visit. */
export const revalidate = 60;

export default async function HomePage() {
  const stats = await getPublicStats();
  return <SingleScreenExperience approvedLetters={stats?.approvedLetters ?? null} />;
}
