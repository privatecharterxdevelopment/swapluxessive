import { Rect } from 'fabric';

export interface GarmentTemplate {
  id: 'tshirt' | 'hoodie' | 'pullover';
  label: string;
  // Printable area as relative coords (0–1)
  printArea: { x: number; y: number; width: number; height: number };
  canvasSize: { width: number; height: number };
  createClipPath: (cw: number, ch: number) => Rect;
}

export const GARMENT_COLORS = [
  { id: 'white', label: 'White', hex: '#FFFFFF' },
  { id: 'black', label: 'Black', hex: '#1a1a1a' },
  { id: 'navy', label: 'Navy', hex: '#1e3a5f' },
  { id: 'gray', label: 'Gray', hex: '#6b7280' },
  { id: 'red', label: 'Red', hex: '#dc2626' },
  { id: 'forest', label: 'Forest', hex: '#166534' },
  { id: 'sand', label: 'Sand', hex: '#d4a574' },
  { id: 'royal', label: 'Royal Blue', hex: '#2563eb' },
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;

const CANVAS_W = 600;
const CANVAS_H = 700;

export const TEMPLATES: GarmentTemplate[] = [
  {
    id: 'tshirt',
    label: 'T-Shirt',
    canvasSize: { width: CANVAS_W, height: CANVAS_H },
    printArea: { x: 0.28, y: 0.20, width: 0.44, height: 0.45 },
    createClipPath: (cw, ch) => new Rect({
      left: -(0.44 * cw) / 2,
      top: -(0.45 * ch) / 2,
      width: 0.44 * cw,
      height: 0.45 * ch,
      rx: 6,
      ry: 6,
    }),
  },
  {
    id: 'hoodie',
    label: 'Hoodie',
    canvasSize: { width: CANVAS_W, height: CANVAS_H },
    printArea: { x: 0.25, y: 0.28, width: 0.50, height: 0.38 },
    createClipPath: (cw, ch) => new Rect({
      left: -(0.50 * cw) / 2,
      top: -(0.38 * ch) / 2,
      width: 0.50 * cw,
      height: 0.38 * ch,
      rx: 10,
      ry: 10,
    }),
  },
  {
    id: 'pullover',
    label: 'Pullover',
    canvasSize: { width: CANVAS_W, height: CANVAS_H },
    printArea: { x: 0.24, y: 0.25, width: 0.52, height: 0.40 },
    createClipPath: (cw, ch) => new Rect({
      left: -(0.52 * cw) / 2,
      top: -(0.40 * ch) / 2,
      width: 0.52 * cw,
      height: 0.40 * ch,
      rx: 8,
      ry: 8,
    }),
  },
];

// SVG garment silhouettes — color-tintable via fill replacement
export function generateGarmentSVG(
  type: 'tshirt' | 'hoodie' | 'pullover',
  color: string
): string {
  const svgs: Record<string, string> = {
    tshirt: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
      <defs>
        <linearGradient id="fold1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(0,0,0,0.03)"/>
          <stop offset="50%" stop-color="rgba(255,255,255,0.05)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.06)"/>
        </linearGradient>
      </defs>
      <!-- Body -->
      <path d="M170 130 L170 620 Q170 650 200 650 L400 650 Q430 650 430 620 L430 130" fill="${color}" stroke="none"/>
      <!-- Sleeves -->
      <path d="M170 130 L60 200 L60 320 Q60 340 80 340 L170 310 Z" fill="${color}" stroke="none"/>
      <path d="M430 130 L540 200 L540 320 Q540 340 520 340 L430 310 Z" fill="${color}" stroke="none"/>
      <!-- Collar -->
      <path d="M230 110 Q300 145 370 110 Q350 80 300 70 Q250 80 230 110 Z" fill="${color}" stroke="none"/>
      <path d="M240 112 Q300 140 360 112" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="2"/>
      <!-- Fold lines -->
      <rect x="170" y="130" width="260" height="520" fill="url(#fold1)" rx="0"/>
      <!-- Subtle seam lines -->
      <line x1="300" y1="130" x2="300" y2="650" stroke="rgba(0,0,0,0.04)" stroke-width="1" stroke-dasharray="8,12"/>
      <line x1="170" y1="310" x2="170" y2="130" stroke="rgba(0,0,0,0.06)" stroke-width="1.5"/>
      <line x1="430" y1="310" x2="430" y2="130" stroke="rgba(0,0,0,0.06)" stroke-width="1.5"/>
    </svg>`,

    hoodie: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
      <defs>
        <linearGradient id="fold2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(0,0,0,0.04)"/>
          <stop offset="40%" stop-color="rgba(255,255,255,0.03)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.07)"/>
        </linearGradient>
      </defs>
      <!-- Body -->
      <path d="M155 160 L155 620 Q155 650 185 650 L415 650 Q445 650 445 620 L445 160" fill="${color}" stroke="none"/>
      <!-- Sleeves -->
      <path d="M155 160 L40 230 L40 370 Q40 390 60 390 L155 350 Z" fill="${color}" stroke="none"/>
      <path d="M445 160 L560 230 L560 370 Q560 390 540 390 L445 350 Z" fill="${color}" stroke="none"/>
      <!-- Hood -->
      <path d="M210 160 Q210 70 300 50 Q390 70 390 160" fill="${color}" stroke="none"/>
      <path d="M210 160 Q210 80 300 60 Q390 80 390 160" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="2"/>
      <!-- Hood inner -->
      <path d="M240 160 Q240 100 300 85 Q360 100 360 160" fill="rgba(0,0,0,0.08)" stroke="none"/>
      <!-- Kangaroo pocket -->
      <path d="M210 440 Q210 430 220 430 L380 430 Q390 430 390 440 L390 520 Q390 530 380 530 L220 530 Q210 530 210 520 Z" fill="rgba(0,0,0,0.05)" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>
      <!-- Center zip line -->
      <line x1="300" y1="160" x2="300" y2="650" stroke="rgba(0,0,0,0.06)" stroke-width="2"/>
      <!-- Drawstrings -->
      <line x1="280" y1="160" x2="275" y2="230" stroke="rgba(0,0,0,0.1)" stroke-width="1.5"/>
      <line x1="320" y1="160" x2="325" y2="230" stroke="rgba(0,0,0,0.1)" stroke-width="1.5"/>
      <!-- Folds -->
      <rect x="155" y="160" width="290" height="490" fill="url(#fold2)" rx="0"/>
    </svg>`,

    pullover: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
      <defs>
        <linearGradient id="fold3" x1="0.3" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stop-color="rgba(0,0,0,0.03)"/>
          <stop offset="50%" stop-color="rgba(255,255,255,0.04)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.05)"/>
        </linearGradient>
      </defs>
      <!-- Body -->
      <path d="M160 150 L160 620 Q160 650 190 650 L410 650 Q440 650 440 620 L440 150" fill="${color}" stroke="none"/>
      <!-- Sleeves -->
      <path d="M160 150 L50 220 L50 360 Q50 380 70 380 L160 340 Z" fill="${color}" stroke="none"/>
      <path d="M440 150 L550 220 L550 360 Q550 380 530 380 L440 340 Z" fill="${color}" stroke="none"/>
      <!-- Crew neck -->
      <ellipse cx="300" cy="130" rx="70" ry="30" fill="${color}" stroke="none"/>
      <ellipse cx="300" cy="130" rx="55" ry="22" fill="rgba(0,0,0,0.08)" stroke="none"/>
      <ellipse cx="300" cy="130" rx="70" ry="30" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="2"/>
      <!-- Ribbed bottom hem -->
      <rect x="160" y="630" width="280" height="20" rx="3" fill="rgba(0,0,0,0.04)" stroke="none"/>
      <!-- Ribbed cuffs -->
      <rect x="50" y="360" width="20" height="20" rx="3" fill="rgba(0,0,0,0.04)" stroke="none"/>
      <rect x="530" y="360" width="20" height="20" rx="3" fill="rgba(0,0,0,0.04)" stroke="none"/>
      <!-- Folds -->
      <rect x="160" y="150" width="280" height="500" fill="url(#fold3)" rx="0"/>
      <!-- Seam -->
      <line x1="300" y1="150" x2="300" y2="650" stroke="rgba(0,0,0,0.03)" stroke-width="1" stroke-dasharray="6,10"/>
    </svg>`,
  };

  return svgs[type] || svgs.tshirt;
}

// Shadow overlay SVG — wrinkle/fold pattern for multiply blending
export function generateShadowSVG(type: 'tshirt' | 'hoodie' | 'pullover'): string {
  const shadows: Record<string, string> = {
    tshirt: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
      <defs>
        <linearGradient id="s1" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stop-color="rgba(0,0,0,0.12)"/>
          <stop offset="30%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="70%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.1)"/>
        </linearGradient>
        <linearGradient id="s2" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stop-color="rgba(0,0,0,0.05)"/>
          <stop offset="20%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="80%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.08)"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="600" height="700" fill="url(#s1)"/>
      <rect x="0" y="0" width="600" height="700" fill="url(#s2)"/>
      <!-- Wrinkle lines -->
      <path d="M200 250 Q250 245 300 255 Q350 260 400 250" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="3"/>
      <path d="M190 380 Q250 375 310 385 Q370 390 410 378" fill="none" stroke="rgba(0,0,0,0.05)" stroke-width="2"/>
      <path d="M200 500 Q260 495 320 502 Q380 508 400 498" fill="none" stroke="rgba(0,0,0,0.04)" stroke-width="2"/>
    </svg>`,

    hoodie: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
      <defs>
        <linearGradient id="sh1" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stop-color="rgba(0,0,0,0.15)"/>
          <stop offset="25%" stop-color="rgba(0,0,0,0.02)"/>
          <stop offset="75%" stop-color="rgba(0,0,0,0.02)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.12)"/>
        </linearGradient>
        <radialGradient id="sh2" cx="0.5" cy="0.3" r="0.5">
          <stop offset="0%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.06)"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="600" height="700" fill="url(#sh1)"/>
      <rect x="0" y="0" width="600" height="700" fill="url(#sh2)"/>
      <path d="M180 300 Q260 290 340 300 Q420 310 440 295" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="3"/>
      <path d="M180 420 Q300 410 440 425" fill="none" stroke="rgba(0,0,0,0.05)" stroke-width="2"/>
    </svg>`,

    pullover: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
      <defs>
        <linearGradient id="sp1" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stop-color="rgba(0,0,0,0.1)"/>
          <stop offset="35%" stop-color="rgba(0,0,0,0.01)"/>
          <stop offset="65%" stop-color="rgba(0,0,0,0.01)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.1)"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="600" height="700" fill="url(#sp1)"/>
      <path d="M190 280 Q270 270 340 282 Q410 290 430 278" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="3"/>
      <path d="M185 400 Q290 390 430 405" fill="none" stroke="rgba(0,0,0,0.05)" stroke-width="2"/>
      <path d="M195 520 Q300 515 420 525" fill="none" stroke="rgba(0,0,0,0.04)" stroke-width="2"/>
    </svg>`,
  };

  return shadows[type] || shadows.tshirt;
}
