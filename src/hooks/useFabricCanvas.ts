import { useRef, useEffect, useState, useCallback } from 'react';
import { Canvas } from 'fabric';

interface UseFabricCanvasOptions {
  width: number;
  height: number;
  backgroundColor?: string;
}

export function useFabricCanvas(options: UseFabricCanvasOptions) {
  const canvasElRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<Canvas | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!canvasElRef.current || canvasRef.current) return;

    const fabricCanvas = new Canvas(canvasElRef.current, {
      backgroundColor: options.backgroundColor ?? '#f5f5f5',
      preserveObjectStacking: true,
      selection: true,
    });
    fabricCanvas.setDimensions({
      width: options.width,
      height: options.height,
    });

    canvasRef.current = fabricCanvas;
    setIsReady(true);

    return () => {
      fabricCanvas.dispose();
      canvasRef.current = null;
      setIsReady(false);
    };
  }, []);

  const getCanvas = useCallback(() => canvasRef.current, []);

  return { canvasElRef, getCanvas, isReady };
}
