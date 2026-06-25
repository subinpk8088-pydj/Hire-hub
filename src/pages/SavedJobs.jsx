import { useSavedJobs } from "../context/SavedJobsContext";
import JobCard from "../components/jobs/JobCard";

export default function SavedJobs() {
  const { savedJobs } = useSavedJobs();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-6">
        Saved Jobs
      </h1>

      {savedJobs.length === 0 ? (
        <p className="text-gray-500">No saved jobs yet</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

    </div>
  );
}