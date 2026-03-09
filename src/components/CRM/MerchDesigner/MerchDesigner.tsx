import React, { useState, useRef, useCallback } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { DesignCanvas, DesignCanvasRef } from './DesignCanvas';
import { GarmentSelector } from './GarmentSelector';
import { DesignToolbar } from './DesignToolbar';
import { downloadMockup } from '../../../lib/mockupExport';
import { TEMPLATES } from '../../../lib/mockupTemplates';

export const MerchDesigner: React.FC = () => {
  const canvasRef = useRef<DesignCanvasRef>(null);

  const [garmentType, setGarmentType] = useState<'tshirt' | 'hoodie' | 'pullover'>('tshirt');
  const [garmentColor, setGarmentColor] = useState('#FFFFFF');
  const [selectedSize, setSelectedSize] = useState('M');
  const [hasSelection, setHasSelection] = useState(false);
  const [selectedOpacity, setSelectedOpacity] = useState(1);

  const handleSelectionChange = useCallback((selected: boolean) => {
    setHasSelection(selected);
    if (selected && canvasRef.current) {
      setSelectedOpacity(canvasRef.current.getSelectedOpacity());
    }
  }, []);

  const handleOpacityChange = useCallback((opacity: number) => {
    setSelectedOpacity(opacity);
    canvasRef.current?.setSelectedOpacity(opacity);
  }, []);

  const handleExport = useCallback(() => {
    const canvas = canvasRef.current?.getCanvas();
    if (!canvas) return;
    const template = TEMPLATES.find((t) => t.id === garmentType);
    const filename = `${template?.label || 'mockup'}-${selectedSize}`;
    downloadMockup(canvas, filename);
  }, [garmentType, selectedSize]);

  const handleReset = useCallback(() => {
    const canvas = canvasRef.current?.getCanvas();
    if (!canvas) return;
    // Remove only user designs
    const userDesigns = canvas.getObjects().filter((obj: any) => obj.data?.type === 'user-design');
    userDesigns.forEach((obj) => canvas.remove(obj));
    canvas.discardActiveObject();
    canvas.renderAll();
    setHasSelection(false);
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Merch Designer</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Design custom apparel mockups — upload your logo, position it, and export
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleReset}
            className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-600 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="text-sm">Reset</span>
          </button>
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Export JPG</span>
          </button>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex gap-6">
        {/* Left panel — Garment selector */}
        <div className="w-48 flex-shrink-0">
          <GarmentSelector
            garmentType={garmentType}
            garmentColor={garmentColor}
            selectedSize={selectedSize}
            onTypeChange={setGarmentType}
            onColorChange={setGarmentColor}
            onSizeChange={setSelectedSize}
          />
        </div>

        {/* Center — Canvas */}
        <div className="flex-1 flex justify-center">
          <DesignCanvas
            ref={canvasRef}
            garmentType={garmentType}
            garmentColor={garmentColor}
            onSelectionChange={handleSelectionChange}
          />
        </div>

        {/* Right panel — Tools */}
        <div className="w-52 flex-shrink-0">
          <DesignToolbar
            hasSelection={hasSelection}
            selectedOpacity={selectedOpacity}
            onUploadImage={(file) => canvasRef.current?.addImage(file)}
            onAddText={(text, font) => canvasRef.current?.addText(text, font)}
            onDeleteSelected={() => canvasRef.current?.deleteSelected()}
            onBringForward={() => canvasRef.current?.bringForward()}
            onSendBackward={() => canvasRef.current?.sendBackward()}
            onOpacityChange={handleOpacityChange}
          />
        </div>
      </div>

      {/* Info bar */}
      <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
        <span>
          {TEMPLATES.find((t) => t.id === garmentType)?.label} &middot; {garmentColor} &middot; Size {selectedSize}
        </span>
        <span>Drag &amp; resize your design within the dashed area. Export when ready.</span>
      </div>
    </div>
  );
};
