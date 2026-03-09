import React, { useRef, useState } from 'react';
import {
  Upload,
  Type,
  Trash2,
  ChevronUp,
  ChevronDown,
  Palette,
} from 'lucide-react';

interface DesignToolbarProps {
  hasSelection: boolean;
  selectedOpacity: number;
  onUploadImage: (file: File) => void;
  onAddText: (text: string, font: string) => void;
  onDeleteSelected: () => void;
  onBringForward: () => void;
  onSendBackward: () => void;
  onOpacityChange: (opacity: number) => void;
}

const FONTS = [
  'Arial',
  'Helvetica',
  'Georgia',
  'Times New Roman',
  'Courier New',
  'Impact',
  'Comic Sans MS',
];

export const DesignToolbar: React.FC<DesignToolbarProps> = ({
  hasSelection,
  selectedOpacity,
  onUploadImage,
  onAddText,
  onDeleteSelected,
  onBringForward,
  onSendBackward,
  onOpacityChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showTextInput, setShowTextInput] = useState(false);
  const [textValue, setTextValue] = useState('');
  const [selectedFont, setSelectedFont] = useState('Arial');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadImage(file);
      e.target.value = '';
    }
  };

  const handleAddText = () => {
    if (textValue.trim()) {
      onAddText(textValue.trim(), selectedFont);
      setTextValue('');
      setShowTextInput(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Add Design
        </h3>
        <div className="space-y-2">
          {/* Upload Image */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center space-x-3 px-3 py-2.5 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <Upload className="w-4 h-4" />
            <span className="text-sm font-medium">Upload Image</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Add Text */}
          <button
            onClick={() => setShowTextInput(!showTextInput)}
            className="w-full flex items-center space-x-3 px-3 py-2.5 bg-white text-gray-700 rounded-lg border border-gray-100 hover:border-gray-300 transition-colors"
          >
            <Type className="w-4 h-4" />
            <span className="text-sm font-medium">Add Text</span>
          </button>

          {showTextInput && (
            <div className="bg-white rounded-lg border border-gray-100 p-3 space-y-2">
              <input
                type="text"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                placeholder="Enter text..."
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
                onKeyDown={(e) => e.key === 'Enter' && handleAddText()}
                autoFocus
              />
              <select
                value={selectedFont}
                onChange={(e) => setSelectedFont(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              >
                {FONTS.map((font) => (
                  <option key={font} value={font} style={{ fontFamily: font }}>
                    {font}
                  </option>
                ))}
              </select>
              <button
                onClick={handleAddText}
                disabled={!textValue.trim()}
                className="w-full py-2 bg-black text-white rounded-lg text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Add
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Selected object tools */}
      {hasSelection && (
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Selected
          </h3>
          <div className="space-y-2">
            {/* Opacity */}
            <div className="bg-white rounded-lg border border-gray-100 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500 flex items-center space-x-1">
                  <Palette className="w-3 h-3" />
                  <span>Opacity</span>
                </span>
                <span className="text-xs font-medium text-gray-700">
                  {Math.round(selectedOpacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={selectedOpacity}
                onChange={(e) => onOpacityChange(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-black"
              />
            </div>

            {/* Layer order */}
            <div className="flex space-x-2">
              <button
                onClick={onBringForward}
                className="flex-1 flex items-center justify-center space-x-1 py-2 bg-white text-gray-600 rounded-lg border border-gray-100 hover:border-gray-300 transition-colors"
                title="Bring Forward"
              >
                <ChevronUp className="w-4 h-4" />
                <span className="text-xs">Forward</span>
              </button>
              <button
                onClick={onSendBackward}
                className="flex-1 flex items-center justify-center space-x-1 py-2 bg-white text-gray-600 rounded-lg border border-gray-100 hover:border-gray-300 transition-colors"
                title="Send Backward"
              >
                <ChevronDown className="w-4 h-4" />
                <span className="text-xs">Back</span>
              </button>
            </div>

            {/* Delete */}
            <button
              onClick={onDeleteSelected}
              className="w-full flex items-center justify-center space-x-2 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-sm font-medium">Delete</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
