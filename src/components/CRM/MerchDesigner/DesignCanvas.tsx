import React, { useEffect, useRef, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Canvas, FabricImage, FabricText, Rect } from 'fabric';
import { useFabricCanvas } from '../../../hooks/useFabricCanvas';
import {
  TEMPLATES,
  generateGarmentSVG,
  generateShadowSVG,
  type GarmentTemplate,
} from '../../../lib/mockupTemplates';

interface DesignCanvasProps {
  garmentType: 'tshirt' | 'hoodie' | 'pullover';
  garmentColor: string;
  onSelectionChange?: (hasSelection: boolean) => void;
}

export interface DesignCanvasRef {
  getCanvas: () => Canvas | null;
  addImage: (file: File) => void;
  addText: (text: string, fontFamily: string) => void;
  deleteSelected: () => void;
  bringForward: () => void;
  sendBackward: () => void;
  setSelectedOpacity: (opacity: number) => void;
  getSelectedOpacity: () => number;
}

const CANVAS_W = 600;
const CANVAS_H = 700;

export const DesignCanvas = forwardRef<DesignCanvasRef, DesignCanvasProps>(
  ({ garmentType, garmentColor, onSelectionChange }, ref) => {
    const { canvasElRef, getCanvas, isReady } = useFabricCanvas({
      width: CANVAS_W,
      height: CANVAS_H,
      backgroundColor: '#f0f0f0',
    });

    const layersRef = useRef<{
      garment: FabricImage | null;
      shadow: FabricImage | null;
      guide: Rect | null;
    }>({ garment: null, shadow: null, guide: null });

    const currentTemplateRef = useRef<GarmentTemplate | null>(null);

    // Convert SVG string to data URL
    const svgToDataUrl = (svg: string) =>
      `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

    // Load image from URL as FabricImage
    const loadFabricImage = useCallback(async (url: string): Promise<FabricImage> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const fabricImg = new FabricImage(img);
          resolve(fabricImg);
        };
        img.onerror = reject;
        img.src = url;
      });
    }, []);

    // Build layers for current garment
    const buildLayers = useCallback(async () => {
      const canvas = getCanvas();
      if (!canvas) return;

      const template = TEMPLATES.find((t) => t.id === garmentType);
      if (!template) return;
      currentTemplateRef.current = template;

      // Preserve user design objects
      const userDesigns = canvas.getObjects().filter((obj: any) => obj.data?.type === 'user-design');
      const designStates = userDesigns.map((obj: any) => ({
        json: obj.toJSON(['data', 'clipPath']),
        obj,
      }));

      canvas.clear();
      canvas.backgroundColor = '#f0f0f0';

      // Layer 1: Garment base
      const garmentSvg = generateGarmentSVG(garmentType, garmentColor);
      const garmentImg = await loadFabricImage(svgToDataUrl(garmentSvg));
      garmentImg.set({
        selectable: false,
        evented: false,
        hoverCursor: 'default',
      });
      garmentImg.scaleToWidth(CANVAS_W);
      canvas.add(garmentImg);
      layersRef.current.garment = garmentImg;

      // Print area guide (dashed border)
      const pa = template.printArea;
      const guide = new Rect({
        left: pa.x * CANVAS_W,
        top: pa.y * CANVAS_H,
        width: pa.width * CANVAS_W,
        height: pa.height * CANVAS_H,
        fill: 'transparent',
        stroke: '#999',
        strokeDashArray: [6, 4],
        strokeWidth: 1,
        selectable: false,
        evented: false,
        excludeFromExport: true,
      } as any);
      canvas.add(guide);
      layersRef.current.guide = guide;

      // Re-add user designs with updated clipPath
      for (const { obj } of designStates) {
        const clipPath = template.createClipPath(CANVAS_W, CANVAS_H);
        obj.set({
          clipPath,
          left: pa.x * CANVAS_W + (pa.width * CANVAS_W) / 2,
          top: pa.y * CANVAS_H + (pa.height * CANVAS_H) / 2,
          originX: 'center',
          originY: 'center',
        });
        canvas.add(obj);
      }

      // Layer top: Shadow overlay
      const shadowSvg = generateShadowSVG(garmentType);
      const shadowImg = await loadFabricImage(svgToDataUrl(shadowSvg));
      shadowImg.set({
        selectable: false,
        evented: false,
        opacity: 0.35,
        globalCompositeOperation: 'multiply',
      } as any);
      shadowImg.scaleToWidth(CANVAS_W);
      canvas.add(shadowImg);
      layersRef.current.shadow = shadowImg;

      canvas.renderAll();
    }, [garmentType, garmentColor, getCanvas, loadFabricImage]);

    // Build layers when garment type or color changes
    useEffect(() => {
      if (isReady) {
        buildLayers();
      }
    }, [isReady, garmentType, garmentColor, buildLayers]);

    // Selection events
    useEffect(() => {
      const canvas = getCanvas();
      if (!canvas || !onSelectionChange) return;

      const handleSelection = () => onSelectionChange(!!canvas.getActiveObject());
      const handleDeselection = () => onSelectionChange(false);

      canvas.on('selection:created', handleSelection);
      canvas.on('selection:updated', handleSelection);
      canvas.on('selection:cleared', handleDeselection);

      return () => {
        canvas.off('selection:created', handleSelection);
        canvas.off('selection:updated', handleSelection);
        canvas.off('selection:cleared', handleDeselection);
      };
    }, [isReady, getCanvas, onSelectionChange]);

    // Insert a design object before the shadow layer
    const insertDesign = useCallback(
      (obj: any) => {
        const canvas = getCanvas();
        if (!canvas) return;

        const template = currentTemplateRef.current;
        if (!template) return;

        const pa = template.printArea;
        const clipPath = template.createClipPath(CANVAS_W, CANVAS_H);

        obj.set({
          left: pa.x * CANVAS_W + (pa.width * CANVAS_W) / 2,
          top: pa.y * CANVAS_H + (pa.height * CANVAS_H) / 2,
          originX: 'center',
          originY: 'center',
          clipPath,
          data: { type: 'user-design' },
        });

        // Insert before shadow overlay (last object)
        const objects = canvas.getObjects();
        const shadowIndex = objects.indexOf(layersRef.current.shadow!);
        if (shadowIndex > -1) {
          canvas.insertAt(shadowIndex, obj);
        } else {
          canvas.add(obj);
        }

        canvas.setActiveObject(obj);
        canvas.renderAll();
      },
      [getCanvas]
    );

    // Expose methods via ref
    useImperativeHandle(
      ref,
      () => ({
        getCanvas,

        addImage: (file: File) => {
          const reader = new FileReader();
          reader.onload = async (e) => {
            const url = e.target?.result as string;
            const img = await loadFabricImage(url);
            const template = currentTemplateRef.current;
            if (!template) return;
            // Scale to fit ~60% of printable area
            const maxW = template.printArea.width * CANVAS_W * 0.6;
            const maxH = template.printArea.height * CANVAS_H * 0.6;
            const scale = Math.min(maxW / img.width!, maxH / img.height!);
            img.set({ scaleX: scale, scaleY: scale });
            insertDesign(img);
          };
          reader.readAsDataURL(file);
        },

        addText: (text: string, fontFamily: string) => {
          const fabricText = new FabricText(text, {
            fontSize: 32,
            fontFamily,
            fill: '#000000',
            textAlign: 'center',
          });
          insertDesign(fabricText);
        },

        deleteSelected: () => {
          const canvas = getCanvas();
          if (!canvas) return;
          const active = canvas.getActiveObject();
          if (active && (active as any).data?.type === 'user-design') {
            canvas.remove(active);
            canvas.discardActiveObject();
            canvas.renderAll();
          }
        },

        bringForward: () => {
          const canvas = getCanvas();
          if (!canvas) return;
          const active = canvas.getActiveObject();
          if (active && (active as any).data?.type === 'user-design') {
            // Don't move past shadow layer
            const objects = canvas.getObjects();
            const activeIdx = objects.indexOf(active);
            const shadowIdx = objects.indexOf(layersRef.current.shadow!);
            if (activeIdx < shadowIdx - 1) {
              canvas.bringObjectForward(active);
              canvas.renderAll();
            }
          }
        },

        sendBackward: () => {
          const canvas = getCanvas();
          if (!canvas) return;
          const active = canvas.getActiveObject();
          if (active && (active as any).data?.type === 'user-design') {
            // Don't move behind guide layer
            const objects = canvas.getObjects();
            const activeIdx = objects.indexOf(active);
            const guideIdx = objects.indexOf(layersRef.current.guide!);
            if (activeIdx > guideIdx + 1) {
              canvas.sendObjectBackwards(active);
              canvas.renderAll();
            }
          }
        },

        setSelectedOpacity: (opacity: number) => {
          const canvas = getCanvas();
          if (!canvas) return;
          const active = canvas.getActiveObject();
          if (active && (active as any).data?.type === 'user-design') {
            active.set('opacity', opacity);
            canvas.renderAll();
          }
        },

        getSelectedOpacity: () => {
          const canvas = getCanvas();
          if (!canvas) return 1;
          const active = canvas.getActiveObject();
          return active ? (active.opacity ?? 1) : 1;
        },
      }),
      [getCanvas, loadFabricImage, insertDesign]
    );

    return (
      <div className="relative bg-gray-100 rounded-xl overflow-hidden shadow-inner flex items-center justify-center"
           style={{ width: CANVAS_W, height: CANVAS_H }}>
        <canvas ref={canvasElRef} />
      </div>
    );
  }
);

DesignCanvas.displayName = 'DesignCanvas';
