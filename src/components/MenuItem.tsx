import React, { useState } from 'react';
import copyIcon from '../assets/copy-icon.svg';
import checkIcon from '../assets/check-icon.svg';

interface MenuItemProps {
  label: string;
  onClick?: () => void;
  onCopy?: () => void;
  disabled?: boolean;
  selected?: boolean;
  showCopyIcon?: boolean;
  showCheckIcon?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({
  label,
  onClick,
  onCopy,
  disabled = false,
  selected = false,
  showCopyIcon = false,
  showCheckIcon = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;

    if (onCopy) {
      onCopy();
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleClick = () => {
    if (disabled) return;
    onClick?.();
  };

  return (
    <div
      className={`
        relative flex items-center px-3 py-2 rounded-md cursor-pointer text-sm
        ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
        ${isHovered && !disabled ? 'bg-blue-600' : ''}
        ${selected ? 'bg-blue-600' : ''}
      `}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => !disabled && setIsHovered(false)}
      onClick={handleClick}
    >
      <div className="flex items-center gap-2 flex-grow">
        {showCopyIcon && (
          <img 
            src={copyIcon} 
            alt="Copy" 
            className="w-4 h-4 opacity-60"
            onClick={handleCopy}
          />
        )}
        <span className="text-white">{label}</span>
      </div>
      
      {showCheckIcon && (
        <div className="ml-auto">
          <img src={checkIcon} alt="Selected" className="w-4 h-4" />
        </div>
      )}
      
      {isCopied && (
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-white bg-gray-800 px-2 py-1 rounded">
          Copied!
        </div>
      )}
    </div>
  );
};

export default MenuItem; 