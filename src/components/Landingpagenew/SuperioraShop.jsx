import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, ArrowRight, Minus, Plus } from 'lucide-react';

// ===== CATALOGUE DATA =====
const PRODUCTS = [
  // Collection SS/2025
  {
    id: 1,
    name: 'Blusa Seta',
    subtitle: 'Pure Silk Blouse',
    price: 890,
    salePrice: null,
    category: 'collection',
    num: '01',
    season: 'SS / 2025',
    description:
      'Crafted from the finest Como silk, this blouse embodies the quiet confidence of Italian femininity. Hand-stitched seams, mother-of-pearl buttons, and a bias-cut hem that moves with the body.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    gradient: 'from-stone-100 via-amber-50 to-stone-100',
    textLight: false,
  },
  {
    id: 2,
    name: 'Blazer Sartoriale',
    subtitle: 'Tailored Double Blazer',
    price: 2200,
    salePrice: null,
    category: 'collection',
    num: '02',
    season: 'SS / 2025',
    description:
      'Double-breasted blazer constructed in Milan from 120s virgin wool. The silhouette is elongated, architectural — a second skin for the modern woman.',
    sizes: ['36', '38', '40', '42', '44'],
    gradient: 'from-gray-800 via-gray-900 to-black',
    textLight: true,
  },
  {
    id: 3,
    name: 'Cappotto Cashmere',
    subtitle: 'Mongolian Cashmere Overcoat',
    price: 3400,
    salePrice: null,
    category: 'collection',
    num: '03',
    season: 'SS / 2025',
    description:
      'Mongolian cashmere in its purest grade. Weightless warmth, enduring form. Single-button closure. Unlined for supreme lightness and ease of movement.',
    sizes: ['XS', 'S', 'M', 'L'],
    gradient: 'from-amber-50 via-stone-100 to-amber-50',
    textLight: false,
  },
  {
    id: 4,
    name: 'Pantaloni Pelle',
    subtitle: 'Nappa Leather Trousers',
    price: 1650,
    salePrice: null,
    category: 'collection',
    num: '04',
    season: 'SS / 2025',
    description:
      'Straight-cut trousers in buttery nappa leather. Concealed side-seam pockets. Refined brass hardware at the waistband. Fully lined in silk charmeuse.',
    sizes: ['36', '38', '40', '42'],
    gradient: 'from-slate-700 via-slate-800 to-slate-900',
    textLight: true,
  },
  {
    id: 5,
    name: 'Abito Sera',
    subtitle: 'Sculptural Evening Gown',
    price: 4800,
    salePrice: null,
    category: 'collection',
    num: '05',
    season: 'SS / 2025',
    description:
      'A sculptural evening gown in duchess satin. The boned bodice creates a precise silhouette; the sweeping skirt is cut on the bias for fluid movement. The architecture of Italian elegance.',
    sizes: ['XS', 'S', 'M', 'L'],
    gradient: 'from-neutral-900 via-black to-neutral-900',
    textLight: true,
  },
  {
    id: 6,
    name: 'Borsa Strutturata',
    subtitle: 'Full-Grain Leather Tote',
    price: 1200,
    salePrice: null,
    category: 'collection',
    num: '06',
    season: 'SS / 2025',
    description:
      'A rigid box tote in full-grain calfskin leather. Palladium-finished brass hardware, interior suede lining with a zipped compartment. Made in Florence.',
    sizes: ['One Size'],
    gradient: 'from-stone-200 via-stone-300 to-stone-200',
    textLight: false,
  },

  // Gallery
  {
    id: 7,
    name: 'Camicia Lino',
    subtitle: 'Washed Belgian Linen Shirt',
    price: 620,
    salePrice: null,
    category: 'gallery',
    num: '01',
    season: 'Gallery',
    description:
      'Pre-washed Belgian linen, enzyme-treated for extraordinary softness from first wear. An oversized silhouette with a dropped shoulder and concealed button placket.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    gradient: 'from-sky-50 via-slate-50 to-sky-50',
    textLight: false,
  },
  {
    id: 8,
    name: 'Gonna Plissé',
    subtitle: 'Permanently Pleated Midi',
    price: 780,
    salePrice: null,
    category: 'gallery',
    num: '02',
    season: 'Gallery',
    description:
      'Heat-set permanently pleated silk-crepe skirt. The pleating creates a meditative, architectural drape. High-waisted cut with a concealed side zip.',
    sizes: ['XS', 'S', 'M', 'L'],
    gradient: 'from-rose-50 via-pink-50 to-rose-50',
    textLight: false,
  },
  {
    id: 9,
    name: 'Oxford Fiorentini',
    subtitle: 'Florentine Hand-Welted Oxford',
    price: 560,
    salePrice: null,
    category: 'gallery',
    num: '03',
    season: 'Gallery',
    description:
      'Hand-welted Oxford shoes in smooth Florentine calfskin. Blake-stitched leather sole with natural rubber pad. Burnished cap toe, leather lining.',
    sizes: ['36', '37', '38', '39', '40', '41'],
    gradient: 'from-stone-700 via-stone-800 to-stone-900',
    textLight: true,
  },
  {
    id: 10,
    name: 'Cintura Cuoio',
    subtitle: 'Vegetable-Tanned Leather Belt',
    price: 320,
    salePrice: null,
    category: 'gallery',
    num: '04',
    season: 'Gallery',
    description:
      'Hand-stitched belt in vegetable-tanned cuoio leather from the Arno Valley, Tuscany. The leather darkens and moulds to the body with wear.',
    sizes: ['70', '75', '80', '85', '90'],
    gradient: 'from-amber-700 via-amber-800 to-amber-900',
    textLight: true,
  },

  // Sale
  {
    id: 11,
    name: 'Blazer Crema',
    subtitle: 'Ivory Virgin Wool Blazer',
    price: 1800,
    salePrice: 960,
    category: 'sale',
    num: '01',
    season: 'AW / 2024',
    description:
      'Previous season blazer in ivory virgin wool. Single-breasted, notch lapel, fully silk-lined. Final pieces — once gone, gone forever.',
    sizes: ['S', 'M'],
    gradient: 'from-amber-50 via-yellow-50 to-amber-50',
    textLight: false,
  },
  {
    id: 12,
    name: 'Trench Classico',
    subtitle: 'Cotton Gabardine Trench',
    price: 2600,
    salePrice: 1560,
    category: 'sale',
    num: '02',
    season: 'AW / 2024',
    description:
      'Double-breasted trench in waterproof cotton gabardine. Removable wool liner with hidden poppers. Storm flap, epaulettes, D-ring belt.',
    sizes: ['XS', 'M', 'L'],
    gradient: 'from-stone-200 via-stone-300 to-stone-200',
    textLight: false,
  },
  {
    id: 13,
    name: 'Stivali Pelle',
    subtitle: 'Calfskin Knee-High Boots',
    price: 980,
    salePrice: 588,
    category: 'sale',
    num: '03',
    season: 'AW / 2024',
    description:
      'Knee-high boots in smooth calfskin with a 55mm block heel. Full-length inside zip. Leather-lined for warmth and comfort. Last sizes available.',
    sizes: ['37', '38', '39', '40'],
    gradient: 'from-gray-900 via-black to-gray-900',
    textLight: true,
  },
];

