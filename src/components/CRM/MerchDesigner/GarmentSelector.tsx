import React from 'react';
import { GARMENT_COLORS, SIZES } from '../../../lib/mockupTemplates';

interface GarmentSelectorProps {
  garmentType: 'tshirt' | 'hoodie' | 'pullover';
  garmentColor: string;
  selectedSize: string;
  onTypeChange: (type: 'tshirt' | 'hoodie' | 'pullover') => void;
  onColorChange: (color: string) => void;
  onSizeChange: (size: string) => void;
}

const GARMENT_TYPES = [
  { id: 'tshirt' as const, label: 'T-Shirt', icon: '👕' },
  { id: 'hoodie' as const, label: 'Hoodie', icon: '🧥' },
  { id: 'pullover' as const, label: 'Pullover', icon: '🧶' },
];

export const GarmentSelector: React.FC<GarmentSelectorProps> = ({
  garmentType,
  garmentColor,
  selectedSize,
  onTypeChange,
  onColorChange,
  onSizeChange,
}) => {
  return (
    <div className="space-y-6">
      {/* Garment Type */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Garment
        </h3>
        <div className="space-y-1.5">
          {GARMENT_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => onTypeChange(type.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                garmentType === type.id
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-100'
              }`}
            >
              <span className="text-lg">{type.icon}</span>
              <span className="text-sm font-medium">{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Color
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {GARMENT_COLORS.map((color) => (
            <button
              key={color.id}
              onClick={() => onColorChange(color.hex)}
              title={color.label}
              className={`w-10 h-10 rounded-lg border-2 transition-all ${
                garmentColor === color.hex
                  ? 'border-black scale-110 shadow-md'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.hex }}
            >
              {garmentColor === color.hex && (
                <svg className="w-4 h-4 mx-auto" viewBox="0 0 20 20" fill={color.hex === '#FFFFFF' ? '#000' : '#fff'}>
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Size
        </h3>
        <div className="grid grid-cols-3 gap-1.5">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => onSizeChange(size)}
              className={`py-2 px-2 rounded-lg text-xs font-medium transition-all ${
                selectedSize === size
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-300'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
