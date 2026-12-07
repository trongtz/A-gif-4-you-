import { SingleScreenExperience } from "@/components/pages/SingleScreenExperience";
import { getEventWindow, getPublicStats } from "@/lib/publicStats";

/** The counter is shared by everyone, so the page is rebuilt at most once a minute instead of per visit. */
export const revalidate = 60;

export default async function HomePage() {
  const [stats, eventWindow] = await Promise.all([getPublicStats(), getEventWindow()]);
  return <SingleScreenExperience approvedLetters={stats?.approvedLetters ?? null} eventWindow={eventWindow} />;
}
