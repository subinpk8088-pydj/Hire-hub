export default function Card({
  children,
  className = "",
  hover = false,
  padding = true,
}) {
  return (
    <div
      className={`
        bg-white
        dark:bg-gray-800
        border
        border-gray-200
        dark:border-gray-700
        rounded-2xl
        shadow-sm
        transition-all
        duration-300
        ${hover ? "hover:shadow-lg hover:-translate-y-1" : ""}
        ${padding ? "p-6" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}