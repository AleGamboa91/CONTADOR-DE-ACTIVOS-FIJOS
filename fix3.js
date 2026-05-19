import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Remove state
code = code.replace(/const \[showEmailModal, setShowEmailModal\] = useState\(false\);\n/, '');

// Remove button
code = code.replace(/<button\n\s*onClick=\{\(\) => setShowEmailModal\(true\)\}\n\s*className="px-5 py-2\.5 bg-gray-900 text-white rounded-xl text-\[11px\] font-bold uppercase tracking-widest hover:bg-black transition-colors border border-gray-900 shadow-md"\n\s*>\n\s*Borrador de Correo\n\s*<\/button>/, '');

// Remove modal (we will just remove everything from `{/* MODAL DE CORREO */}` up to just before `</div>\n  );\n}`)
code = code.replace(/\{\/\* MODAL DE CORREO \*\/\}[\s\S]*?(?=\n\s*<\/div>\n\s*\);\n\})/m, '');

fs.writeFileSync('src/App.tsx', code);
