// Extended material presets. Registered from library.js with its helper `M`.
// Sizes in cm, grout in mm.

export function registerMoreMaterials(M) {
  const paint = (id, name, color) => M(id, name, ['wall', 'ceiling', 'cabinet'], 'solid', { colors: [color], surface: 'paint', grain: 0.012 }, { rough: 0.9 });

  // ---------- popular paint colours ----------
  [
    ['paint-alabaster', 'Alabaster', '#efe9dd'], ['paint-chalk', 'Chalk white', '#f4f2ec'], ['paint-agreeable', 'Agreeable grey', '#d0cbc2'],
    ['paint-pale-oak', 'Pale oak', '#d9cfc1'], ['paint-edgecomb', 'Edgecomb grey', '#d6cfc3'], ['paint-pewter', 'Revere pewter', '#c2bcae'],
    ['paint-warm-grey', 'Warm grey', '#b8b0a4'], ['paint-mushroom', 'Mushroom', '#a89c8f'], ['paint-pigeon', 'Pigeon grey-green', '#8d968d'],
    ['paint-eucalyptus', 'Eucalyptus', '#9fb2a0'], ['paint-duck-egg', 'Duck egg', '#b9cdc6'], ['paint-green-smoke', 'Green smoke', '#6f7a63'],
    ['paint-card-room', 'Card-room green', '#6d7359'], ['paint-midnight-green', 'Midnight green', '#2d3f3a'], ['paint-hague-blue', 'Hague blue', '#2e3e4c'],
    ['paint-hale-navy', 'Hale navy', '#3c4452'], ['paint-stiffkey', 'Stiffkey blue', '#3f4d63'], ['paint-powder-blue', 'Powder blue', '#c9d6df'],
    ['paint-setting-plaster', 'Setting plaster', '#dcb8a5'], ['paint-sulking-pink', 'Sulking-room pink', '#b08b85'], ['paint-coral', 'Soft coral', '#e08e79'],
    ['paint-rust', 'Rust', '#9c4f36'], ['paint-ochre', 'Ochre', '#c49a44'], ['paint-india-yellow', 'India yellow', '#c89233'],
    ['paint-butter', 'Butter yellow', '#f0dfa8'], ['paint-plum', 'Plum', '#6a4d5a'], ['paint-aubergine', 'Aubergine', '#4a3440'],
    ['paint-tricorn', 'Tricorn black', '#2b2b2b'], ['paint-slate', 'Slate grey', '#6b7078'], ['paint-taupe', 'Taupe', '#9d8f80'],
  ].forEach(([id, n, c]) => paint(id, n, c));

  // ---------- wood & laminate floors ----------
  const planks = (id, name, color, grout, w = 20, l = 160, extra = {}, o = {}) =>
    M(id, name, ['floor', 'wood'], 'planks', { tileW: w, tileH: l, grout: 0.6, groutColor: grout, colors: [color], variation: 0.08, surface: 'wood', ...extra }, { rough: 0.55, ...o });
  planks('cherry-planks', 'Cherry planks', '#9a5a3c', '#3c2014');
  planks('maple-planks', 'Maple planks', '#e3c89c', '#a08864', 16, 140);
  planks('bamboo-strand', 'Strand bamboo', '#b98d5a', '#6b4c2c', 14, 180, { variation: 0.05 });
  planks('reclaimed-pine', 'Reclaimed pine', '#b88a5c', '#4a3422', 18, 120, { colors: ['#b88a5c', '#a57a4f', '#c89b6d', '#8f6a45'], mix: 'random', variation: 0.12 }, { rough: 0.8 });
  planks('white-oak-wide', 'White oak wide plank', '#d6bf9d', '#8a7658', 30, 240, { variation: 0.05 });
  planks('ebony-oak', 'Ebony-stained oak', '#3a2c24', '#15100c', 20, 180);
  planks('whitewash-oak', 'Whitewashed oak', '#e4dccd', '#a69c8a', 22, 180, { variation: 0.05 });
  planks('hickory-planks', 'Hickory rustic', '#a7784d', '#4d3520', 18, 150, { colors: ['#b8875a', '#8e6441', '#c9a07a'], mix: 'random', variation: 0.14 });
  planks('laminate-grey', 'Grey laminate', '#a9a39a', '#6d6860', 19, 128, { variation: 0.04 }, { rough: 0.45 });
  planks('wood-look-porcelain', 'Wood-look porcelain 20×120', '#b0906c', '#7a6550', 20, 120, { grout: 2, variation: 0.06 }, { rough: 0.4 });
  M('oak-herringbone-grey', 'Grey oak herringbone', ['floor', 'wood'], 'herringbone', { tileW: 60, tileH: 12, grout: 0.6, groutColor: '#5e5850', colors: ['#a8a093'], variation: 0.1, surface: 'wood' }, { rough: 0.55 });
  M('oak-herringbone-large', 'Oak herringbone XL (90 cm)', ['floor', 'wood'], 'herringbone', { tileW: 90, tileH: 15, grout: 0.6, groutColor: '#6b5236', colors: ['#c49a6c'], variation: 0.09, surface: 'wood' }, { rough: 0.5 });
  M('oak-chevron-light', 'Light oak chevron', ['floor', 'wood'], 'chevron', { tileW: 60, tileH: 12, grout: 0.5, groutColor: '#8d7a5c', colors: ['#dcc4a0'], variation: 0.08, surface: 'wood' }, { rough: 0.55 });
  M('walnut-chevron', 'Walnut chevron', ['floor', 'wood'], 'chevron', { tileW: 60, tileH: 12, grout: 0.5, groutColor: '#2b1d12', colors: ['#6e4a30'], variation: 0.1, surface: 'wood' }, { rough: 0.5 });
  M('cork-floor', 'Cork', ['floor', 'wall'], 'grid', { tileW: 30, tileH: 30, grout: 0.5, groutColor: '#8e6a44', colors: ['#bf9464'], variation: 0.05, surface: 'terrazzo', chipColors: ['#8e6a44', '#d9b287', '#a47b52'] }, { rough: 0.9 });

  // ---------- carpet ----------
  const carpet = (id, name, color, surface = 'carpet') => M(id, name, ['floor', 'carpet'], 'slab', { tileW: 40, tileH: 40, colors: [color], surface, grain: 0.03 }, { rough: 1 });
  carpet('carpet-beige', 'Carpet – oatmeal', '#cbbba3');
  carpet('carpet-greige', 'Carpet – greige', '#b3aa9c');
  carpet('carpet-grey', 'Carpet – dove grey', '#a4a4a2');
  carpet('carpet-charcoal', 'Carpet – charcoal', '#4c4d50');
  carpet('carpet-navy', 'Carpet – navy', '#2f3a52');
  carpet('carpet-sage', 'Carpet – sage', '#8e9b83');
  carpet('carpet-cream', 'Carpet – cream plush', '#e7ddcb');
  carpet('carpet-berber', 'Berber loop – natural', '#c2b196', 'loop');
  carpet('carpet-berber-grey', 'Berber loop – grey', '#9a9893', 'loop');
  carpet('sisal-floor', 'Sisal', '#bfa27a', 'jute');

  // ---------- stone & tile floors ----------
  M('limestone', 'Limestone 60×60', ['floor'], 'grid', { tileW: 60, tileH: 60, grout: 1.5, groutColor: '#cbbfa8', colors: ['#e3d9c6', '#dcd1bd'], mix: 'random', variation: 0.03, surface: 'stone' }, { rough: 0.55 });
  M('basalt', 'Basalt 60×30', ['floor', 'tile'], 'brick', { tileW: 60, tileH: 30, grout: 2, offset: 0.5, groutColor: '#26272a', colors: ['#44474b', '#3c3f43'], mix: 'random', surface: 'concrete' }, { rough: 0.7 });
  M('granite-floor', 'Granite 60×60', ['floor'], 'grid', { tileW: 60, tileH: 60, grout: 1.5, groutColor: '#8a8886', colors: ['#9e9c99'], surface: 'speckle', chipColors: ['#3a3a3a', '#e0ddd7', '#6d625b'], density: 2 }, { rough: 0.3 });
  M('calacatta-120', 'Calacatta 120×120', ['floor', 'tile'], 'grid', { tileW: 120, tileH: 120, grout: 1, groutColor: '#e1ded8', colors: ['#f4f1ea'], surface: 'marble', veinColor: '#9c8157' }, { rough: 0.15 });
  M('verde-marble-tiles', 'Verde marble 30×30', ['floor', 'tile'], 'grid', { tileW: 30, tileH: 30, grout: 1.5, groutColor: '#2b3a33', colors: ['#2f4a3f'], surface: 'marble', veinColor: '#d9e3dc' }, { rough: 0.2 });
  M('cotto-antico', 'Cotto antico 30×30', ['floor'], 'grid', { tileW: 30, tileH: 30, grout: 6, groutColor: '#b3a28e', colors: ['#b56e4b', '#c07b55', '#a9633f', '#c68660'], mix: 'random', variation: 0.1, surface: 'concrete' }, { rough: 0.9 });
  M('quarry-red', 'Quarry tile 15×15', ['floor'], 'grid', { tileW: 15, tileH: 15, grout: 5, groutColor: '#8c8378', colors: ['#9b4a36', '#8d4230', '#a65540'], mix: 'random', variation: 0.08 }, { rough: 0.8 });
  M('terrazzo-dark', 'Terrazzo charcoal', ['floor', 'tile', 'counter'], 'slab', { tileW: 100, tileH: 100, colors: ['#3d3e41'], surface: 'terrazzo', chipColors: ['#e8e4dc', '#9a9a9a', '#b08b64', '#6c7b86'] }, { rough: 0.3 });
  M('terrazzo-green', 'Terrazzo sage', ['floor', 'tile', 'counter'], 'slab', { tileW: 100, tileH: 100, colors: ['#c9d1c1'], surface: 'terrazzo', chipColors: ['#5e7a5d', '#f3f1ea', '#8a9a88', '#b9a27c'] }, { rough: 0.35 });
  M('pebble-mosaic', 'River pebble mosaic', ['floor', 'tile'], 'penny', { tileW: 3.5, grout: 3, groutColor: '#8a847a', colors: ['#b8ada0', '#8f877c', '#cfc6b8', '#6f6a63'], mix: 'random' }, { rough: 0.8 });
  M('encaustic-cross', 'Cement tile – cross', ['floor', 'tile'], 'motif', { tileW: 20, grout: 1.5, groutColor: '#cdc7bc', colors: ['#ebe5d9', '#3d5a73', '#d9a55a'], motif: 'cross' }, { rough: 0.75 });
  M('encaustic-circles', 'Cement tile – circles', ['floor', 'tile'], 'motif', { tileW: 20, grout: 1.5, groutColor: '#cdc7bc', colors: ['#efe9dd', '#2f4f4a', '#c98b5d'], motif: 'circles' }, { rough: 0.75 });
  M('hex-grey-matte', 'Hexagon grey matt 20 cm', ['floor', 'tile'], 'hex', { tileW: 20, grout: 2, groutColor: '#8b8a86', colors: ['#b9b7b1', '#aeaca6', '#c3c1bb'], mix: 'random', surface: 'concrete' }, { rough: 0.7 });
  M('hex-sage', 'Hexagon sage 10 cm', ['floor', 'tile'], 'hex', { tileW: 10, grout: 2, groutColor: '#d6d4cb', colors: ['#9aab93', '#a3b39b', '#8fa089'], mix: 'random', variation: 0.06, surface: 'zellige' }, { rough: 0.2 });
  M('checker-terracotta', 'Checker terracotta & cream', ['floor'], 'checker', { tileW: 20, grout: 2, groutColor: '#b9a994', colors: ['#ece2cf', '#b8654a'], variation: 0.05 }, { rough: 0.6 });
  M('checker-green', 'Checker green & white', ['floor'], 'checker', { tileW: 15, grout: 1.5, groutColor: '#b9b9b2', colors: ['#f1efe9', '#3e5a48'], variation: 0.03 }, { rough: 0.35 });
  M('epoxy-grey', 'Epoxy resin floor', ['floor'], 'slab', { tileW: 200, tileH: 200, colors: ['#b4b6b8'], surface: 'concrete' }, { rough: 0.15 });

  // ---------- wall tiles ----------
  const subway = (id, name, color, grout = '#d4d2cc', o = {}) => M(id, name, ['tile'], 'brick', { tileW: 15, tileH: 7.5, grout: 2, groutColor: grout, colors: [color], variation: 0.03, ...o }, { rough: 0.12 });
  subway('subway-sage', 'Subway sage gloss', '#a6b49c');
  subway('subway-navy', 'Subway navy gloss', '#2f3d5a', '#d8d6d0');
  subway('subway-black', 'Subway black', '#1f1f21', '#bdbdbd');
  subway('subway-blush', 'Subway blush', '#e2b7ab');
  subway('subway-cream', 'Subway cream crackle', '#efe6d2', '#d2c8b4', { surface: 'zellige', variation: 0.05 });
  subway('subway-teal', 'Subway teal', '#2c6e6d');
  M('subway-long-white', 'Long subway 7.5×30 white', ['tile'], 'brick', { tileW: 30, tileH: 7.5, grout: 2, offset: 0.5, groutColor: '#d2d0cb', colors: ['#f5f4f0'] }, { rough: 0.15 });
  M('stack-white-vertical', 'Vertical stack 7.5×30 white', ['tile'], 'grid', { tileW: 7.5, tileH: 30, grout: 2, groutColor: '#d5d4cf', colors: ['#f6f5f1'] }, { rough: 0.12 });
  M('zellige-terracotta', 'Zellige terracotta', ['tile'], 'grid', { tileW: 10, tileH: 10, grout: 1.5, groutColor: '#dcd0c1', colors: ['#c0714f', '#b6664a', '#c97d59'], mix: 'random', variation: 0.1, surface: 'zellige' }, { rough: 0.08 });
  M('zellige-black', 'Zellige black', ['tile'], 'grid', { tileW: 10, tileH: 10, grout: 1.5, groutColor: '#9a9a96', colors: ['#252527', '#2e2e31', '#1e1e20'], mix: 'random', variation: 0.1, surface: 'zellige' }, { rough: 0.06 });
  M('zellige-mustard', 'Zellige mustard', ['tile'], 'grid', { tileW: 10, tileH: 10, grout: 1.5, groutColor: '#ddd3be', colors: ['#c9a03f', '#d2aa4b', '#bd9535'], mix: 'random', variation: 0.1, surface: 'zellige' }, { rough: 0.08 });
  M('fish-white', 'Fish scale white', ['tile'], 'fishscale', { tileW: 10, grout: 1.5, groutColor: '#d7d4cc', colors: ['#f4f2ec', '#ece8df'], mix: 'random', surface: 'zellige' }, { rough: 0.1 });
  M('fish-pink', 'Fish scale blush', ['tile'], 'fishscale', { tileW: 10, grout: 1.5, groutColor: '#e4d9d2', colors: ['#dfaea0', '#e6b9ac'], mix: 'random', surface: 'zellige' }, { rough: 0.1 });
  M('chevron-white', 'Ceramic chevron white', ['tile'], 'chevron', { tileW: 20, tileH: 5, grout: 1.5, groutColor: '#d1d0ca', colors: ['#f4f3ef'] }, { rough: 0.15 });
  M('herringbone-green', 'Herringbone green gloss', ['tile'], 'herringbone', { tileW: 20, tileH: 5, grout: 1.5, groutColor: '#cfd3cb', colors: ['#4d7a5d', '#56866a'], mix: 'random', surface: 'zellige' }, { rough: 0.1 });
  M('mosaic-marble-hex-grey', 'Hex mosaic Carrara & grey', ['tile', 'floor'], 'hex', { tileW: 3, grout: 1, groutColor: '#a9a9a9', colors: ['#ececea', '#ececea', '#8e9194'], mix: 'random', surface: 'marble', veinColor: '#9a9ea3' }, { rough: 0.2 });
  M('mosaic-green-glass', 'Glass mosaic green mix', ['tile'], 'grid', { tileW: 2.5, tileH: 2.5, grout: 1.5, groutColor: '#e4e4df', colors: ['#5f8f73', '#7aa98c', '#467660', '#9cc2ab'], mix: 'random' }, { rough: 0.06 });
  M('square-sage-10', 'Square sage 10×10', ['tile'], 'grid', { tileW: 10, tileH: 10, grout: 2, groutColor: '#d7d7cf', colors: ['#aab89f'] }, { rough: 0.15 });
  M('square-grid-black-grout', 'White 10×10, black grout', ['tile'], 'grid', { tileW: 10, tileH: 10, grout: 2.5, groutColor: '#2a2a2a', colors: ['#f5f5f2'] }, { rough: 0.15 });
  M('porcelain-60x120-marble', 'Marble-look 60×120', ['tile', 'floor'], 'brick', { tileW: 120, tileH: 60, grout: 1.5, offset: 0.5, groutColor: '#dcdad4', colors: ['#f1efe9'], surface: 'marble', veinColor: '#a3a6aa' }, { rough: 0.2 });

  // ---------- wall finishes ----------
  M('venetian-plaster', 'Venetian plaster – bone', ['wall', 'ceiling'], 'slab', { tileW: 150, tileH: 150, colors: ['#e3dccf'], surface: 'plaster', grain: 0.01 }, { rough: 0.35 });
  M('venetian-plaster-clay', 'Venetian plaster – clay', ['wall'], 'slab', { tileW: 150, tileH: 150, colors: ['#c79a7e'], surface: 'plaster', grain: 0.01 }, { rough: 0.35 });
  M('venetian-plaster-green', 'Venetian plaster – olive', ['wall'], 'slab', { tileW: 150, tileH: 150, colors: ['#8a8c6b'], surface: 'plaster', grain: 0.01 }, { rough: 0.35 });
  M('tadelakt', 'Tadelakt (bathroom plaster)', ['wall', 'tile'], 'slab', { tileW: 150, tileH: 150, colors: ['#d7c6ae'], surface: 'plaster', grain: 0.01 }, { rough: 0.25 });
  M('fluted-oak', 'Fluted oak panelling', ['wall', 'cabinet'], 'grid', { tileW: 3, tileH: 240, grout: 0, colors: ['#bf9467'], surface: 'fluted' }, { rough: 0.55 });
  M('fluted-walnut', 'Fluted walnut panelling', ['wall', 'cabinet'], 'grid', { tileW: 3, tileH: 240, grout: 0, colors: ['#6e4a30'], surface: 'fluted' }, { rough: 0.5 });
  M('fluted-white', 'Fluted white panels', ['wall', 'cabinet'], 'grid', { tileW: 4, tileH: 240, grout: 0, colors: ['#f0eee8'], surface: 'fluted' }, { rough: 0.6 });
  M('fluted-sage', 'Fluted sage panels', ['wall', 'cabinet'], 'grid', { tileW: 4, tileH: 240, grout: 0, colors: ['#98a68f'], surface: 'fluted' }, { rough: 0.6 });
  M('shaker-panels', 'Shaker panelling white', ['wall'], 'grid', { tileW: 50, tileH: 70, grout: 90, groutColor: '#f7f6f1', colors: ['#ecebe5'] }, { rough: 0.55, bump: 2 });
  M('shaker-panels-green', 'Shaker panelling green', ['wall'], 'grid', { tileW: 50, tileH: 70, grout: 90, groutColor: '#4d5f51', colors: ['#465747'] }, { rough: 0.55, bump: 2 });
  M('grasscloth-natural', 'Grasscloth natural', ['wall'], 'slab', { tileW: 91, tileH: 100, colors: ['#c9b28a'], surface: 'grasscloth' }, { rough: 0.95 });
  M('grasscloth-blue', 'Grasscloth indigo', ['wall'], 'slab', { tileW: 91, tileH: 100, colors: ['#3b4d68'], surface: 'grasscloth' }, { rough: 0.95 });
  M('wallpaper-herringbone', 'Wallpaper herringbone', ['wall'], 'herringbone', { tileW: 12, tileH: 3, grout: 2, groutColor: '#f2eee6', colors: ['#d8cfbf'] }, { rough: 0.85, bump: 0 });
  M('wallpaper-checks', 'Wallpaper small check', ['wall'], 'plaid', { tileW: 6, colors: ['#f1ece2', '#b9a88d', '#b9a88d', '#b9a88d'] }, { rough: 0.85 });
  M('wallpaper-arches', 'Wallpaper arches', ['wall'], 'fishscale', { tileW: 18, grout: 0, groutColor: '#e8dfd0', colors: ['#e8dfd0', '#c78f6d'], surface: 'deco' }, { rough: 0.85 });
  M('wallpaper-botanical-dark', 'Wallpaper botanical dark', ['wall'], 'motif', { tileW: 35, grout: 0, colors: ['#1f2a26', '#44614a', '#7d9a6a'], motif: 'leaf' }, { rough: 0.85 });
  M('wallpaper-stripe-pink', 'Wallpaper candy stripe', ['wall'], 'stripes', { tileW: 5, colors: ['#f3e6e1', '#e0b8ad'] }, { rough: 0.85 });
  M('wood-panel-vertical', 'Vertical oak cladding', ['wall', 'ceiling'], 'planks', { tileW: 12, tileH: 240, grout: 3, groutColor: '#5e4630', colors: ['#bf9467', '#b0865a', '#c9a077'], mix: 'random', surface: 'wood' }, { rough: 0.6 });
  M('acoustic-felt', 'Acoustic slat panel', ['wall', 'ceiling'], 'grid', { tileW: 2.7, tileH: 240, grout: 13, groutColor: '#1c1c1d', colors: ['#6d4d33'], surface: 'wood' }, { rough: 0.7, bump: 2 });
  M('brick-grey', 'Grey brick', ['wall'], 'brick', { tileW: 21.5, tileH: 6.5, grout: 10, offset: 0.5, groutColor: '#8f8c86', colors: ['#6c6d70', '#77787b', '#5f6063'], mix: 'random', variation: 0.08, surface: 'brick' }, { rough: 0.95, bump: 1.2 });
  M('brick-painted-black', 'Painted black brick', ['wall'], 'brick', { tileW: 21.5, tileH: 6.5, grout: 10, offset: 0.5, groutColor: '#1d1d1e', colors: ['#2a2a2c'], variation: 0.05, surface: 'brick' }, { rough: 0.9, bump: 1.2 });
  M('stone-limestone-wall', 'Limestone cladding', ['wall'], 'brick', { tileW: 60, tileH: 20, grout: 4, offset: 0.33, groutColor: '#c4b8a3', colors: ['#dfd4c0', '#d4c8b2', '#e6dccb'], mix: 'random', surface: 'stone' }, { rough: 0.85, bump: 1 });

  // ---------- countertops ----------
  M('ct-taj-mahal', 'Taj Mahal quartzite', ['counter'], 'slab', { tileW: 140, tileH: 140, colors: ['#e9dfcf'], surface: 'marble', veinColor: '#b59a74' }, { rough: 0.2 });
  M('ct-statuario', 'Statuario marble', ['counter'], 'slab', { tileW: 140, tileH: 140, colors: ['#f5f5f3'], surface: 'marble', veinColor: '#6e7378' }, { rough: 0.15 });
  M('ct-nero', 'Nero Marquina', ['counter'], 'slab', { tileW: 120, tileH: 120, colors: ['#1c1c1e'], surface: 'marble', veinColor: '#e4e4e4' }, { rough: 0.15 });
  M('ct-travertine', 'Honed travertine', ['counter'], 'slab', { tileW: 120, tileH: 120, colors: ['#dcc9aa'], surface: 'stone' }, { rough: 0.5 });
  M('ct-walnut-block', 'Walnut butcher block', ['counter', 'wood'], 'planks', { tileW: 4, tileH: 100, grout: 0.3, groutColor: '#2b1d12', colors: ['#6e4a30', '#5d3d26', '#7a5538'], mix: 'random', variation: 0.08, surface: 'wood' }, { rough: 0.5 });
  M('ct-laminate-white', 'White laminate', ['counter'], 'solid', { colors: ['#f2f1ee'], grain: 0.008 }, { rough: 0.4 });
  M('ct-dekton-dark', 'Sintered stone – dark', ['counter'], 'slab', { tileW: 120, tileH: 120, colors: ['#3b3b3d'], surface: 'concrete' }, { rough: 0.45 });
  M('ct-quartz-grey', 'Grey quartz', ['counter'], 'slab', { tileW: 80, tileH: 80, colors: ['#b7b6b3'], surface: 'speckle', chipColors: ['#9a9996', '#d4d3cf', '#7d7c79'], density: 1 }, { rough: 0.2 });
  M('ct-quartz-calacatta', 'Quartz – Calacatta look', ['counter'], 'slab', { tileW: 140, tileH: 140, colors: ['#f6f5f2'], surface: 'marble', veinColor: '#b2a58e' }, { rough: 0.1 });
  M('ct-blue-granite', 'Blue pearl granite', ['counter'], 'slab', { tileW: 80, tileH: 80, colors: ['#3e4552'], surface: 'speckle', chipColors: ['#7c8aa6', '#1d2129', '#a8b4c7'], density: 2 }, { rough: 0.15 });
  M('ct-zinc', 'Zinc', ['counter', 'metal'], 'slab', { tileW: 60, tileH: 60, colors: ['#9ea3a6'], surface: 'concrete' }, { rough: 0.45, metal: 0.8 });

  // ---------- cabinet fronts ----------
  const cab = (id, name, color, rough = 0.5) => M(id, name, ['cabinet'], 'solid', { colors: [color], grain: 0.01 }, { rough });
  cab('cab-olive', 'Olive', '#6f7250');
  cab('cab-dusty-blue', 'Dusty blue', '#7d93a6');
  cab('cab-burgundy', 'Burgundy', '#6b2f36');
  cab('cab-mustard', 'Mustard', '#c49a3c');
  cab('cab-cream', 'Cream', '#ebe3d2');
  cab('cab-taupe', 'Taupe', '#9d9082');
  cab('cab-black-gloss', 'Black gloss', '#1c1c1e', 0.08);
  cab('cab-stone-grey', 'Stone grey', '#a9a59c');
  M('wood-ash', 'Ash veneer', ['cabinet', 'wood'], 'planks', { tileW: 25, tileH: 240, grout: 0, colors: ['#d8c4a2'], variation: 0.04, surface: 'wood' }, { rough: 0.55 });
  M('wood-cherry', 'Cherry veneer', ['cabinet', 'wood'], 'planks', { tileW: 25, tileH: 240, grout: 0, colors: ['#94543a'], variation: 0.06, surface: 'wood' }, { rough: 0.5 });
  M('wood-smoked-oak', 'Smoked oak veneer', ['cabinet', 'wood'], 'planks', { tileW: 25, tileH: 240, grout: 0, colors: ['#6f5543'], variation: 0.05, surface: 'wood' }, { rough: 0.55 });
  M('wood-whitewash', 'Whitewashed oak veneer', ['cabinet', 'wood'], 'planks', { tileW: 25, tileH: 240, grout: 0, colors: ['#e2d9c8'], variation: 0.04, surface: 'wood' }, { rough: 0.6 });

  // ---------- fabrics ----------
  const fab = (id, name, color, surface = 'fabric', rough = 0.95) => M(id, name, ['fabric'], 'slab', { tileW: 20, tileH: 20, colors: [color], surface, grain: 0.02 }, { rough });
  fab('fab-rose-velvet', 'Rose velvet', '#c98f8c', 'fabric', 0.7);
  fab('fab-ochre-velvet', 'Ochre velvet', '#c08a2e', 'fabric', 0.7);
  fab('fab-teal-velvet', 'Teal velvet', '#1f5c63', 'fabric', 0.7);
  fab('fab-burgundy-velvet', 'Burgundy velvet', '#6a2430', 'fabric', 0.7);
  fab('fab-olive-velvet', 'Olive velvet', '#6d6b3f', 'fabric', 0.7);
  fab('fab-lilac', 'Lilac', '#b6a7c6');
  fab('fab-cream-wool', 'Cream wool', '#e8dfcd', 'boucle');
  fab('fab-grey-wool', 'Grey wool', '#9b9a96', 'boucle');
  fab('fab-caramel-boucle', 'Caramel bouclé', '#b88b5e', 'boucle');
  fab('fab-linen-white', 'White linen', '#f0ede5');
  fab('fab-linen-charcoal', 'Charcoal linen', '#4a4b4d');
  fab('fab-leather-tan', 'Tan leather', '#a86d3f', 'paint', 0.45);
  fab('fab-leather-brown', 'Dark brown leather', '#4e3222', 'paint', 0.45);
  fab('fab-leather-white', 'Off-white leather', '#ece7dd', 'paint', 0.45);
  M('fab-herringbone-tweed', 'Herringbone tweed', ['fabric'], 'herringbone', { tileW: 1.6, tileH: 0.4, grout: 0.5, groutColor: '#5d5a55', colors: ['#8d8880', '#9b968d'], mix: 'random' }, { rough: 0.95, bump: 0.3 });
  M('fab-houndstooth', 'Houndstooth check', ['fabric'], 'checker', { tileW: 0.6, grout: 0, colors: ['#e9e4da', '#2d2d2f'] }, { rough: 0.95 });
  M('fab-stripe-green', 'Awning stripe green', ['fabric'], 'stripes', { tileW: 3, colors: ['#f2efe6', '#4f6b52'] }, { rough: 0.95 });
  M('fab-stripe-rust', 'Awning stripe rust', ['fabric'], 'stripes', { tileW: 3, colors: ['#f2efe6', '#b35c3c'] }, { rough: 0.95 });
  M('fab-tartan-blue', 'Tartan blue', ['fabric'], 'plaid', { tileW: 14, colors: ['#2e3f5c', '#1b2537', '#6d86a8', '#c9b36b'] }, { rough: 0.95 });

  // ---------- rugs ----------
  M('rug-persian-red', 'Persian-style red', ['rug'], 'motif', { tileW: 25, grout: 0, colors: ['#8e2f2a', '#2c3450', '#d9b47a', '#e6d6b8'], motif: 'star' }, { rough: 1 });
  M('rug-persian-blue', 'Persian-style blue', ['rug'], 'motif', { tileW: 25, grout: 0, colors: ['#27344f', '#9a3b33', '#d3b27a', '#e9dcc1'], motif: 'ogee' }, { rough: 1 });
  M('rug-moroccan-grey', 'Moroccan diamond grey', ['rug'], 'motif', { tileW: 30, grout: 0, colors: ['#e2dfd8', '#4b4b4d', '#4b4b4d'], motif: 'trellis' }, { rough: 1 });
  M('rug-checker', 'Checkerboard rug', ['rug'], 'checker', { tileW: 25, grout: 0, colors: ['#ede6d7', '#b89c7a'] }, { rough: 1 });
  M('rug-shag-cream', 'Shag cream', ['rug'], 'slab', { tileW: 20, tileH: 20, colors: ['#ece3d2'], surface: 'boucle' }, { rough: 1 });
  M('rug-dhurrie', 'Striped dhurrie', ['rug'], 'stripes', { tileW: 8, colors: ['#e9e1cf', '#3e5a74', '#e9e1cf', '#c4704e', '#e9e1cf', '#e1b453'], widths: [10, 3, 3, 3, 3, 2] }, { rough: 1 });
  M('rug-sage-wool', 'Sage wool rug', ['rug'], 'slab', { tileW: 30, tileH: 30, colors: ['#9aa68e'], surface: 'loop' }, { rough: 1 });
  M('rug-charcoal-loop', 'Charcoal loop rug', ['rug'], 'slab', { tileW: 30, tileH: 30, colors: ['#4a4a4c'], surface: 'loop' }, { rough: 1 });

  // ---------- metals & glass ----------
  M('metal-gunmetal', 'Gunmetal', ['metal'], 'slab', { tileW: 30, tileH: 30, colors: ['#5a5d61'], surface: 'metal' }, { rough: 0.35, metal: 0.9 });
  M('metal-bronze', 'Antique bronze', ['metal'], 'slab', { tileW: 30, tileH: 30, colors: ['#7a5a3a'], surface: 'metal' }, { rough: 0.4, metal: 1 });
  M('metal-gold', 'Polished gold', ['metal'], 'solid', { colors: ['#d8b25e'], grain: 0 }, { rough: 0.12, metal: 1 });
  M('metal-nickel', 'Brushed nickel', ['metal'], 'slab', { tileW: 30, tileH: 30, colors: ['#b3ada4'], surface: 'metal' }, { rough: 0.3, metal: 1 });
  M('metal-white', 'White powder-coat', ['metal'], 'solid', { colors: ['#eeeeec'], grain: 0.01 }, { rough: 0.45, metal: 0.2 });
  M('glass-bronze', 'Bronze tinted glass', ['ceramic', 'misc'], 'solid', { colors: ['#b7926b'], grain: 0 }, { rough: 0.02, kind: 'glass' });
  M('glass-reeded', 'Reeded glass', ['ceramic', 'misc'], 'solid', { colors: ['#e4eeee'], grain: 0 }, { rough: 0.2, kind: 'frosted' });
  M('ceramic-sage', 'Sage ceramic', ['ceramic'], 'solid', { colors: ['#a7b39c'], grain: 0.01 }, { rough: 0.25 });
  M('ceramic-terracotta', 'Terracotta pot', ['ceramic'], 'slab', { tileW: 30, tileH: 30, colors: ['#b8674a'], surface: 'concrete' }, { rough: 0.85 });
  M('ceramic-concrete', 'Concrete basin', ['ceramic'], 'slab', { tileW: 40, tileH: 40, colors: ['#a3a09a'], surface: 'concrete' }, { rough: 0.6 });

  // ---------- ceilings ----------
  M('ceiling-wood-battens', 'Wood batten ceiling', ['ceiling'], 'grid', { tileW: 4, tileH: 240, grout: 20, groutColor: '#2a241e', colors: ['#c49a6c'], surface: 'wood' }, { rough: 0.6, bump: 1.5 });
  M('ceiling-coffer', 'Coffered ceiling', ['ceiling'], 'grid', { tileW: 80, tileH: 80, grout: 120, groutColor: '#fbfbf9', colors: ['#eeeeea'] }, { rough: 0.8, bump: 2.5 });
  M('ceiling-tongue-groove', 'Tongue & groove white', ['ceiling', 'wall'], 'grid', { tileW: 10, tileH: 240, grout: 3, groutColor: '#cfcdc6', colors: ['#f4f3ee'] }, { rough: 0.6, bump: 1 });
}
