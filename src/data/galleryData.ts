export type AppPage = 'home' | 'gallery' | 'collections' | 'darkroom' | 'plate';

export type GalleryCategory = 'All' | 'Architecture' | 'Landscapes' | 'Still Life';

export interface CollectionInfo {
  category: Exclude<GalleryCategory, 'All'>;
  emoji: string;
  indexNumber: string;
  subtitle: string;
  description: string;
}

export const CATEGORY_EMOJIS: Record<GalleryCategory, string> = {
  All: '🖼️',
  Architecture: '🏛️',
  Landscapes: '🏔️',
  'Still Life': '🏺',
};

export const COLLECTION_META: CollectionInfo[] = [
  {
    category: 'Architecture',
    emoji: '🏛️',
    indexNumber: '01',
    subtitle: 'Form, Shadow & Material Structure',
    description:
      'Monolithic concrete atriums and rain-washed timber pavilions photographed where architectural geometry meets directional daylight.',
  },
  {
    category: 'Landscapes',
    emoji: '🏔️',
    indexNumber: '02',
    subtitle: 'Quiet Terrain & Atmospheric Horizon',
    description:
      'Blue-hour basalt sea cliffs and golden-hour desert ridges capturing quiet expanses of earth, water, and drifting weather.',
  },
  {
    category: 'Still Life',
    emoji: '🏺',
    indexNumber: '03',
    subtitle: 'Tactile Vessels & Refracted Light',
    description:
      'Intimate studio studies of hand-thrown stoneware, porous limestone, fluted glass caustics, and botanical silhouettes.',
  },
];

export type VisualFilterId =
  | 'original'
  | 'monochrome'
  | 'warm-film'
  | 'cool-slate'
  | 'lith-contrast'
  | 'archival-matte';

export type GalleryLayoutMode = 'bento' | 'grid';

