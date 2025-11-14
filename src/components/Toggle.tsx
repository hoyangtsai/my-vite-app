import React, { useState, useEffect } from 'react';

interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  hasFocus?: boolean;
  id?: string;
  name?: string;
  ariaLabel?: string;
}

const Toggle: React.FC<ToggleProps> = ({
  checked: propChecked,
  onChange,
  disabled = false,
  hasFocus = false,
  id,
  name,
  ariaLabel = 'Toggle switch',
}) => {
  const [checked, setChecked] = useState(propChecked ?? false);
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);

  // Update internal state when prop changes
  useEffect(() => {
    if (propChecked !== undefined) {
      setChecked(propChecked);
    }
  }, [propChecked]);

  const handleChange = () => {
    if (disabled) return;
    
    const newChecked = !checked;
    setChecked(newChecked);
    onChange?.(newChecked);
  };

  // Determine background color based on state
  const getBackgroundColor = () => {
    if (disabled) {
      return checked ? 'bg-blue-600 opacity-40' : 'bg-white bg-opacity-10 opacity-40';
    }

    if (checked) {
      if (active) return 'bg-blue-800'; // Active state (darker blue)
      if (hover) return 'bg-blue-500'; // Hover state (lighter blue)
      return 'bg-blue-600'; // Default on state
    } else {
      if (active) return 'bg-white bg-opacity-15'; // Active state
      if (hover) return 'bg-white bg-opacity-5'; // Hover state
      return 'bg-white bg-opacity-10'; // Default off state
    }
  };

  // Determine focus ring style
  const getFocusRingStyle = () => {
    if (hasFocus) {
      return 'ring-2 ring-blue-600 ring-offset-1 ring-offset-gray-900';
    }
    return '';
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      id={id}
      disabled={disabled}
      className={`
        relative inline-flex flex-shrink-0 h-6 w-11 border-transparent 
        rounded-full cursor-pointer transition-colors ease-in-out duration-200 
        focus:outline-none ${getBackgroundColor()} ${getFocusRingStyle()}
      `}
      onMouseEnter={() => !disabled && setHover(true)}
      onMouseLeave={() => !disabled && setHover(false)}
      onMouseDown={() => !disabled && setActive(true)}
      onMouseUp={() => !disabled && setActive(false)}
      onClick={handleChange}
    >
      <span className="sr-only">{checked ? 'On' : 'Off'}</span>
      <span
        className={`
          pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow 
          transform ring-0 transition ease-in-out duration-200
          ${checked ? 'translate-x-5' : 'translate-x-0.5'}
        `}
      />
    </button>
  );
};

export default Toggle; 