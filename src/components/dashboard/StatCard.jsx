export default function StatCard({ title, value, subtitle }) {
  return (
    <div className="border rounded-xl p-5 shadow-sm bg-white hover:shadow-md transition">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
      <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
    </div>
  );
}