import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf8');

// Add notification state
if (!code.includes('const [notification, setNotification] = useState')) {
  code = code.replace(
    /const \[selectedCandidate, setSelectedCandidate\] = useState\('antony'\);/,
    `const [selectedCandidate, setSelectedCandidate] = useState('antony');\n  const [notification, setNotification] = useState<string | null>(null);`
  );
}

// Add notification UI just inside the main app div
if (!code.includes('notification &&')) {
  const notifUI = `\n      {/* Toast Notification */}\n      {notification && (\n        <div className="fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-xl shadow-2xl z-50 animate-fadeIn text-sm font-medium flex items-center gap-3">\n          <span className="w-2 h-2 rounded-full bg-[#FFD100]"></span>\n          {notification}\n        </div>\n      )}\n`;
  code = code.replace(
    /(<div className="min-h-screen[^"]*">)/,
    `$1${notifUI}`
  );
}

// Replace the buttons section
const newButtons = `            <div className="flex flex-wrap justify-end gap-3">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  if (window.self !== window.top) {
                    navigator.clipboard.writeText(current.email);
                    setNotification(\`Correo copiado: \${current.email} (Abre en nueva pestaña para usar el acceso directo)\`);
                    setTimeout(() => setNotification(null), 5000);
                  } else {
                    window.location.href = \`mailto:\${current.email}\`;
                  }
                }}
                className="px-5 py-2.5 bg-[#FFD100] text-black rounded-xl text-[11px] font-bold uppercase tracking-widest hover:brightness-95 transition-all text-center shadow-lg shadow-[#FFD100]/40"
              >
                Contactar Candidato
              </button>
              <button 
                onClick={() => {
                  if (window.self !== window.top) {
                    setNotification("La impresión está bloqueada en esta vista. Por favor, abre la app en una nueva pestaña (icono superior derecho) para imprimir.");
                    setTimeout(() => setNotification(null), 5000);
                  } else {
                    window.print();
                  }
                }}
                className="px-5 py-2.5 bg-white text-gray-700 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-gray-50 hover:text-black transition-colors border border-gray-200"
              >
                Imprimir Ficha
              </button>
            </div>`;

code = code.replace(
  /<div className="flex flex-wrap justify-end gap-3">[\s\S]*?<\/button>\s*<\/div>/,
  newButtons
);

fs.writeFileSync('src/App.tsx', code);
