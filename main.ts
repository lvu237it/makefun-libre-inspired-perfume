import fs from 'node:fs';

const text = `Libre-Inspired DIY Perfume (10 ml roll-on)
Carrier: jojoba oil 8.2 g.
Top (bright): mandarin EO 0.35 g, petitgrain EO 0.15 g, blackcurrant bud absolute (10% in jojoba) 0.20 g, lavender EO 0.10 g.
Heart (floral): orange blossom absolute (10%) 0.35 g, jasmine absolute (10%) 0.30 g, lavender EO 0.10 g.
Base (warm): Madagascar vanilla tincture (10%) 0.45 g, cedarwood atlas EO 0.20 g, ambrette/musk note (IFF Ambrettolide 10%) 0.30 g.
Total aroma: 2.5 g. Mix base->heart->top, add carrier, cap, rest 48 h (best 1 week). Shake gently before use. Patch test first; adjust vanilla +0.05 g for sweeter warmth.`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');
