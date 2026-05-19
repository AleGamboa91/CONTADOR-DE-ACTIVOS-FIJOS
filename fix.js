import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Fix the typo text-black0 -> text-[#997E00] 
code = code.replace(/text-black0\/80/g, 'text-[#997E00]');
code = code.replace(/text-black0\/90/g, 'text-[#997E00]');
code = code.replace(/text-black0/g, 'text-[#997E00]');

fs.writeFileSync('src/App.tsx', code);
