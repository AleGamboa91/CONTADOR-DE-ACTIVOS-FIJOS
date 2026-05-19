import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf8');

const rules = [
  // Main container
  [/bg-\[\#09090b\]/g, 'bg-[#f4f5f7]'], // Base lighter gray for executive feel
  [/selection:bg-amber-500\/20/g, 'selection:bg-[#FFD100]/30'],
  [/selection:text-amber-200/g, 'selection:text-black'],

  // Grays and Panels
  [/bg-white\/\[0\.02\]/g, 'bg-white'],
  [/bg-white\/\[0\.01\]/g, 'bg-white'],
  [/bg-black\/20/g, 'bg-[#fafafa]'],
  [/bg-neutral-900/g, 'bg-white'],
  [/bg-neutral-950/g, 'bg-[#f4f5f7]'],
  [/bg-white\/5/g, 'bg-gray-100'],
  [/bg-white\/10/g, 'bg-gray-200'],

  // Borders
  [/border-white\/\[0\.05\]/g, 'border-gray-200'],
  [/border-white\/\[0\.04\]/g, 'border-gray-200'],
  [/border-white\/\[0\.03\]/g, 'border-gray-200'],
  [/border-white\/\[0\.02\]/g, 'border-gray-100'],
  [/border-white\/10/g, 'border-gray-300'],
  [/border-white\/5/g, 'border-gray-200'],

  // Text colors
  [/text-white/g, 'text-black'],
  [/text-neutral-100/g, 'text-black'],
  [/text-neutral-200/g, 'text-gray-900'],
  [/text-neutral-300/g, 'text-gray-700'],
  [/text-neutral-400/g, 'text-gray-500'],
  [/text-neutral-500/g, 'text-gray-400'],
  [/text-amber-50/g, 'text-black'],

  // Protexa Yellow accents
  [/text-amber-500\/80/g, 'text-[#997E00]'], // darker yellow-gold for text readability 
  [/text-amber-500\/90/g, 'text-[#997E00]'],
  [/text-amber-500/g, 'text-[#997E00]'], 
  [/text-amber-400/g, 'text-[#997E00]'],
  
  [/bg-amber-500\/10/g, 'bg-[#FFD100]/15'],
  [/bg-amber-500\/5/g, 'bg-[#FFD100]/5'],
  [/bg-amber-500\/20/g, 'bg-[#FFD100]/25'],
  [/bg-amber-500/g, 'bg-[#FFD100]'],
  
  [/border-amber-500\/30/g, 'border-[#FFD100]/40'],
  [/border-amber-500\/20/g, 'border-[#FFD100]/30'],
  [/border-amber-500\/10/g, 'border-[#FFD100]/20'],

  // Specific replacements for executive polish
  [/shadow-2xl shadow-black\/40/g, 'shadow-[0_8px_30px_rgb(0,0,0,0.06)]'],
  [/shadow-inner/g, 'shadow-sm'],
  [/shadow-\[0_0_8px_rgba\(245,158,11,0\.5\)\]/g, ''],
  [/shadow-\[0_0_15px_rgba\(245,158,11,0\.15\)\]/g, 'shadow-md border-[#FFD100] ring-2 ring-[#FFD100]'],
  [/shadow-\[0_0_8px_currentColor\]/g, ''],
  [/bg-gradient-to-r from-transparent via-amber-500\/50 to-transparent/g, 'bg-gradient-to-r from-transparent via-[#FFD100] to-transparent opacity-60'],
  [/bg-gradient-to-br from-amber-500\/5 to-transparent pointer-events-none/g, 'hidden'],
  [/blur-3xl/g, 'hidden'],
  [/blur-\[100px\]/g, 'hidden'],

  // Fix specific contrasted elements
  [/text-\[\#09090b\]/g, 'text-black'],
  
  // Status markers
  [/text-emerald-500/g, 'text-emerald-700'],
  [/text-emerald-400/g, 'text-emerald-700'],
  [/bg-emerald-500\/10/g, 'bg-emerald-50'],
  [/border-emerald-500\/20/g, 'border-emerald-200'],
  [/bg-emerald-500/g, 'bg-emerald-600'],

  [/text-red-400/g, 'text-red-700'],
  [/text-red-500/g, 'text-red-700'],
  [/bg-red-500\/10/g, 'bg-red-50'],
  [/border-red-500\/20/g, 'border-red-200'],

  [/text-blue-400/g, 'text-blue-700'],
  [/bg-blue-500\/10/g, 'bg-blue-50'],
  [/border-blue-500\/20/g, 'border-blue-200'],
  
  // Dividers
  [/divide-white\/\[0\.05\]/g, 'divide-gray-100']
];

rules.forEach(([regex, replacement]) => {
  code = code.replace(regex, replacement);
});

fs.writeFileSync('src/App.tsx', code);
