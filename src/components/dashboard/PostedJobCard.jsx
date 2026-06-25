export default function PostedJobCard({ job }) {
  return (
    <div className="border rounded-xl p-4 flex items-center justify-between bg-white shadow-sm">

      <div>
        <h3 className="font-semibold">{job.title}</h3>
        <p className="text-sm text-gray-500">{job.company}</p>
      </div>

      <div className="text-right">
        <p className="text-sm font-medium">{job.type}</p>
        <p className="text-xs text-gray-400">{job.location}</p>
      </div>

    </div>
  );
}