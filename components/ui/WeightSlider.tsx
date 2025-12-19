import { ReactNode } from 'react';

interface WeightSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  icon?: ReactNode;
}

export default function WeightSlider({ 
  label, 
  value, 
  onChange, 
  min = -1, 
  max = 1,
  icon 
}: WeightSliderProps) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-lg font-bold flex items-center gap-2">
          {icon && <span className="flex items-center">{icon}</span>}
          {label}
        </span>
        <span className="bg-black text-white px-3 py-1 undertale-border text-sm">
          {value.toFixed(2)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step="0.1"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-6 appearance-none bg-gray-300 undertale-border rounded-none undertale-shadow hover:undertale-shadow-hover cursor-pointer slider-thumb"
      />
      <style jsx>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          height: 28px;
          width: 20px;
          background: #0000ff;
          border: 4px solid #000000;
          cursor: pointer;
          box-shadow: 4px 4px 0px 0px #000000;
        }
        .slider-thumb::-moz-range-thumb {
          height: 28px;
          width: 20px;
          background: #0000ff;
          border: 4px solid #000000;
          cursor: pointer;
          box-shadow: 4px 4px 0px 0px #000000;
        }
      `}</style>
    </div>
  );
}