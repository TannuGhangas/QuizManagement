import React from 'react';

const Button = ({
  children,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center 
        bg-gradient-to-r from-blue-500 to-indigo-600 
        hover:from-blue-600 hover:to-indigo-700 
        text-white font-semibold text-sm sm:text-base 
        px-5 py-2.5 rounded-xl shadow-md 
        hover:shadow-lg transition-all duration-300 ease-in-out 
        focus:outline-none focus:ring-2 focus:ring-blue-300 
        disabled:opacity-50 disabled:cursor-not-allowed 
        ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
