import React, { useState, useRef, useEffect } from 'react';
import MenuItem from './MenuItem';

export interface MenuItemType {
  id: string;
  label: string;
  onClick?: () => void;
  onCopy?: () => void;
  disabled?: boolean;
  selected?: boolean;
  showCopyIcon?: boolean;
  showCheckIcon?: boolean;
}

interface MenuProps {
  items: MenuItemType[];
  isOpen: boolean;
  onClose: () => void;
  position?: { top?: number; left?: number; right?: number; bottom?: number };
  maxHeight?: number;
  width?: number;
}

const Menu: React.FC<MenuProps> = ({
  items,
  isOpen,
  onClose,
  position = {},
  maxHeight = 300,
  width = 200,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const positionStyle = {
    top: position.top !== undefined ? `${position.top}px` : 'auto',
    left: position.left !== undefined ? `${position.left}px` : 'auto',
    right: position.right !== undefined ? `${position.right}px` : 'auto',
    bottom: position.bottom !== undefined ? `${position.bottom}px` : 'auto',
    maxHeight: `${maxHeight}px`,
    width: `${width}px`,
  };

  return (
    <div 
      ref={menuRef}
      className="absolute z-50 bg-gray-800 rounded-md shadow-lg overflow-hidden"
      style={positionStyle}
    >
      <div className="overflow-y-auto py-1">
        {items.map((item) => (
          <MenuItem
            key={item.id}
            label={item.label}
            onClick={() => {
              item.onClick?.();
              if (!item.disabled) onClose();
            }}
            onCopy={item.onCopy}
            disabled={item.disabled}
            selected={item.selected}
            showCopyIcon={item.showCopyIcon}
            showCheckIcon={item.showCheckIcon}
          />
        ))}
      </div>
    </div>
  );
};

export default Menu; 