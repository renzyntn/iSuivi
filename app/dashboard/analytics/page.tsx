import { Metadata } from "next";
import Applications from "../../components/AnalyticsCard/Applications";
import JobOffers from "../../components/AnalyticsCard/JobOffers";
import Interviews from "../../components/AnalyticsCard/Interviews";
import SavedJobs from "../../components/AnalyticsCard/SavedJobs";
import Activity from "../../components/AnalyticsCard/Activity";

export const metadata: Metadata = {
  title: "Analytics – iSuivi",
  description: "Monitor your job applications data and activity status.",
};

export default function Analytics() {
  return (
    <section className="space-y-4 md:space-y-8 mt-2">
      <div className="grid grid-cols-1 md:grid-cols-4 justify-items-center gap-4">
        <Applications />
        <JobOffers />
        <Interviews />
        <SavedJobs />
      </div>
      <Activity />
    </section>
  );
}