export interface PhotoExif {
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export interface GalleryPhoto {
  id: string;
  plateNumber: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  year: string;
  aspect: 'wide' | 'landscape' | 'portrait';
  src: string;
  alt: string;
  caption: string;
  exif: PhotoExif;
  isUserUpload?: boolean;
}

export interface VisualFilterPreset {
  id: VisualFilterId;
  emoji: string;
  label: string;
  description: string;
  cssFilter: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Architecture',
  'Landscapes',
  'Still Life',
];

export const VISUAL_FILTERS: VisualFilterPreset[] = [
  {
    id: 'original',
    emoji: '✨',
    label: 'Original',
    description: 'Unaltered camera profile',
    cssFilter: 'none',
  },
  {
    id: 'monochrome',
    emoji: '🖤',
    label: 'Silver Noir',
    description: 'High-tonality monochrome print',
    cssFilter: 'grayscale(100%) contrast(1.16) brightness(0.98)',
  },
  {
    id: 'warm-film',
    emoji: '🎞️',
    label: 'Warm 35mm',
    description: 'Amber daylight emulsion grade',
    cssFilter: 'sepia(24%) saturate(1.14) contrast(1.04) brightness(1.02)',
  },
  {
    id: 'cool-slate',
    emoji: '❄️',
    label: 'Nordic Cool',
    description: 'Desaturated slate shadow tone',
    cssFilter: 'saturate(0.82) hue-rotate(8deg) contrast(1.07) brightness(0.99)',
  },
  {
    id: 'lith-contrast',
    emoji: '⚡',
    label: 'Lith Print',
    description: 'Deep shadow density & clarity',
    cssFilter: 'contrast(1.28) saturate(1.08) brightness(0.96)',
  },
  {
    id: 'archival-matte',
    emoji: '📄',
    label: 'Archival Matte',
    description: 'Soft lifted blacks on cotton rag',
    cssFilter: 'contrast(0.88) brightness(1.06) saturate(0.84)',
  },
];

export const INITIAL_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'nordic-fjord',
    plateNumber: '01',
    title: 'Basalt Wall at Blue Hour',
    category: 'Landscapes',
    location: 'Westfjords, Iceland',
    year: '2026',
    aspect: 'wide',
    src: '/src/assets/images/gallery_nordic_fjord_1797336630174.jpg',
    alt: 'Misty dark basalt sea cliffs rising above still reflective fjord water in Iceland during twilight.',
    caption:
      'Captured forty minutes after sunset as low marine fog settled into the volcanic couloirs, leaving the fjord surface completely motionless.',
    exif: {
      camera: 'Leica SL3',
      lens: 'APO-Summicron-SL 50mm',
      focalLength: '50mm',
      aperture: 'f/8.0',
      shutter: '1/15s',
      iso: 'ISO 100',
    },
  },
  {
    id: 'ceramic-still-life',
    plateNumber: '02',
    title: 'Stoneware & Dried Olive',
    category: 'Still Life',
    location: 'Lisbon Studio',
    year: '2026',
    aspect: 'portrait',
    src: '/src/assets/images/gallery_ceramic_still_life_1797336629914.jpg',
    alt: 'Matte charcoal hand-thrown ceramic vessel holding a curved dried olive branch atop a pale porous limestone block.',
    caption:
      'North-facing window light raking across raw limestone and unglazed stoneware, isolating the organic silhouette of winter-pruned olive.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 90mm V',
      focalLength: '90mm',
      aperture: 'f/4.0',
      shutter: '1/125s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'kyoto-timber',
    plateNumber: '03',
    title: 'Cedar Pavilion After Rain',
    category: 'Architecture',
    location: 'Arashiyama, Kyoto',
    year: '2026',
    aspect: 'portrait',
    src: '/src/assets/images/gallery_kyoto_timber_1797336633249.jpg',
    alt: 'Symmetrical view of a dark charred cedar pavilion framed by wet stepping stones, raked gravel, and mossy Japanese garden foliage.',
    caption:
      'Overcast monsoon cloud cover acts as a vast softbox, revealing the grain of charred sugi timber and wet river gravel without harsh glare.',
    exif: {
      camera: 'Leica M11',
      lens: 'Summilux-M 35mm ASPH',
      focalLength: '35mm',
      aperture: 'f/5.6',
      shutter: '1/250s',
      iso: 'ISO 200',
    },
  },
  {
    id: 'brutalist-concrete',
    plateNumber: '04',
    title: 'Concrete Atrium Noon Study',
    category: 'Architecture',
    location: 'Zurich, Switzerland',
    year: '2025',
    aspect: 'landscape',
    src: '/src/assets/images/gallery_brutalist_concrete_1797336633409.jpg',
    alt: 'Architectural photograph of a monumental raw concrete museum atrium sliced by sharp diagonal skylight beams with a lone visitor walking below.',
    caption:
      'Timed to solar noon when the coffered skylight casts parallel blades of light across board-formed concrete walls and cantilevered stairs.',
    exif: {
      camera: 'Fujifilm GFX 100 II',
      lens: 'GF 30mm F5.6 T/S',
      focalLength: '30mm',
      aperture: 'f/11',
      shutter: '1/60s',
      iso: 'ISO 160',
    },
  },
  {
    id: 'desert-dunes',
    plateNumber: '05',
    title: 'Ochre Ridge & Shadow Plane',
    category: 'Landscapes',
    location: 'Sossusvlei, Namibia',
    year: '2025',
    aspect: 'landscape',
    src: '/src/assets/images/gallery_desert_dunes_1797336633246.jpg',
    alt: 'Sweeping S-curve desert sand dune ridge dividing sunlit golden ochre sand from a deep cool shadow slope with textured wind ripples.',
    caption:
      'At grazing golden hour, a single wind-carved crest splits the frame into opposing thermal registers of warm ochre and indigo shadow.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 55mm V',
      focalLength: '55mm',
      aperture: 'f/9.0',
      shutter: '1/400s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'botanical-glass',
    plateNumber: '06',
    title: 'Amber Caustics & Eucalyptus',
    category: 'Still Life',
    location: 'Copenhagen Studio',
    year: '2026',
    aspect: 'landscape',
    src: '/src/assets/images/gallery_botanical_glass_1797336634715.jpg',
    alt: 'Ribbed smoked amber glass carafe filled with water casting bright caustic light ripples across travertine stone beside fresh eucalyptus leaves.',
    caption:
      'Morning light refracted through fluted smoked glass creates delicate caustic ripples across porous travertine stone.',
    exif: {
      camera: 'Leica SL3',
      lens: 'APO-Summicron-SL 75mm',
      focalLength: '75mm',
      aperture: 'f/2.8',
      shutter: '1/500s',
      iso: 'ISO 100',
    },
  },
];

export function getVisualFilterStyle(filterId: VisualFilterId): string {
  const found = VISUAL_FILTERS.find((item) => item.id === filterId);
  return found ? found.cssFilter : 'none';
}
