import { useParams, useNavigate } from "react-router-dom";
import { jobs } from "../data/jobs";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const job = jobs.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-bold">Job not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 border rounded-lg hover:bg-gray-100"
      >
        ← Back
      </button>

      {/* HEADER */}
      <div className="flex items-center gap-4">
        <img
          src={job.logo}
          alt={job.company}
          className="w-14 h-14 object-contain"
        />

        <div>
          <h1 className="text-2xl font-bold">{job.title}</h1>
          <p className="text-gray-600">{job.company}</p>
        </div>
      </div>

      {/* INFO */}
      <div className="mt-6 grid md:grid-cols-3 gap-4 text-sm">
        <div className="p-4 border rounded-lg">
          <p className="text-gray-500">Location</p>
          <p className="font-semibold">{job.location}</p>
        </div>

        <div className="p-4 border rounded-lg">
          <p className="text-gray-500">Job Type</p>
          <p className="font-semibold">{job.type}</p>
        </div>

        <div className="p-4 border rounded-lg">
          <p className="text-gray-500">Salary</p>
          <p className="font-semibold">{job.salary}</p>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-2">Job Description</h2>
        <p className="text-gray-700">{job.description}</p>
      </div>

      {/* RESPONSIBILITIES */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-2">Responsibilities</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          {job.responsibilities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      {/* APPLY BUTTON */}
      <div className="mt-10">
        <button
          className="px-6 py-3 text-white rounded-lg font-semibold"
          style={{ backgroundColor: "var(--primary)" }}
        >
          Apply Now
        </button>
      </div>

    </div>
  );
}