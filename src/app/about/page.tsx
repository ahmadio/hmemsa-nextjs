export const dynamic = "force-dynamic";

import { AboutHero } from "@/components/about/about-hero";
import { AnnualReports } from "@/components/about/annual-reports";

export const metadata = {
  title: "About Us | Hmemsa",
  description:
    "Learn about our mission, team, and impact in improving education and healthcare for Moroccan children.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      {/* <Timeline /> */}
      {/* <TeamGrid /> */}
      <AnnualReports />
      {/* <FinancialCharts /> */}
      {/* <BoardMembers /> */}
      {/* <Certifications /> */}
    </main>
  );
}
