export default function Button({ children, className = "", onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition ${className}`}
      style={{ backgroundColor: "var(--primary)", color: "white" }}
    >
      {children}
    </button>
  );
}