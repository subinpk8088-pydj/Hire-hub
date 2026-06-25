export default function Button({
  children,
  className = "",
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
}) {
  const variants = {
    primary: `
      bg-[var(--primary)]
      text-white
      hover:opacity-90
    `,
    outline: `
      bg-transparent
      border
      border-gray-300
      dark:border-gray-600
      text-gray-800
      dark:text-gray-100
      hover:bg-gray-100
      dark:hover:bg-gray-700
    `,
    danger: `
      bg-red-500
      text-white
      hover:bg-red-600
    `,
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        px-5
        py-2.5
        rounded-xl
        font-medium
        transition-all
        duration-300
        cursor-pointer
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}