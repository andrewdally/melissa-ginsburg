// Where each book sits on a collage wall, placed by hand and the same on every
// visit. Books not listed here are laid out automatically (Wall.astro), so a
// new book needs nothing added.
//
// Wide screens (901px up): the tile's left edge (x) and width (w), and all of
// the piece's left edge, width and height (px, pw, ph), are out of 1360 and
// shrink with the page. Tops (y, py) and the tile's height (h) are in pixels.
// Both are measured from the wall's top left corner.
//
// Narrow screens: the tiles make a pile in the same order, and `phone` places
// the piece on its own tile.
//
// Keep every piece clear of every title and date line, at every width.
export interface Place {
  x: number;
  y: number;
  w: number;
  h: number;
  /** How far the next tile covers this one's right side, out of 1360: words keep clear. */
  covered?: number;
  /** The same on its left side, where the tile before is marked `over`. */
  coveredLeft?: number;
  /** Lies over the next tile, not under it. */
  over?: true;
  piece: { x: number; y: number; w: number; h: number };
  phone: { left?: string; right?: string; top: string; width: string; height: string };
}

export interface Places {
  /** The wall's height on wide screens. */
  height: number;
  books: Record<string, Place>;
}

/** "Also by Melissa" on the home page: always these four, in this order. */
export const HOME: Places = {
  height: 600,
  books: {
    'doll-apollo': {
      x: 0, y: 162, w: 352, h: 262, covered: 34,
      piece: { x: 190, y: 396, w: 140, h: 158 },
      phone: { left: '60%', top: '-14px', width: '66px', height: '66px' },
    },
    'the-house-uptown': {
      x: 318, y: 78, w: 286, h: 431, over: true,
      piece: { x: 497, y: 110, w: 168, h: 168 },
      phone: { right: '-26px', top: '14px', width: '88px', height: '88px' },
    },
    'sunset-city': {
      x: 582, y: 247, w: 348, h: 352, coveredLeft: 22, covered: 59,
      piece: { x: 912, y: 366, w: 74, h: 190 },
      phone: { right: '-22px', top: '44px', width: '38px', height: '100px' },
    },
    'dear-weather-ghost': {
      x: 871, y: 44, w: 452, h: 297,
      piece: { x: 1240, y: 62, w: 112, h: 116 },
      phone: { left: '58%', top: '-24px', width: '84px', height: '56px' },
    },
  },
};

/** The Books page. */
export const BOOKS: Places = {
  height: 930,
  books: {
    runoff: {
      x: 0, y: 40, w: 430, h: 380, covered: 32,
      piece: { x: 246, y: 62, w: 174, h: 108 },
      phone: { right: '-22px', top: '26px', width: '42%', height: '80px' },
    },
    'doll-apollo': {
      x: 398, y: 0, w: 330, h: 300, covered: 22,
      piece: { x: 612, y: 262, w: 104, h: 130 },
      phone: { right: '-14px', top: '-12px', width: '74px', height: '74px' },
    },
    apollo: {
      x: 706, y: 96, w: 268, h: 232, covered: 24,
      piece: { x: 794, y: 40, w: 104, h: 104 },
      phone: { right: '-30px', top: '18px', width: 'min(84px, 21vw)', height: 'min(84px, 21vw)' },
    },
    'the-house-uptown': {
      x: 950, y: 24, w: 330, h: 440,
      piece: { x: 1100, y: 82, w: 136, h: 136 },
      phone: { left: '-26px', top: '8px', width: 'min(84px, 60vw - 152px)', height: 'min(84px, 60vw - 152px)' },
    },
    'sunset-city': {
      x: 236, y: 388, w: 356, h: 330, over: true,
      piece: { x: 194, y: 470, w: 62, h: 120 },
      phone: { right: '-18px', top: '60px', width: '64px', height: '64px' },
    },
    'double-blind': {
      x: 566, y: 436, w: 276, h: 244, coveredLeft: 26, covered: 30,
      piece: { x: 772, y: 392, w: 124, h: 124 },
      phone: { right: '-24px', top: '-30px', width: 'min(78px, 20vw)', height: 'min(78px, 20vw)' },
    },
    'dear-weather-ghost': {
      x: 812, y: 500, w: 420, h: 290,
      piece: { x: 1000, y: 752, w: 110, h: 120 },
      phone: { right: '-20px', top: '22px', width: '72px', height: '32px' },
    },
    arbor: {
      x: 1096, y: 716, w: 264, h: 214,
      piece: { x: 1212, y: 660, w: 92, h: 104 },
      phone: { left: '-20px', top: '26px', width: '56px', height: '50px' },
    },
  },
};
