import React, { useState, useRef, useEffect } from 'react';

interface SliderProps {
  min?: number;
  max?: number;
  value?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  type?: 'default' | 'player';
  hasFocus?: boolean;
}

const Slider: React.FC<SliderProps> = ({
  min = 0,
  max = 100,
  value: propValue,
  onChange,
  disabled = false,
  type = 'default',
  hasFocus = false,
}) => {
  const [value, setValue] = useState(propValue ?? 50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  // Update internal value when prop value changes
  useEffect(() => {
    if (propValue !== undefined) {
      setValue(propValue);
    }
  }, [propValue]);

  const percentage = ((value - min) / (max - min)) * 100;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = e.clientX - rect.left;
    const newPercentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const newValue = Math.round(min + (newPercentage / 100) * (max - min));
    
    setValue(newValue);
    onChange?.(newValue);
  };

  const handleMouseDown = () => {
    if (disabled) return;
    isDragging.current = true;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current || disabled) return;
    
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = e.clientX - rect.left;
    const newPercentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const newValue = Math.round(min + (newPercentage / 100) * (max - min));
    
    setValue(newValue);
    onChange?.(newValue);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Determine knob style based on type and focus state
  const getKnobStyles = () => {
    if (type === 'player') {
      return hasFocus 
        ? 'w-4 h-4 bg-white border-2 border-blue-600 shadow-md rounded-sm' 
        : 'w-4 h-4 bg-white shadow-md rounded-sm';
    }
    
    return hasFocus 
      ? 'w-4 h-4 bg-white border-2 border-blue-600 shadow-md rounded-full' 
      : 'w-4 h-4 bg-white shadow-md rounded-full';
  };

  return (
    <div 
      className={`relative h-1 w-full rounded-sm ${disabled ? 'opacity-40' : ''}`}
      ref={sliderRef}
      onClick={handleClick}
    >
      {/* Background track */}
      <div className="absolute inset-0 bg-white bg-opacity-10 rounded-sm"></div>
      
      {/* Progress track */}
      {(!disabled || type !== 'player') && (
        <div 
          className="absolute inset-y-0 left-0 bg-blue-600 rounded-sm" 
          style={{ width: `${percentage}%` }}
        ></div>
      )}
      
      {/* Knob */}
      {(!disabled || type !== 'player') && (
        <div
          className={`absolute top-1/2 -translate-y-1/2 ${getKnobStyles()}`}
          style={{ left: `calc(${percentage}% - 8px)` }}
          onMouseDown={handleMouseDown}
        ></div>
      )}
    </div>
  );
};

export default Slider; 