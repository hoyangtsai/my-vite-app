import React from 'react';

interface ButtonProps {
  primary?: boolean;
  secondary?: boolean;
  size?: 'small' | 'medium' | 'large';
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Button: React.FC<ButtonProps> = ({
  primary = false,
  secondary = false,
  size = 'medium',
  label,
  onClick,
  disabled = false,
  icon,
  iconPosition = 'left',
}) => {
  // Base styles for all buttons
  const baseStyles = "font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 inline-flex items-center justify-center";
  
  // Size variations
  const sizeStyles = {
    small: "px-3 py-2 text-sm",
    medium: "px-4 py-2.5 text-base",
    large: "px-5 py-3 text-lg",
  };
  
  // Color variations based on button type
  let colorStyles = "";
  if (primary) {
    colorStyles = disabled 
      ? "bg-blue-300 text-white cursor-not-allowed" 
      : "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500";
  } else if (secondary) {
    colorStyles = disabled
      ? "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed"
      : "bg-white hover:bg-gray-50 text-blue-600 border border-blue-600 focus:ring-blue-500";
  } else {
    colorStyles = disabled
      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
      : "bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-gray-400";
  }
  
  // Space between icon and text
  const iconSpacing = "gap-2";
  
  return (
    <button
      type="button"
      className={`${baseStyles} ${sizeStyles[size]} ${colorStyles} ${iconSpacing}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && iconPosition === 'left' && icon}
      {label}
      {icon && iconPosition === 'right' && icon}
    </button>
  );
};

export default Button; 