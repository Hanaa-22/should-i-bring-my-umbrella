interface UndertaleButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'yellow' | 'blue';
  disabled?: boolean;
  style?: React.CSSProperties; 
}

export default function UndertaleButton({ 
  children, 
  onClick, 
  variant = 'yellow',
  disabled = false,
  style 
}: UndertaleButtonProps) {
  const baseClasses = "undertale-border px-6 py-3 font-bold text-lg transition-all duration-100";
  const variantClasses = {
    yellow: "bg-yellow-400 hover:bg-green-500 hover:text-white active:bg-green-500 active:text-white",
    blue: "bg-blue-700 text-white hover:bg-yellow-400 hover:text-black active:bg-yellow-400 active:text-black",
  };
  const shadowClasses = "undertale-shadow hover:undertale-shadow-hover active:shadow-none active:translate-y-2";
  const disabledClasses = "opacity-50 cursor-not-allowed";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={`${baseClasses} ${variantClasses[variant]} ${shadowClasses} ${disabled ? disabledClasses : ''}`}
    >
      {children}
    </button>
  );
}