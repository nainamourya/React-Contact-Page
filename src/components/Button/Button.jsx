const Button = ({ icon, text, className = "" }) => {
  return (
    <button
      className={`flex justify-center items-center gap-2 rounded-lg w-64 h-12 font-medium transition-all duration-200 ${className}`}
    >
      {icon}
      {text}
    </button>
  );
};

export default Button;
