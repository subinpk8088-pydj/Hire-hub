import { FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useSavedJobs } from "../../context/SavedJobsContext";

export default function JobCard({ job }) {
  const navigate = useNavigate();
  const { savedJobs, saveJob, removeJob } = useSavedJobs();

  const isSaved = savedJobs.some((j) => j.id === job.id);

  const handleSave = () => {
    if (isSaved) {
      removeJob(job.id);
    } else {
      saveJob(job);
    }
  };

  return (
    <div className="border rounded-xl p-5 shadow-sm hover:shadow-md transition bg-white">

      {/* TOP */}
      <div className="flex items-center gap-3">
        <img
          src={job.logo}
          alt={job.company}
          className="w-10 h-10 object-contain"
        />

        <div>
          <h3 className="font-semibold text-lg">{job.title}</h3>
          <p className="text-gray-500 text-sm">{job.company}</p>
        </div>
      </div>

      {/* DETAILS */}
      <div className="mt-4 space-y-2 text-sm text-gray-600">

        <div className="flex items-center gap-2">
          <FaMapMarkerAlt />
          <span>{job.location}</span>
        </div>

        <div className="flex items-center gap-2">
          <FaBriefcase />
          <span>{job.type}</span>
        </div>

        <div className="font-semibold text-gray-800">
          {job.salary}
        </div>
      </div>

      {/* ACTIONS */}
      <div className="mt-5 flex gap-2">

        <button
          onClick={() => navigate(`/job/${job.id}`)}
          className="flex-1 py-2 rounded-lg text-white font-medium"
          style={{ backgroundColor: "var(--primary)" }}
        >
          View Details
        </button>

        <button
          onClick={handleSave}
          className={`px-4 py-2 border rounded-lg transition ${
            isSaved ? "bg-green-100 text-green-700" : "hover:bg-gray-100"
          }`}
        >
          {isSaved ? "Saved" : "Save"}
        </button>

      </div>

    </div>
  );
}