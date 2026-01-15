function Button({ children, size = "md", className = "", ...props }) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`${sizeClasses[size]} bg-primary text-primary-foreground rounded-full font-medium transition-colors   hover:bg-primary/90 shadow-lg shadow-primary/50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
