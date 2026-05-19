import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(/shadow-amber-500\/5/g, 'shadow-[#FFD100]/20');
code = code.replace(/shadow-amber-500\/20/g, 'shadow-[#FFD100]/40');
code = code.replace(/ring-amber-500\/20/g, 'ring-[#FFD100]/30');
code = code.replace(/border-amber-400\/20/g, 'border-[#FFD100]/30');
code = code.replace(/border-amber-400/g, 'border-[#FFD100]');
code = code.replace(/bg-amber-400\/10/g, 'bg-[#FFD100]/15');
code = code.replace(/bg-amber-400/g, 'bg-[#FFD100]');
code = code.replace(/border-l-amber-500\/50/g, 'border-l-[#FFD100]/60');

fs.writeFileSync('src/App.tsx', code);
