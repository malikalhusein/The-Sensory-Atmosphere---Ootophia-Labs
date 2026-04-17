import { useState } from 'react';
import { CoffeeForm } from './components/CoffeeForm';
import { CoffeeDisplay } from './components/CoffeeDisplay';
import { CoffeeEntry, GeneratedVisual } from './types';
import { brainstormPrompt, generateCoffeeImage } from './services/geminiService';
import { Coffee, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [visual, setVisual] = useState<GeneratedVisual | null>(null);
  const [activeEntry, setActiveEntry] = useState<CoffeeEntry | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (entry: CoffeeEntry) => {
    setLoading(true);
    setError(null);
    setActiveEntry(entry);
    
    try {
      const aiResponse = await brainstormPrompt(entry);
      const imageUrl = await generateCoffeeImage(aiResponse.prompt);
      
      setVisual({
        imageUrl,
        prompt: aiResponse.prompt,
        explanation: aiResponse.explanation
      });
    } catch (err: any) {
      console.error(err);
      setError("Gagal meramu visual. Mohon pastikan API Key Gemini tersedia dan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex overflow-hidden relative">
      {/* Background Atmosphere */}
      <div className="atmosphere absolute inset-0 z-0" />

      {/* Sidebar Overlay */}
      <aside className="w-80 h-full backdrop-blur-3xl bg-black/40 border-r border-glass-border p-8 flex flex-col z-10">
        <div className="brand-tag text-[10px] tracking-[0.3em] uppercase text-accent-gold mb-12">
          Antigravity // Coffee Essence
        </div>
        
        <div className="flex-grow">
          <div className="text-[11px] uppercase tracking-wider text-text-dim mb-6 font-semibold">
            Active Input
          </div>
          <CoffeeForm onGenerate={handleGenerate} loading={loading} />
          
          {visual && !loading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-6 bg-accent-orange/5 border border-accent-orange/20 rounded-2xl"
            >
               <h4 className="text-[10px] uppercase tracking-widest text-accent-gold mb-3 font-semibold">Visual Philosophy</h4>
               <p className="text-sm font-serif italic text-text-main leading-relaxed">
                 {visual.explanation}
               </p>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="mt-6 p-4 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-xs"
            >
              {error}
            </motion.div>
          )}
        </div>

        <div className="mt-8 pt-8 border-t border-glass-border">
          <div className="flex gap-3 items-start text-text-dim text-xs font-serif italic italic leading-relaxed">
            <Info className="flex-shrink-0 text-accent-gold" size={16} />
            <p>
              Modul gen-AI ini memvisualisasikan identitas kopi spesialti berdasarkan asal dan profil rasa.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-12 relative z-10">
        <CoffeeDisplay 
          visual={visual} 
          entry={activeEntry} 
          loading={loading} 
        />
      </main>
    </div>
  );
}
