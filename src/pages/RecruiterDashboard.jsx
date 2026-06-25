import StatCard from "../components/dashboard/StatCard";
import PostedJobCard from "../components/dashboard/PostedJobCard";
import { jobs } from "../data/jobs";

export default function RecruiterDashboard() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6">
        Recruiter Dashboard
      </h1>

      {/* STATS */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">

        <StatCard title="Total Jobs Posted" value="24" subtitle="This month" />
        <StatCard title="Applications" value="128" subtitle="Total received" />
        <StatCard title="Active Jobs" value="8" subtitle="Currently open" />
        <StatCard title="Hires" value="5" subtitle="Successful hires" />

      </div>

      {/* POSTED JOBS */}
      <h2 className="text-xl font-bold mb-4">
        Posted Jobs
      </h2>

      <div className="space-y-3">
        {jobs.map((job) => (
          <PostedJobCard key={job.id} job={job} />
        ))}
      </div>

    </div>
  );
}