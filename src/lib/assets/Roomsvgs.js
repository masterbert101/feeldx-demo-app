// SVG illustrations for each room type
export const ROOM_SVGS = {
    kitchen: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <!-- Floor -->
      <rect x="0" y="150" width="300" height="50" fill="#e8dcc8"/>
      <!-- Back wall -->
      <rect x="0" y="0" width="300" height="155" fill="#f5f0e8"/>
      <!-- Counter base -->
      <rect x="0" y="110" width="300" height="45" fill="#d4c5a9"/>
      <!-- Benchtop -->
      <rect x="0" y="105" width="300" height="8" fill="#c8b99a"/>
      <!-- Cabinet doors -->
      <rect x="5" y="112" width="58" height="40" rx="2" fill="#e2d5bc" stroke="#bba882" stroke-width="1"/>
      <rect x="68" y="112" width="58" height="40" rx="2" fill="#e2d5bc" stroke="#bba882" stroke-width="1"/>
      <rect x="131" y="112" width="58" height="40" rx="2" fill="#e2d5bc" stroke="#bba882" stroke-width="1"/>
      <rect x="194" y="112" width="58" height="40" rx="2" fill="#e2d5bc" stroke="#bba882" stroke-width="1"/>
      <rect x="257" y="112" width="38" height="40" rx="2" fill="#e2d5bc" stroke="#bba882" stroke-width="1"/>
      <!-- Upper cabinets -->
      <rect x="0" y="20" width="120" height="60" rx="2" fill="#e2d5bc" stroke="#bba882" stroke-width="1"/>
      <rect x="5" y="23" width="55" height="54" rx="1" fill="#ecdfc7" stroke="#bba882" stroke-width="0.5"/>
      <rect x="62" y="23" width="55" height="54" rx="1" fill="#ecdfc7" stroke="#bba882" stroke-width="0.5"/>
      <!-- Window gap in upper cabinets -->
      <rect x="130" y="15" width="80" height="65" rx="3" fill="#c8e6f5" stroke="#aad0e8" stroke-width="1.5"/>
      <line x1="170" y1="15" x2="170" y2="80" stroke="#aad0e8" stroke-width="1"/>
      <line x1="130" y1="47" x2="210" y2="47" stroke="#aad0e8" stroke-width="1"/>
      <!-- Right upper cabinet -->
      <rect x="220" y="20" width="80" height="60" rx="2" fill="#e2d5bc" stroke="#bba882" stroke-width="1"/>
      <rect x="225" y="23" width="35" height="54" rx="1" fill="#ecdfc7" stroke="#bba882" stroke-width="0.5"/>
      <rect x="262" y="23" width="35" height="54" rx="1" fill="#ecdfc7" stroke="#bba882" stroke-width="0.5"/>
      <!-- Sink -->
      <rect x="155" y="88" width="60" height="18" rx="3" fill="#b8cdd6" stroke="#9ab8c4" stroke-width="1"/>
      <circle cx="185" cy="92" r="3" fill="#8aaab6"/>
      <!-- Tap -->
      <rect x="183" y="82" width="4" height="8" rx="1" fill="#9ab8c4"/>
      <rect x="178" y="81" width="14" height="3" rx="1" fill="#9ab8c4"/>
      <!-- Pendant light -->
      <line x1="170" y1="0" x2="170" y2="88" stroke="#888" stroke-width="1.5" stroke-dasharray="4,2"/>
      <ellipse cx="170" cy="88" rx="12" ry="5" fill="#f5d87a" stroke="#d4a020" stroke-width="1"/>
      <!-- Stove -->
      <rect x="35" y="88" width="60" height="18" rx="2" fill="#ccc"/>
      <circle cx="52" cy="97" r="6" fill="#aaa" stroke="#888" stroke-width="1"/>
      <circle cx="52" cy="97" r="3" fill="#999"/>
      <circle cx="68" cy="97" r="6" fill="#aaa" stroke="#888" stroke-width="1"/>
      <circle cx="68" cy="97" r="3" fill="#999"/>
      <circle cx="84" cy="97" r="6" fill="#aaa" stroke="#888" stroke-width="1"/>
      <circle cx="84" cy="97" r="3" fill="#999"/>
      <!-- Floor tiles hint -->
      <line x1="0" y1="163" x2="300" y2="163" stroke="#d0c4ae" stroke-width="0.5"/>
      <line x1="0" y1="176" x2="300" y2="176" stroke="#d0c4ae" stroke-width="0.5"/>
      <line x1="75" y1="150" x2="75" y2="200" stroke="#d0c4ae" stroke-width="0.5"/>
      <line x1="150" y1="150" x2="150" y2="200" stroke="#d0c4ae" stroke-width="0.5"/>
      <line x1="225" y1="150" x2="225" y2="200" stroke="#d0c4ae" stroke-width="0.5"/>
    </svg>`,
  
    bathroom: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <!-- Floor -->
      <rect x="0" y="155" width="300" height="45" fill="#e8e4dc"/>
      <!-- Wall -->
      <rect x="0" y="0" width="300" height="160" fill="#f0ede8"/>
      <!-- Tile grid on wall -->
      <g stroke="#ddd" stroke-width="0.5" fill="none">
        <line x1="0" y1="30" x2="300" y2="30"/><line x1="0" y1="60" x2="300" y2="60"/>
        <line x1="0" y1="90" x2="300" y2="90"/><line x1="0" y1="120" x2="300" y2="120"/>
        <line x1="60" y1="0" x2="60" y2="155"/><line x1="120" y1="0" x2="120" y2="155"/>
        <line x1="180" y1="0" x2="180" y2="155"/><line x1="240" y1="0" x2="240" y2="155"/>
      </g>
      <!-- Bathtub -->
      <rect x="10" y="100" width="130" height="55" rx="8" fill="#f8f8f6" stroke="#ccc" stroke-width="1.5"/>
      <rect x="18" y="108" width="114" height="40" rx="6" fill="#e8f4f8"/>
      <!-- Tub faucet -->
      <rect x="118" y="96" width="6" height="12" rx="2" fill="#bbb"/>
      <rect x="110" y="94" width="22" height="4" rx="2" fill="#bbb"/>
      <!-- Vanity unit -->
      <rect x="160" y="110" width="130" height="45" rx="3" fill="#e0d8cc" stroke="#c8b99a" stroke-width="1"/>
      <!-- Vanity top -->
      <rect x="160" y="105" width="130" height="8" rx="2" fill="#d4c9b5"/>
      <!-- Basin -->
      <ellipse cx="225" cy="109" rx="30" ry="10" fill="#c8dde5" stroke="#aac8d5" stroke-width="1"/>
      <!-- Mirror -->
      <rect x="165" y="30" width="120" height="70" rx="3" fill="#d6eaf2" stroke="#aac8d5" stroke-width="2"/>
      <rect x="170" y="35" width="110" height="60" rx="2" fill="#c8e4ef" opacity="0.6"/>
      <!-- Tap on vanity -->
      <rect x="222" y="99" width="6" height="8" rx="1" fill="#bbb"/>
      <rect x="216" y="98" width="18" height="3" rx="1" fill="#bbb"/>
      <!-- Toilet -->
      <ellipse cx="60" cy="175" rx="28" ry="18" fill="#f0ede8" stroke="#ccc" stroke-width="1"/>
      <rect x="32" y="155" width="56" height="20" rx="4" fill="#e8e4de" stroke="#ccc" stroke-width="1"/>
      <!-- Floor tiles -->
      <g stroke="#d8d4cc" stroke-width="0.5" fill="none">
        <line x1="0" y1="168" x2="300" y2="168"/><line x1="0" y1="181" x2="300" y2="181"/>
        <line x1="60" y1="155" x2="60" y2="200"/><line x1="120" y1="155" x2="120" y2="200"/>
        <line x1="180" y1="155" x2="180" y2="200"/><line x1="240" y1="155" x2="240" y2="200"/>
      </g>
      <!-- Light bar above mirror -->
      <rect x="168" y="24" width="124" height="8" rx="3" fill="#f5e07a" stroke="#d4a020" stroke-width="1"/>
    </svg>`,
  
    'living-room': `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <!-- Floor -->
      <rect x="0" y="145" width="300" height="55" fill="#d9cdb8"/>
      <!-- Wall -->
      <rect x="0" y="0" width="300" height="150" fill="#f2ede4"/>
      <!-- Skirting board -->
      <rect x="0" y="142" width="300" height="5" fill="#e0d5c2"/>
      <!-- Rug -->
      <rect x="55" y="145" width="190" height="45" rx="4" fill="#c4b5a0" opacity="0.7"/>
      <rect x="63" y="150" width="174" height="35" rx="2" fill="none" stroke="#a89880" stroke-width="1"/>
      <!-- Sofa -->
      <rect x="40" y="105" width="180" height="45" rx="6" fill="#b8a898" stroke="#a09080" stroke-width="1"/>
      <!-- Sofa cushions -->
      <rect x="46" y="108" width="54" height="35" rx="4" fill="#c8b8a8"/>
      <rect x="104" y="108" width="54" height="35" rx="4" fill="#c8b8a8"/>
      <rect x="162" y="108" width="52" height="35" rx="4" fill="#c8b8a8"/>
      <!-- Sofa back -->
      <rect x="40" y="100" width="180" height="12" rx="4" fill="#a09080"/>
      <!-- Sofa arms -->
      <rect x="33" y="105" width="12" height="40" rx="4" fill="#a09080"/>
      <rect x="215" y="105" width="12" height="40" rx="4" fill="#a09080"/>
      <!-- Coffee table -->
      <rect x="85" y="148" width="130" height="40" rx="4" fill="#c8a878" stroke="#a08858" stroke-width="1"/>
      <!-- Table legs -->
      <rect x="90" y="185" width="8" height="8" fill="#a08858"/>
      <rect x="202" y="185" width="8" height="8" fill="#a08858"/>
      <!-- Floor lamp -->
      <line x1="252" y1="145" x2="260" y2="80" stroke="#888" stroke-width="2"/>
      <ellipse cx="256" cy="80" rx="15" ry="6" fill="#f5e07a" stroke="#c8a820" stroke-width="1"/>
      <!-- TV / picture on wall -->
      <rect x="95" y="30" width="110" height="65" rx="3" fill="#1a1a2e" stroke="#444" stroke-width="2"/>
      <rect x="100" y="35" width="100" height="55" fill="#223" opacity="0.8"/>
      <rect x="142" y="95" width="16" height="10" fill="#333"/>
      <rect x="130" y="104" width="40" height="3" fill="#555"/>
      <!-- Pendant light -->
      <line x1="150" y1="0" x2="150" y2="28" stroke="#888" stroke-width="1.5"/>
      <ellipse cx="150" cy="28" rx="14" ry="6" fill="#f5d87a" stroke="#d4a020" stroke-width="1"/>
      <!-- Accent chair right -->
      <rect x="235" y="112" width="55" height="38" rx="5" fill="#a8b8a8" stroke="#8a9a8a" stroke-width="1"/>
      <rect x="235" y="107" width="55" height="10" rx="3" fill="#8a9a8a"/>
    </svg>`,
  
    bedroom: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <!-- Floor -->
      <rect x="0" y="155" width="300" height="45" fill="#d8cfc0"/>
      <!-- Wall -->
      <rect x="0" y="0" width="300" height="160" fill="#f0ebe0"/>
      <!-- Skirting -->
      <rect x="0" y="153" width="300" height="4" fill="#e0d5c0"/>
      <!-- Rug -->
      <rect x="40" y="148" width="220" height="45" rx="5" fill="#c0b0a0" opacity="0.6"/>
      <rect x="48" y="154" width="204" height="33" rx="2" fill="none" stroke="#a89880" stroke-width="1"/>
      <!-- Bed frame -->
      <rect x="65" y="100" width="170" height="60" rx="4" fill="#d4c8b4" stroke="#b8a898" stroke-width="1.5"/>
      <!-- Headboard -->
      <rect x="65" y="78" width="170" height="30" rx="6" fill="#b8a898" stroke="#9a8878" stroke-width="1.5"/>
      <!-- Pillow left -->
      <rect x="78" y="104" width="65" height="32" rx="8" fill="#f0ebe4" stroke="#ddd" stroke-width="1"/>
      <!-- Pillow right -->
      <rect x="157" y="104" width="65" height="32" rx="8" fill="#f0ebe4" stroke="#ddd" stroke-width="1"/>
      <!-- Duvet -->
      <rect x="70" y="130" width="160" height="28" rx="4" fill="#e4ddd0" stroke="#ccc" stroke-width="0.5"/>
      <!-- Bedside table left -->
      <rect x="8" y="115" width="52" height="42" rx="3" fill="#c8b898" stroke="#a89878" stroke-width="1"/>
      <rect x="8" y="115" width="52" height="4" rx="2" fill="#b8a888"/>
      <!-- Lamp left -->
      <rect x="29" y="100" width="8" height="16" rx="2" fill="#aaa"/>
      <ellipse cx="33" cy="100" rx="14" ry="6" fill="#f5e07a" stroke="#c8a820" stroke-width="1"/>
      <!-- Bedside table right -->
      <rect x="240" y="115" width="52" height="42" rx="3" fill="#c8b898" stroke="#a89878" stroke-width="1"/>
      <rect x="240" y="115" width="52" height="4" rx="2" fill="#b8a888"/>
      <!-- Lamp right -->
      <rect x="261" y="100" width="8" height="16" rx="2" fill="#aaa"/>
      <ellipse cx="265" cy="100" rx="14" ry="6" fill="#f5e07a" stroke="#c8a820" stroke-width="1"/>
      <!-- Window -->
      <rect x="108" y="10" width="84" height="60" rx="3" fill="#c8e4f0" stroke="#aac8d8" stroke-width="2"/>
      <line x1="150" y1="10" x2="150" y2="70" stroke="#aac8d8" stroke-width="1"/>
      <line x1="108" y1="40" x2="192" y2="40" stroke="#aac8d8" stroke-width="1"/>
      <!-- Curtains -->
      <rect x="100" y="8" width="14" height="65" rx="3" fill="#c8b8d4" opacity="0.8"/>
      <rect x="186" y="8" width="14" height="65" rx="3" fill="#c8b8d4" opacity="0.8"/>
      <!-- Pendant -->
      <line x1="150" y1="0" x2="150" y2="74" stroke="#888" stroke-width="1.5" stroke-dasharray="3,2"/>
      <ellipse cx="150" cy="74" rx="10" ry="4" fill="#f5d87a" stroke="#d4a020" stroke-width="1"/>
    </svg>`,
  
    laundry: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <!-- Floor -->
      <rect x="0" y="155" width="300" height="45" fill="#e4e0d8"/>
      <!-- Wall -->
      <rect x="0" y="0" width="300" height="160" fill="#f2f0ec"/>
      <!-- Tile grid -->
      <g stroke="#e0dcd4" stroke-width="0.5" fill="none">
        <line x1="0" y1="40" x2="300" y2="40"/><line x1="0" y1="80" x2="300" y2="80"/>
        <line x1="0" y1="120" x2="300" y2="120"/>
        <line x1="50" y1="0" x2="50" y2="155"/><line x1="100" y1="0" x2="100" y2="155"/>
        <line x1="150" y1="0" x2="150" y2="155"/><line x1="200" y1="0" x2="200" y2="155"/>
        <line x1="250" y1="0" x2="250" y2="155"/>
      </g>
      <!-- Upper cabinets -->
      <rect x="0" y="15" width="300" height="55" fill="#e4ddd0" stroke="#ccc" stroke-width="1"/>
      <rect x="3" y="18" width="88" height="49" rx="1" fill="#ece5d8" stroke="#ccc" stroke-width="0.5"/>
      <rect x="106" y="18" width="88" height="49" rx="1" fill="#ece5d8" stroke="#ccc" stroke-width="0.5"/>
      <rect x="209" y="18" width="88" height="49" rx="1" fill="#ece5d8" stroke="#ccc" stroke-width="0.5"/>
      <!-- Washing machine -->
      <rect x="15" y="110" width="80" height="45" rx="5" fill="#e8e4e0" stroke="#ccc" stroke-width="1.5"/>
      <circle cx="55" cy="132" r="22" fill="#c8d8e4" stroke="#aac0cc" stroke-width="2"/>
      <circle cx="55" cy="132" r="16" fill="#b8d0de" stroke="#aac0cc" stroke-width="1"/>
      <circle cx="55" cy="132" r="8" fill="#a8c8da"/>
      <!-- Control panel on washer -->
      <rect x="20" y="112" width="70" height="10" rx="2" fill="#d0ccc8"/>
      <circle cx="30" cy="117" r="3" fill="#a0a0a0"/>
      <circle cx="42" cy="117" r="3" fill="#a0a0a0"/>
      <!-- Dryer -->
      <rect x="105" y="110" width="80" height="45" rx="5" fill="#e8e4e0" stroke="#ccc" stroke-width="1.5"/>
      <circle cx="145" cy="132" r="22" fill="#e0d8cc" stroke="#c8c0b0" stroke-width="2"/>
      <circle cx="145" cy="132" r="16" fill="#d8d0c4" stroke="#c8c0b0" stroke-width="1"/>
      <circle cx="145" cy="132" r="8" fill="#d0c8bc"/>
      <rect x="110" y="112" width="70" height="10" rx="2" fill="#d0ccc8"/>
      <circle cx="120" cy="117" r="3" fill="#a0a0a0"/>
      <circle cx="132" cy="117" r="3" fill="#a0a0a0"/>
      <!-- Sink unit -->
      <rect x="200" y="100" width="90" height="55" rx="3" fill="#d8d0c4" stroke="#c0b8ac" stroke-width="1"/>
      <rect x="200" y="96" width="90" height="8" rx="2" fill="#ccc4b8"/>
      <rect x="208" y="104" width="72" height="36" rx="4" fill="#b8ccd4" stroke="#a0bcc8" stroke-width="1"/>
      <!-- Tap -->
      <rect x="241" y="92" width="5" height="10" rx="1" fill="#bbb"/>
      <rect x="235" y="91" width="17" height="3" rx="1" fill="#bbb"/>
      <!-- Recessed light -->
      <circle cx="80" cy="8" r="6" fill="#f5e07a" stroke="#d4a020" stroke-width="1"/>
      <circle cx="160" cy="8" r="6" fill="#f5e07a" stroke="#d4a020" stroke-width="1"/>
      <circle cx="240" cy="8" r="6" fill="#f5e07a" stroke="#d4a020" stroke-width="1"/>
      <!-- Floor tiles -->
      <g stroke="#d4d0c8" stroke-width="0.5" fill="none">
        <line x1="0" y1="168" x2="300" y2="168"/><line x1="0" y1="181" x2="300" y2="181"/>
        <line x1="75" y1="155" x2="75" y2="200"/><line x1="150" y1="155" x2="150" y2="200"/>
        <line x1="225" y1="155" x2="225" y2="200"/>
      </g>
    </svg>`,
  };
  
  // Swatch colors per material option label
  export const SWATCHES = {
    // Flooring
    'Timber':             { bg: '#c8956c', border: '#9a6a40' },
    'Tile':               { bg: '#d8d0c8', border: '#a89888' },
    'Concrete':           { bg: '#9a9a9a', border: '#707070' },
    'Vinyl':              { bg: '#c8c0b0', border: '#9a9080' },
    'Carpet':             { bg: '#b8a8c8', border: '#8878a0' },
    'Mosaic Tile':        { bg: '#a8c0c8', border: '#789098' },
    'Large Format Tile':  { bg: '#dcd8d0', border: '#b0a898' },
    'Timber Look':        { bg: '#c0885c', border: '#906038' },
    'Polished Concrete':  { bg: '#b0b0b0', border: '#888888' },
    // Wall finish
    'Paint – Light':      { bg: '#f4f0e8', border: '#c8c0b0' },
    'Paint – Dark':       { bg: '#4a4a5a', border: '#2a2a3a' },
    'Subway Tile':        { bg: '#e8e8e8', border: '#c0c0c0' },
    'Marble Tile':        { bg: '#f0ece4', border: '#c8b8a8', pattern: 'marble' },
    'Wallpaper':          { bg: '#d4c0d8', border: '#a890b0' },
    'Exposed Brick':      { bg: '#c07050', border: '#904030' },
    'Limewash':           { bg: '#e8e0d4', border: '#c0b8a8' },
    'Splashback':         { bg: '#b8d4e0', border: '#88b0c0' },
    // Benchtop
    'Laminate':           { bg: '#d8c8b0', border: '#a89878' },
    'Marble':             { bg: '#f0ece8', border: '#c8c0b8', pattern: 'marble' },
    'Granite':            { bg: '#6a6a7a', border: '#4a4a5a', pattern: 'granite' },
    // Cabinetry
    'White Shaker':       { bg: '#f0eeea', border: '#d0ccc8' },
    'Dark Oak':           { bg: '#6a4a30', border: '#4a2a10' },
    'Gloss White':        { bg: '#f8f8f8', border: '#d8d8d8' },
    'Sage Green':         { bg: '#8aaa88', border: '#5a7a58' },
    'White Vanity':       { bg: '#f0eeea', border: '#d0ccc8' },
    'Floating Oak':       { bg: '#c89060', border: '#987040' },
    'Black Matte':        { bg: '#2a2a2a', border: '#000' },
    'Mirror Front':       { bg: '#c8d8e8', border: '#a0b8c8' },
    'Open Shelving':      { bg: '#d8c8a8', border: '#a89878' },
    'Gloss White ':       { bg: '#f8f8f8', border: '#d8d8d8' },
    // Furniture
    'Modular Linen':      { bg: '#d8ccb8', border: '#a89888' },
    'Leather L-Shape':    { bg: '#5a3a20', border: '#3a1a00' },
    'Velvet 3-Seater':    { bg: '#6a4a8a', border: '#4a2a6a' },
    'Rattan':             { bg: '#c8a860', border: '#987838' },
    'Oak Coffee':         { bg: '#c89060', border: '#987040' },
    'Marble Round':       { bg: '#f0ece8', border: '#c8c0b8' },
    'Glass Rectangle':    { bg: '#c8e0e8', border: '#a0c8d8' },
    'Timber Slab':        { bg: '#b87840', border: '#885820' },
    'Armchair':           { bg: '#b8a898', border: '#888070' },
    'Accent Chair':       { bg: '#a8b8c8', border: '#788898' },
    'Rocking Chair':      { bg: '#c8b888', border: '#988858' },
    'Ottoman':            { bg: '#a8c8a8', border: '#78a878' },
    'King Upholstered':   { bg: '#c8b8d0', border: '#988898' },
    'Queen Timber':       { bg: '#c89060', border: '#987040' },
    'Boucle Platform':    { bg: '#e8e0d4', border: '#c0b8a8' },
    'Bedside Timber':     { bg: '#c89060', border: '#987040' },
    'Glass Float':        { bg: '#c8e0e8', border: '#a0c8d8' },
    'Built-in':           { bg: '#d8d0c8', border: '#a8a098' },
    // Lighting
    'Pendant':            { bg: '#f5e07a', border: '#c8a820' },
    'Recessed':           { bg: '#f0f0e8', border: '#c8c8c0' },
    'Under-cabinet':      { bg: '#f0e8c8', border: '#c0b888' },
    'Track':              { bg: '#d8d8d8', border: '#a8a8a8' },
    'Vanity Strip':       { bg: '#f8f0c8', border: '#c8b888' },
    'Sconce':             { bg: '#f0d888', border: '#c0a848' },
    'Floor Lamp':         { bg: '#f0e0a0', border: '#c0a858' },
    'Wall Sconce':        { bg: '#f0d888', border: '#c0a848' },
    'Table Lamp':         { bg: '#f5e898', border: '#c8b858' },
    'Fluorescent':        { bg: '#e8f0f8', border: '#b8c8d8' },
    'LED Strip':          { bg: '#e8f8f0', border: '#b0d8c0' },
  };
  
  export function getSwatch(label) {
    return SWATCHES[label] || { bg: '#e0e0e0', border: '#b0b0b0' };
  }

  function selectedSwatch(selections, category) {
	const label = selections?.[category];
	return label ? getSwatch(label) : null;
}

