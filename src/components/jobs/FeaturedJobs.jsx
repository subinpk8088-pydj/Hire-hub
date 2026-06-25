import { jobs } from "../../data/jobs";
import JobCard from "./JobCard";

export default function FeaturedJobs() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-center mb-10">
        Featured Jobs
      </h2>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

    </section>
  );
}