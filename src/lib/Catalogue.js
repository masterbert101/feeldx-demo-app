// ─── Room definitions ────────────────────────────────────────────────────────
export const ROOMS = [
  { id: 'kitchen',     label: 'Kitchen' },
  { id: 'bathroom',    label: 'Bathroom'},
  { id: 'living-room', label: 'Living Room'},
  { id: 'bedroom',     label: 'Bedroom'},
  { id: 'laundry',     label: 'Laundry'},
];


export const CATALOGUE = {
  kitchen: {
    flooring: [
      { label: 'Timber',   cost: 'medium', tone: 'warm',    tags: ['natural'] },
      { label: 'Tile',     cost: 'medium', tone: 'neutral', tags: [] },
      { label: 'Concrete', cost: 'medium', tone: 'dark',    tags: ['industrial'] },
      { label: 'Vinyl',    cost: 'low',    tone: 'neutral', tags: ['budget'] },
    ],
    'wall finish': [
      { label: 'Paint – Light', cost: 'low',    tone: 'light', tags: [] },
      { label: 'Paint – Dark',  cost: 'low',    tone: 'dark',  tags: [] },
      { label: 'Subway Tile',   cost: 'medium', tone: 'light', tags: ['classic'] },
      { label: 'Marble Tile',   cost: 'high',   tone: 'light', tags: ['luxury', 'porous'] },
    ],
    benchtop: [
      { label: 'Laminate', cost: 'low',    tone: 'neutral', tags: ['budget'] },
      { label: 'Marble',   cost: 'high',   tone: 'light',   tags: ['luxury', 'porous'] },
      { label: 'Granite',  cost: 'high',   tone: 'dark',    tags: ['luxury', 'durable'] },
      { label: 'Timber',   cost: 'medium', tone: 'warm',    tags: ['natural', 'maintenance'] },
    ],
    cabinetry: [
      { label: 'White Shaker', cost: 'medium', tone: 'light', tags: ['classic'] },
      { label: 'Dark Oak',     cost: 'medium', tone: 'dark',  tags: ['natural'] },
      { label: 'Gloss White',  cost: 'medium', tone: 'light', tags: ['modern'] },
      { label: 'Sage Green',   cost: 'medium', tone: 'light', tags: ['trending'] },
    ],
    lighting: [
      { label: 'Pendant',       cost: 'medium', tone: 'neutral', tags: ['focal'] },
      { label: 'Recessed',      cost: 'medium', tone: 'neutral', tags: ['clean'] },
      { label: 'Under-cabinet', cost: 'low',    tone: 'neutral', tags: ['task'] },
      { label: 'Track',         cost: 'medium', tone: 'neutral', tags: ['flexible'] },
    ],
  },
  bathroom: {
    flooring: [
      { label: 'Mosaic Tile',       cost: 'high',   tone: 'neutral', tags: ['classic'] },
      { label: 'Large Format Tile', cost: 'medium', tone: 'light',   tags: ['modern'] },
      { label: 'Timber Look',       cost: 'medium', tone: 'warm',    tags: ['natural'] },
      { label: 'Concrete',          cost: 'medium', tone: 'dark',    tags: ['industrial'] },
    ],
    'wall finish': [
      { label: 'Paint – Light', cost: 'low',    tone: 'light', tags: [] },
      { label: 'Paint – Dark',  cost: 'low',    tone: 'dark',  tags: [] },
      { label: 'Subway Tile',   cost: 'medium', tone: 'light', tags: ['classic'] },
      { label: 'Marble Tile',   cost: 'high',   tone: 'light', tags: ['luxury', 'porous'] },
    ],
    benchtop: [
      { label: 'Laminate', cost: 'low',    tone: 'neutral', tags: ['budget'] },
      { label: 'Marble',   cost: 'high',   tone: 'light',   tags: ['luxury', 'porous'] },
      { label: 'Concrete', cost: 'medium', tone: 'dark',    tags: ['industrial'] },
      { label: 'Timber',   cost: 'medium', tone: 'warm',    tags: ['natural', 'maintenance'] },
    ],
    cabinetry: [
      { label: 'White Vanity',  cost: 'medium', tone: 'light', tags: ['classic'] },
      { label: 'Floating Oak',  cost: 'medium', tone: 'warm',  tags: ['natural'] },
      { label: 'Black Matte',   cost: 'medium', tone: 'dark',  tags: ['modern'] },
      { label: 'Mirror Front',  cost: 'high',   tone: 'light', tags: ['space', 'modern'] },
    ],
    lighting: [
      { label: 'Vanity Strip', cost: 'low',    tone: 'neutral', tags: ['task'] },
      { label: 'Recessed',     cost: 'medium', tone: 'neutral', tags: ['clean'] },
      { label: 'Pendant',      cost: 'medium', tone: 'neutral', tags: ['focal'] },
      { label: 'Sconce',       cost: 'medium', tone: 'neutral', tags: ['ambient'] },
    ],
  },
  'living-room': {
    flooring: [
      { label: 'Timber',   cost: 'medium', tone: 'warm',    tags: ['natural'] },
      { label: 'Carpet',   cost: 'low',    tone: 'neutral', tags: ['cosy'] },
      { label: 'Concrete', cost: 'medium', tone: 'dark',    tags: ['industrial'] },
      { label: 'Tile',     cost: 'medium', tone: 'light',   tags: [] },
    ],
    'wall finish': [
      { label: 'Paint – Light', cost: 'low',    tone: 'light', tags: [] },
      { label: 'Paint – Dark',  cost: 'low',    tone: 'dark',  tags: [] },
      { label: 'Wallpaper',     cost: 'medium', tone: 'light', tags: ['pattern'] },
      { label: 'Exposed Brick', cost: 'medium', tone: 'dark',  tags: ['industrial', 'natural'] },
    ],
    sofa: [
      { label: 'Modular Linen',   cost: 'medium', tone: 'light', tags: ['natural', 'flexible'] },
      { label: 'Leather L-Shape', cost: 'high',   tone: 'dark',  tags: ['luxury', 'durable'] },
      { label: 'Velvet 3-Seater', cost: 'high',   tone: 'dark',  tags: ['luxury', 'trending'] },
      { label: 'Rattan',          cost: 'medium', tone: 'warm',  tags: ['natural', 'boho'] },
    ],
    table: [
      { label: 'Oak Coffee',      cost: 'medium', tone: 'warm',    tags: ['natural'] },
      { label: 'Marble Round',    cost: 'high',   tone: 'light',   tags: ['luxury'] },
      { label: 'Glass Rectangle', cost: 'medium', tone: 'neutral', tags: ['modern', 'space'] },
      { label: 'Timber Slab',     cost: 'high',   tone: 'warm',    tags: ['natural', 'statement'] },
    ],
    chair: [
      { label: 'Armchair',      cost: 'medium', tone: 'neutral', tags: ['classic'] },
      { label: 'Accent Chair',  cost: 'medium', tone: 'neutral', tags: ['statement'] },
      { label: 'Rocking Chair', cost: 'low',    tone: 'neutral', tags: ['cosy'] },
      { label: 'Ottoman',       cost: 'low',    tone: 'neutral', tags: ['flexible'] },
    ],
    lighting: [
      { label: 'Floor Lamp',  cost: 'low',    tone: 'neutral', tags: ['ambient'] },
      { label: 'Pendant',     cost: 'medium', tone: 'neutral', tags: ['focal'] },
      { label: 'Recessed',    cost: 'medium', tone: 'neutral', tags: ['clean'] },
      { label: 'Wall Sconce', cost: 'medium', tone: 'neutral', tags: ['ambient'] },
    ],
  },
  bedroom: {
    flooring: [
      { label: 'Timber',            cost: 'medium', tone: 'warm',    tags: ['natural'] },
      { label: 'Carpet',            cost: 'low',    tone: 'neutral', tags: ['cosy'] },
      { label: 'Polished Concrete', cost: 'medium', tone: 'dark',    tags: ['industrial'] },
      { label: 'Vinyl',             cost: 'low',    tone: 'neutral', tags: ['budget'] },
    ],
    'wall finish': [
      { label: 'Paint – Light', cost: 'low',    tone: 'light', tags: [] },
      { label: 'Paint – Dark',  cost: 'low',    tone: 'dark',  tags: [] },
      { label: 'Wallpaper',     cost: 'medium', tone: 'light', tags: ['pattern'] },
      { label: 'Limewash',      cost: 'medium', tone: 'light', tags: ['natural', 'trending'] },
    ],
    bed: [
      { label: 'King Upholstered', cost: 'high',   tone: 'neutral', tags: ['luxury'] },
      { label: 'Queen Timber',     cost: 'medium', tone: 'warm',    tags: ['natural'] },
      { label: 'Boucle Platform',  cost: 'high',   tone: 'light',   tags: ['luxury', 'trending'] },
      { label: 'Rattan',           cost: 'medium', tone: 'warm',    tags: ['natural', 'boho'] },
    ],
    table: [
      { label: 'Bedside Timber', cost: 'low',    tone: 'warm',    tags: ['natural'] },
      { label: 'Marble Round',   cost: 'high',   tone: 'light',   tags: ['luxury'] },
      { label: 'Glass Float',    cost: 'medium', tone: 'neutral', tags: ['modern'] },
      { label: 'Built-in',       cost: 'medium', tone: 'neutral', tags: ['space'] },
    ],
    lighting: [
      { label: 'Pendant',     cost: 'medium', tone: 'neutral', tags: ['focal'] },
      { label: 'Wall Sconce', cost: 'medium', tone: 'neutral', tags: ['ambient'] },
      { label: 'Recessed',    cost: 'medium', tone: 'neutral', tags: ['clean'] },
      { label: 'Table Lamp',  cost: 'low',    tone: 'neutral', tags: ['task', 'ambient'] },
    ],
  },
  laundry: {
    flooring: [
      { label: 'Tile',        cost: 'medium', tone: 'neutral', tags: ['durable'] },
      { label: 'Vinyl',       cost: 'low',    tone: 'neutral', tags: ['budget', 'waterproof'] },
      { label: 'Concrete',    cost: 'medium', tone: 'dark',    tags: ['industrial'] },
      { label: 'Timber Look', cost: 'medium', tone: 'warm',    tags: ['natural'] },
    ],
    'wall finish': [
      { label: 'Paint – Light', cost: 'low',    tone: 'light', tags: [] },
      { label: 'Paint – Dark',  cost: 'low',    tone: 'dark',  tags: [] },
      { label: 'Subway Tile',   cost: 'medium', tone: 'light', tags: ['classic', 'waterproof'] },
      { label: 'Splashback',    cost: 'medium', tone: 'light', tags: ['practical'] },
    ],
    cabinetry: [
      { label: 'White Shaker',  cost: 'medium', tone: 'light',   tags: ['classic'] },
      { label: 'Gloss White',   cost: 'medium', tone: 'light',   tags: ['modern'] },
      { label: 'Dark Oak',      cost: 'medium', tone: 'dark',    tags: ['natural'] },
      { label: 'Open Shelving', cost: 'low',    tone: 'neutral', tags: ['budget', 'flexible'] },
    ],
    lighting: [
      { label: 'Recessed',    cost: 'medium', tone: 'neutral', tags: ['clean'] },
      { label: 'Fluorescent', cost: 'low',    tone: 'neutral', tags: ['budget', 'task'] },
      { label: 'LED Strip',   cost: 'low',    tone: 'neutral', tags: ['task'] },
      { label: 'Pendant',     cost: 'medium', tone: 'neutral', tags: ['focal'] },
    ],
  },
};

export const COST_WEIGHTS = { low: 1, medium: 2, high: 3 };