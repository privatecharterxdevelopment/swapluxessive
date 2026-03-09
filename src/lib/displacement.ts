// Displacement map pipeline for realistic garment mockup rendering
// Generates wrinkle/fold warping from garment luminance data

export function generateDisplacementMap(mockupImg: HTMLImageElement): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = mockupImg.naturalWidth;
  canvas.height = mockupImg.naturalHeight;
  const ctx = canvas.getContext('2d')!;

  ctx.drawImage(mockupImg, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  // Find luminance range
  let minLum = 255, maxLum = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 10) continue;
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    minLum = Math.min(minLum, lum);
    maxLum = Math.max(maxLum, lum);
  }

  // Normalize to 0–255
  const range = maxLum - minLum || 1;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 10) {
      data[i] = data[i + 1] = data[i + 2] = 128;
      continue;
    }
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const normalized = Math.round(((lum - minLum) / range) * 255);
    data[i] = data[i + 1] = data[i + 2] = normalized;
  }

  // Blur for organic warping
  ctx.putImageData(imageData, 0, 0);
  ctx.filter = 'blur(20px)';
  ctx.drawImage(canvas, 0, 0);

  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

interface DisplacementOptions {
  strength: number;
  blendFactor: number;
}

export function displaceDesign(
  designCanvas: HTMLCanvasElement,
  displacementMap: ImageData,
  designBounds: { x: number; y: number; w: number; h: number },
  mockupSize: { w: number; h: number },
  opts: DisplacementOptions = { strength: 35, blendFactor: 0.5 }
): HTMLCanvasElement {
  const w = designCanvas.width;
  const h = designCanvas.height;
  const ctx = designCanvas.getContext('2d')!;
  const designData = ctx.getImageData(0, 0, w, h);
  const output = ctx.createImageData(w, h);

  const shadeMap = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;

      // Map to mockup coordinates
      const mockupX = Math.floor(designBounds.x + (x / w) * designBounds.w);
      const mockupY = Math.floor(designBounds.y + (y / h) * designBounds.h);

      // Clamp to displacement map bounds
      const clampedX = Math.max(0, Math.min(mockupX, displacementMap.width - 1));
      const clampedY = Math.max(0, Math.min(mockupY, displacementMap.height - 1));
      const dIdx = (clampedY * displacementMap.width + clampedX) * 4;
      const disp = displacementMap.data[dIdx] / 255;

      const offsetX = (disp - 0.5) * opts.strength;
      const offsetY = (disp - 0.5) * opts.strength;

      const srcX = Math.round(x + offsetX);
      const srcY = Math.round(y + offsetY);

      if (srcX < 0 || srcY < 0 || srcX >= w || srcY >= h) {
        output.data[idx + 3] = 0;
        continue;
      }

      const srcIdx = (srcY * w + srcX) * 4;
      output.data[idx] = designData.data[srcIdx];
      output.data[idx + 1] = designData.data[srcIdx + 1];
      output.data[idx + 2] = designData.data[srcIdx + 2];
      output.data[idx + 3] = designData.data[srcIdx + 3];

      shadeMap[y * w + x] = disp;
    }
  }

  // Apply shading
  for (let i = 0; i < shadeMap.length; i++) {
    const shade = 1 - (1 - shadeMap[i]) * opts.blendFactor;
    const idx = i * 4;
    output.data[idx] = Math.round(output.data[idx] * shade);
    output.data[idx + 1] = Math.round(output.data[idx + 1] * shade);
    output.data[idx + 2] = Math.round(output.data[idx + 2] * shade);
  }

  const resultCanvas = document.createElement('canvas');
  resultCanvas.width = w;
  resultCanvas.height = h;
  resultCanvas.getContext('2d')!.putImageData(output, 0, 0);
  return resultCanvas;
}
