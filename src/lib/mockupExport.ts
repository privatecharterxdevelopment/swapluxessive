import type { Canvas } from 'fabric';

interface ExportOptions {
  format: 'jpeg' | 'png';
  quality: number;
  multiplier: number;
}

export function exportMockupAsJPG(
  canvas: Canvas,
  options: ExportOptions = { format: 'jpeg', quality: 0.92, multiplier: 2 }
): string {
  // Hide non-exportable objects (print area guide)
  const hiddenObjects: { obj: any; wasVisible: boolean }[] = [];
  canvas.getObjects().forEach((obj: any) => {
    if (obj.excludeFromExport) {
      hiddenObjects.push({ obj, wasVisible: obj.visible ?? true });
      obj.set('visible', false);
    }
  });

  // Deselect to remove selection handles
  canvas.discardActiveObject();
  canvas.renderAll();

  const dataUrl = canvas.toDataURL({
    format: options.format,
    quality: options.quality,
    multiplier: options.multiplier,
  });

  // Restore hidden objects
  hiddenObjects.forEach(({ obj, wasVisible }) => {
    obj.set('visible', wasVisible);
  });
  canvas.renderAll();

  return dataUrl;
}

export function downloadMockup(
  canvas: Canvas,
  filename: string = 'mockup',
  options?: ExportOptions
) {
  const dataUrl = exportMockupAsJPG(canvas, options);
  const link = document.createElement('a');
  link.download = `${filename}.jpg`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
