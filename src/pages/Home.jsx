import { useState } from "react";
import { jobs } from "../data/jobs";
import JobCard from "../components/jobs/JobCard";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function Home() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchType = type === "All" || job.type === type;

    return matchSearch && matchType;
  });

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen transition">

      {/* HERO */}
      <div className="bg-[var(--bg-soft)] dark:bg-gray-800 py-20 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold">
          Find Your Dream Job with{" "}
          <span style={{ color: "var(--primary)" }}>HireHub</span>
        </h1>

        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Modern job portal built with React
        </p>

        {/* SEARCH */}
        <div className="mt-8 flex flex-col md:flex-row gap-3 justify-center">

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs"
            className="px-4 py-3 rounded-lg border dark:bg-gray-900 dark:border-gray-700 w-full md:w-80"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-4 py-3 rounded-lg border dark:bg-gray-900 dark:border-gray-700"
          >
            <option>All</option>
            <option>Full Time</option>
            <option>Remote</option>
            <option>Hybrid</option>
          </select>

          <Button>Search</Button>
        </div>
      </div>

      {/* JOBS */}
      <Section>
        <h2 className="text-2xl font-bold mb-6">
          Available Jobs ({filteredJobs.length})
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </Section>

    </div>
  );
}