import React, { useState, useRef } from 'react';
import Menu, { MenuItemType } from './Menu';

interface MenuButtonProps {
  label: string;
  items: MenuItemType[];
  disabled?: boolean;
  icon?: React.ReactNode;
}

const MenuButton: React.FC<MenuButtonProps> = ({
  label,
  items,
  disabled = false,
  icon,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    if (disabled) return;
    setIsMenuOpen(!isMenuOpen);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const getMenuPosition = () => {
    if (!buttonRef.current) return {};
    
    const rect = buttonRef.current.getBoundingClientRect();
    
    return {
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    };
  };

  return (
    <div className="relative inline-block">
      <button
        ref={buttonRef}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-md text-white
          ${disabled ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-700 cursor-pointer'}
        `}
        onClick={handleClick}
        disabled={disabled}
      >
        {icon && <span className="w-5 h-5">{icon}</span>}
        {label}
        <svg 
          className="w-4 h-4 ml-1" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 9l-7 7-7-7" 
          />
        </svg>
      </button>

      <Menu
        items={items}
        isOpen={isMenuOpen}
        onClose={handleCloseMenu}
        position={getMenuPosition()}
        width={200}
      />
    </div>
  );
};

export default MenuButton; 