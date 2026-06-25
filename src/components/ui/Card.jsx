export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm ${className}`}>
      {children}
    </div>
  );
}