function paintFillsInCommentBlock(svg, comment, swatch, limit = Infinity) {
	if (!swatch?.bg) return svg;

	const marker = `<!-- ${comment} -->`;
	const start = svg.indexOf(marker);

	if (start === -1) return svg;

	const blockStart = start + marker.length;
	const nextComment = svg.indexOf('<!--', blockStart);
	const blockEnd = nextComment === -1 ? svg.length : nextComment;

	const before = svg.slice(0, blockStart);
	const block = svg.slice(blockStart, blockEnd);
	const after = svg.slice(blockEnd);

	let changed = 0;

	const painted = block.replace(/fill="(?!none)[^"]+"/g, (match) => {
		if (changed >= limit) return match;

		changed += 1;
		return `fill="${swatch.bg}"`;
	});

	return before + painted + after;
}

function paintBlocks(svg, comments, swatch, limitPerBlock = Infinity) {
	return comments.reduce(
		(result, comment) => paintFillsInCommentBlock(result, comment, swatch, limitPerBlock),
		svg
	);
}

export function renderRoomSvg(roomId, selections = {}) {
	let svg = ROOM_SVGS[roomId] || '';

	// Main room surfaces
	svg = paintBlocks(svg, ['Floor'], selectedSwatch(selections, 'flooring'), 1);
	svg = paintBlocks(svg, ['Back wall', 'Wall'], selectedSwatch(selections, 'wall finish'), 1);

	// Fixed furniture/material areas
	svg = paintBlocks(svg, ['Benchtop', 'Vanity top'], selectedSwatch(selections, 'benchtop'), 1);

	svg = paintBlocks(
		svg,
		['Counter base', 'Cabinet doors', 'Upper cabinets', 'Right upper cabinet', 'Vanity unit', 'Sink unit'],
		selectedSwatch(selections, 'cabinetry')
	);

	// Living room furniture
	svg = paintBlocks(
		svg,
		['Sofa', 'Sofa cushions', 'Sofa back', 'Sofa arms'],
		selectedSwatch(selections, 'sofa')
	);

	svg = paintBlocks(
		svg,
		['Coffee table', 'Bedside table left', 'Bedside table right'],
		selectedSwatch(selections, 'table'),
		1
	);

	svg = paintBlocks(svg, ['Accent chair right'], selectedSwatch(selections, 'chair'));

	// Bedroom furniture
	svg = paintBlocks(svg, ['Bed frame', 'Headboard', 'Duvet'], selectedSwatch(selections, 'bed'), 1);

	// Lighting
	svg = paintBlocks(
		svg,
		[
			'Pendant light',
			'Pendant',
			'Light bar above mirror',
			'Recessed light',
			'Lamp left',
			'Lamp right',
			'Floor lamp'
		],
		selectedSwatch(selections, 'lighting')
	);

	return svg;
}