const fmt = (n) => `€${n.toLocaleString('de-DE')}`;

// ===== MAIN COMPONENT =====
export default function SuperioraShop() {
  const [section, setSection] = useState('collection');
  const [menuOpen, setMenuOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [size, setSize] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Prevent body scroll when modal/cart is open
  useEffect(() => {
    if (detail || cartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [detail, cartOpen]);

  const products = PRODUCTS.filter((p) => p.category === section);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + (i.salePrice ?? i.price) * i.qty, 0);

  const addToCart = (product, selectedSize) => {
    if (!selectedSize) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.size === selectedSize);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.size === selectedSize ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, size: selectedSize, qty: 1 }];
    });
    setDetail(null);
    setCartOpen(true);
  };

  const removeFromCart = (id, s) =>
    setCart((prev) => prev.filter((i) => !(i.id === id && i.size === s)));

  const updateQty = (id, s, delta) =>
    setCart((prev) =>
      prev
        .map((i) => (i.id === id && i.size === s ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );

  const sectionMeta = {
    collection: { label: 'SS / 2025 — Nuova Collezione', title: 'Collezione' },
    gallery:    { label: 'Galleria / Lifestyle',         title: 'Galleria' },
    sale:       { label: 'Saldi — Stagione Precedente',  title: 'Saldi' },
  };

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}
      translate="no"
    >

      {/* ─────────────────────── NAVBAR ─────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-8 md:px-14 bg-white/85 backdrop-blur-xl border-b border-gray-100/70">

        {/* Logo */}
        <button
          onClick={() => { setSection('collection'); setDetail(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2.5 group"
        >
          {/* Icon mark */}
          <div className="w-5 h-5 rounded-sm bg-black flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[9px] font-semibold leading-none tracking-tighter">S</span>
          </div>
          <span className="text-[10px] font-medium text-gray-900 tracking-[0.32em] uppercase">
            SUPERIORA
          </span>
        </button>

        {/* Right controls */}
        <div className="flex items-center gap-2">

          {/* Cart button */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
          >
            <ShoppingBag size={14} strokeWidth={1.5} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-black text-white text-[9px] font-medium rounded-full flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </button>

          {/* + Menu */}
          <div
            className="relative"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
          >
            <button
              className="flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
              aria-label="Menu"
            >
              <span
                className={`text-[18px] leading-none font-extralight text-gray-700 inline-block transition-transform duration-300 ease-in-out ${menuOpen ? 'rotate-45' : 'rotate-0'}`}
              >
                +
              </span>
            </button>

            {/* Dropdown */}
            <div
              className={`absolute top-12 right-0 w-36 bg-white/96 backdrop-blur-2xl border border-gray-200/50 rounded-2xl shadow-xl overflow-hidden transition-all duration-200 ease-out origin-top-right ${
                menuOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              {[
                { label: 'Collection', val: 'collection' },
                { label: 'Gallery',    val: 'gallery' },
                { label: 'Sale',       val: 'sale' },
              ].map(({ label, val }, i) => (
                <button
                  key={val}
                  onClick={() => { setSection(val); setDetail(null); setMenuOpen(false); document.getElementById('shop-products')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className={`w-full text-left px-5 py-3.5 text-[10px] tracking-[0.2em] uppercase transition-colors duration-150 border-b border-gray-100/80 last:border-0 ${
                    section === val
                      ? 'text-gray-900 font-semibold bg-gray-50/80'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/40'
                  }`}
                  style={{ transitionDelay: menuOpen ? `${i * 25}ms` : '0ms' }}
                >
                  {label}
                  {val === 'sale' && (
                    <span className="ml-2 inline-block w-1 h-1 rounded-full bg-red-500 align-middle" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* ─────────────────────── HERO ─────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-16">
        {/* Background — subtle gradient field */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-stone-50/20 to-white" />

        {/* Vertical decorative lines */}
        <div className="absolute inset-y-0 left-8 md:left-14 w-px bg-gradient-to-b from-transparent via-gray-200/60 to-transparent" />
        <div className="absolute inset-y-0 right-8 md:right-14 w-px bg-gradient-to-b from-transparent via-gray-200/60 to-transparent" />

        {/* Animated content */}
        <div
          className="relative z-10 px-10 md:px-16 pb-24 transition-all duration-1000 ease-out"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(24px)' }}
        >
          {/* Season badge */}
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px w-8 bg-gray-300" />
            <span className="text-[9px] tracking-[0.4em] uppercase text-gray-400 font-medium">
              Primavera Estate 2025
            </span>
          </div>

          {/* Brand name */}
          <h1
            className="text-[clamp(3.5rem,11vw,9rem)] font-extralight text-gray-900 leading-none mb-6"
            style={{ letterSpacing: '-0.025em' }}
          >
            Superiora
          </h1>

          {/* Tagline */}
          <p className="text-xs text-gray-400 tracking-[0.22em] uppercase mb-12 font-light">
            La perfezione del dettaglio
          </p>

          {/* CTA */}
          <button
            onClick={() => {
              setSection('collection');
              document.getElementById('shop-products')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-3 bg-black text-white text-[10px] tracking-[0.25em] uppercase px-7 py-4 rounded-full hover:bg-gray-900 active:scale-[0.98] transition-all duration-300"
          >
            <span>Esplora la Collezione</span>
            <ArrowRight
              size={11}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 right-10 flex flex-col items-center gap-3 opacity-20 transition-all duration-1000"
          style={{ transitionDelay: '600ms', opacity: heroVisible ? 0.2 : 0 }}
        >
          <div className="w-px h-10 bg-gray-900" style={{ animation: 'heroScroll 2s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ─────────────────────── PRODUCTS ─────────────────────── */}
      <section id="shop-products" className="px-8 md:px-14 py-20">

        {/* Section header */}
        <div className="flex items-end justify-between mb-14 pb-6 border-b border-gray-100">
          <div>
            <span className="block text-[9px] tracking-[0.35em] uppercase text-gray-400 mb-2">
              {sectionMeta[section].label}
            </span>
            <h2
              className="text-3xl font-extralight text-gray-900"
              style={{ letterSpacing: '-0.02em' }}
            >
              {sectionMeta[section].title}
            </h2>
          </div>
          <span className="text-[10px] text-gray-400 tracking-widest uppercase pb-1">
            {products.length}&nbsp;pezzi
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              style={{ animationDelay: `${idx * 55}ms` }}
              onClick={() => { setDetail(product); setSize(''); }}
            >
              {/* Image placeholder */}
              <div
                className={`relative aspect-[3/4] rounded-2xl bg-gradient-to-br ${product.gradient} overflow-hidden mb-5 border border-gray-200/30 transition-all duration-500 ease-out group-hover:shadow-2xl group-hover:scale-[1.015]`}
              >
                {/* Number */}
                <div className="absolute top-4 left-5">
                  <span className={`text-[9px] tracking-[0.3em] uppercase font-medium ${product.textLight ? 'text-white/40' : 'text-black/30'}`}>
                    N°{product.num}
                  </span>
                </div>

                {/* Sale tag */}
                {product.salePrice && (
                  <div className="absolute top-4 right-5">
                    <span className="text-[9px] tracking-[0.15em] uppercase font-medium bg-white/90 text-red-600 px-2.5 py-1 rounded-full backdrop-blur-sm">
                      Sale
                    </span>
                  </div>
                )}

                {/* Hover reveal */}
                <div className="absolute inset-x-0 bottom-0 flex justify-center pb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 backdrop-blur-md text-[9px] tracking-[0.2em] uppercase text-gray-900 px-5 py-2.5 rounded-full shadow-lg border border-white/60">
                    Dettagli →
                  </div>
                </div>
              </div>

              {/* Product info */}
              <div className="px-1 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[9px] text-gray-400 tracking-[0.2em] uppercase mb-1 font-light">{product.season}</p>
                  <h3 className="text-sm font-medium text-gray-900 truncate" style={{ letterSpacing: '-0.01em' }}>
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5 font-light">{product.subtitle}</p>
                </div>
                <div className="text-right flex-shrink-0 pt-5">
                  {product.salePrice ? (
                    <>
                      <p className="text-[10px] text-gray-400 line-through">{fmt(product.price)}</p>
                      <p className="text-sm font-medium text-red-500">{fmt(product.salePrice)}</p>
                    </>
                  ) : (
                    <p className="text-sm font-light text-gray-700">{fmt(product.price)}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────── EDITORIAL STRIP ─────────────────────── */}
      <section className="bg-gray-900 py-20 px-10 md:px-16 my-4">
        <div className="max-w-xl">
          <p className="text-[9px] tracking-[0.4em] uppercase text-gray-600 mb-6">— Manifesto</p>
          <blockquote
            className="text-xl md:text-2xl font-extralight text-white leading-relaxed"
            style={{ letterSpacing: '-0.01em' }}
          >
            "Il lusso non è ciò che vedi —<br />è ciò che senti quando indossi<br />un capo perfetto."
          </blockquote>
          <cite className="block mt-8 text-[9px] text-gray-500 tracking-[0.3em] uppercase not-italic">
            Via Montenapoleone, Milano
          </cite>
        </div>
      </section>

      {/* ─────────────────────── FOOTER ─────────────────────── */}
      <footer className="px-8 md:px-14 py-10 border-t border-gray-100">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <button
            onClick={() => { setSection('collection'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2.5"
          >
            <div className="w-4 h-4 rounded-sm bg-black flex items-center justify-center">
              <span className="text-white text-[7px] font-semibold">S</span>
            </div>
            <span className="text-[9px] font-medium text-gray-900 tracking-[0.32em] uppercase">SUPERIORA</span>
          </button>

          <nav className="flex items-center gap-8">
            {[
              { label: 'Collection', val: 'collection' },
              { label: 'Gallery', val: 'gallery' },
              { label: 'Sale', val: 'sale' },
            ].map(({ label, val }) => (
              <button
                key={val}
                onClick={() => { setSection(val); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-[9px] tracking-[0.2em] uppercase text-gray-400 hover:text-gray-900 transition-colors duration-200"
              >
                {label}
              </button>
            ))}
          </nav>

          <p className="text-[9px] text-gray-300 tracking-[0.2em] uppercase">
            © 2025 Superiora — Milano
          </p>
        </div>
      </footer>

      {/* ─────────────────────── PRODUCT DETAIL MODAL ─────────────────────── */}
      {detail && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-8">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/25 backdrop-blur-sm"
            onClick={() => setDetail(null)}
          />

          {/* Panel */}
          <div className="relative w-full max-w-2xl bg-white/97 backdrop-blur-2xl border border-gray-200/50 rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2">

              {/* Image */}
              <div
                className={`aspect-square md:aspect-auto md:min-h-[440px] bg-gradient-to-br ${detail.gradient} relative flex-shrink-0`}
              >
                <div className="absolute top-5 left-5">
                  <span className={`text-[9px] tracking-[0.3em] uppercase font-medium ${detail.textLight ? 'text-white/40' : 'text-black/25'}`}>
                    N°{detail.num} — {detail.season}
                  </span>
                </div>
              </div>

              {/* Info panel */}
              <div className="p-8 flex flex-col justify-between min-h-[360px]">
                {/* Close */}
                <div className="flex justify-end mb-2">
                  <button
                    onClick={() => setDetail(null)}
                    className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition-all"
                  >
                    <X size={12} strokeWidth={1.5} className="text-gray-500" />
                  </button>
                </div>

                <div className="flex-1">
                  <p className="text-[9px] tracking-[0.25em] uppercase text-gray-400 mb-2">{detail.season}</p>
                  <h2
                    className="text-2xl font-light text-gray-900 mb-1"
                    style={{ letterSpacing: '-0.015em' }}
                  >
                    {detail.name}
                  </h2>
                  <p className="text-xs text-gray-500 mb-5 font-light">{detail.subtitle}</p>
                  <p className="text-xs text-gray-600 leading-relaxed mb-6">{detail.description}</p>

                  {/* Price */}
                  <div className="mb-6">
                    {detail.salePrice ? (
                      <div className="flex items-baseline gap-3">
                        <span className="text-lg font-medium text-red-500">{fmt(detail.salePrice)}</span>
                        <span className="text-sm text-gray-400 line-through font-light">{fmt(detail.price)}</span>
                        <span className="text-[9px] text-red-400 tracking-widest uppercase">
                          -{Math.round((1 - detail.salePrice / detail.price) * 100)}%
                        </span>
                      </div>
                    ) : (
                      <span className="text-lg font-light text-gray-900">{fmt(detail.price)}</span>
                    )}
                  </div>

                  {/* Size selector */}
                  <div className="mb-8">
                    <p className="text-[9px] tracking-[0.25em] uppercase text-gray-400 mb-3">
                      Taglia&nbsp;/&nbsp;Size
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {detail.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSize(s)}
                          className={`px-4 py-2 text-xs rounded-full border transition-all duration-150 ${
                            size === s
                              ? 'border-black bg-black text-white'
                              : 'border-gray-200 text-gray-600 hover:border-gray-400'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => addToCart(detail, size)}
                    disabled={!size}
                    className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-[10px] tracking-[0.25em] uppercase transition-all duration-200 ${
                      size
                        ? 'bg-black text-white hover:bg-gray-900 active:scale-[0.98]'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {size ? 'Aggiungi alla Borsa' : 'Seleziona una Taglia'}
                    {size && <ArrowRight size={11} />}
                  </button>
                  <p className="text-center text-[9px] text-gray-400 tracking-[0.1em]">
                    Spedizione gratuita · Resi entro 30 giorni
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────── CART SIDEBAR ─────────────────────── */}
      {cartOpen && (
        <div className="fixed inset-0 z-[200] flex justify-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/15 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />

          {/* Cart panel */}
          <div className="relative w-full max-w-[360px] bg-white/97 backdrop-blur-2xl border-l border-gray-200/50 h-full flex flex-col shadow-2xl">

            {/* Header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100">
              <div>
                <h2 className="text-[10px] tracking-[0.28em] uppercase font-medium text-gray-900">
                  La Tua Borsa
                </h2>
                <p className="text-[9px] text-gray-400 mt-0.5">
                  {cartCount} {cartCount === 1 ? 'pezzo' : 'pezzi'}
                </p>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition-all"
              >
                <X size={12} strokeWidth={1.5} className="text-gray-500" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-7 py-5">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={26} strokeWidth={1} className="text-gray-200" />
                  <p className="text-[9px] text-gray-400 tracking-[0.25em] uppercase">La borsa è vuota</p>
                  <button
                    onClick={() => { setCartOpen(false); setSection('collection'); document.getElementById('shop-products')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="text-[9px] tracking-[0.2em] uppercase text-gray-900 underline underline-offset-4 hover:text-gray-600 transition-colors"
                  >
                    Esplora la Collezione
                  </button>
                </div>
              ) : (
                <div className="space-y-0 divide-y divide-gray-100">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-4 py-5">
                      {/* Thumb */}
                      <div
                        className={`w-14 h-20 rounded-xl bg-gradient-to-br ${item.gradient} flex-shrink-0`}
                      />
                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-gray-900 truncate">{item.name}</p>
                            <p className="text-[9px] text-gray-400 mt-0.5 font-light">{item.subtitle}</p>
                            <p className="text-[9px] text-gray-400 mt-0.5">Taglia: {item.size}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id, item.size)}
                            className="text-gray-300 hover:text-gray-600 transition-colors flex-shrink-0 mt-0.5"
                          >
                            <X size={11} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 border border-gray-200 rounded-full px-2.5 py-1">
                            <button
                              onClick={() => updateQty(item.id, item.size, -1)}
                              className="text-gray-400 hover:text-gray-700 transition-colors"
                            >
                              <Minus size={9} />
                            </button>
                            <span className="text-[10px] w-3 text-center text-gray-700">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, item.size, 1)}
                              className="text-gray-400 hover:text-gray-700 transition-colors"
                            >
                              <Plus size={9} />
                            </button>
                          </div>
                          <p className="text-xs font-light text-gray-700">
                            {fmt((item.salePrice ?? item.price) * item.qty)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-7 py-6 border-t border-gray-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] text-gray-500 tracking-[0.25em] uppercase">Subtotale</span>
                  <span className="text-sm font-light text-gray-900">{fmt(cartTotal)}</span>
                </div>
                <p className="text-[9px] text-gray-400 mb-5">IVA inclusa · Spedizione calcolata al checkout</p>
                <button className="w-full bg-black text-white text-[10px] tracking-[0.25em] uppercase py-3.5 rounded-full hover:bg-gray-900 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2">
                  Procedi al Checkout
                  <ArrowRight size={11} />
                </button>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full mt-3 text-[9px] text-gray-400 tracking-[0.15em] uppercase hover:text-gray-700 transition-colors"
                >
                  Continua lo Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Scroll animation keyframe */}
      <style>{`
        @keyframes heroScroll {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 0.8; transform: scaleY(1.15); }
        }
      `}</style>
    </div>
  );
}
