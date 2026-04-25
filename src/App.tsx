/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import FamilyTree from './components/FamilyTree';
import { Share2, Download, Info, Settings, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Malikovlar Shajarasi',
          text: 'Bizning oila shajaramizni ko\'ring!',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed', err);
      }
    } else {
      alert('Ulashish funksiyasi ushbu brauzerda qo\'llab-quvvatlanmaydi.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="w-full mx-auto">
        
        {/* Header */}
        <header className="p-8 md:p-12 border-b border-stone-100 flex flex-col md:flex-row md:items-end justify-between gap-6 print:hidden">
          <div>
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-3 mb-2"
            >
              <span className="text-xs font-mono font-bold tracking-[0.3em] text-amber-900 uppercase opacity-40">Avlodlar Merosi</span>
            </motion.div>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-black text-stone-900 tracking-tight uppercase"
            >
              Malikovlar <span className="text-amber-800/30 font-light italic">&</span> Dedabayevlar
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3"
          >
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-600 hover:bg-stone-100 transition-all font-bold text-xs uppercase tracking-widest leading-none"
            >
              <Download className="w-4 h-4" />
              Yuklash (PDF)
            </button>
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 px-6 py-3 bg-amber-900 text-white rounded-xl hover:bg-amber-800 transition-all font-bold text-xs uppercase tracking-widest shadow-xl shadow-amber-900/20 leading-none"
            >
              <Share2 className="w-4 h-4" />
              Ulashish
            </button>
          </motion.div>
        </header>

        {/* Categories / Stats - Minimal */}
        <div className="flex flex-wrap gap-8 px-8 md:px-12 py-6 border-b border-stone-50 bg-stone-50/30 print:hidden">
          {[
            { label: 'Umumiy a\'zolar', value: '33' },
            { label: 'Avlodlar soni', value: '6' },
            { label: 'Erkaklar', value: '22' },
            { label: 'Ayollar', value: '11' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex flex-col"
            >
              <div className="text-[9px] font-black text-stone-400 uppercase tracking-[0.2em]">{stat.label}</div>
              <div className="text-xl font-mono font-black text-stone-900 mt-0.5">{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Main interactive area - Full width, No box */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.5 }}
           className="relative bg-white"
        >
          <FamilyTree />
        </motion.div>

        {/* Footer - Simple */}
        <footer className="p-8 md:p-12 border-t border-stone-100 flex flex-col md:flex-row justify-between items-center gap-8 bg-stone-50/50">
          <p className="text-[10px] text-stone-400 font-bold tracking-[0.2em] uppercase">© 2026 Malikovlar Shajarasi / Digital Heritage v2.0</p>
          <div className="flex gap-8">
            <button className="text-[9px] font-black text-stone-500 hover:text-amber-900 transition-colors uppercase tracking-[0.3em] flex items-center gap-2">
              <Info className="w-4 h-4" /> Ma'lumot
            </button>
            <button className="text-[9px] font-black text-stone-500 hover:text-amber-900 transition-colors uppercase tracking-[0.3em] flex items-center gap-2">
              <Settings className="w-4 h-4" /> Sozlamalar
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
