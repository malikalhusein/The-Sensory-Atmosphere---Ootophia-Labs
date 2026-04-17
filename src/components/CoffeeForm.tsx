import React, { useState } from 'react';
import { CoffeeEntry } from '../types';
import { Loader2, Send } from 'lucide-react';

interface Props {
  onGenerate: (entry: CoffeeEntry) => void;
  loading: boolean;
}

export const CoffeeForm: React.FC<Props> = ({ onGenerate, loading }) => {
  const [entry, setEntry] = useState<CoffeeEntry>({
    name: 'Fruittuin Gayo Avatara',
    origin: 'Gayo, Aceh, Indonesia',
    tastingNotes: 'Blood Orange, Cinnamon, Brown Sugar',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (entry.name && entry.origin && entry.tastingNotes) {
      onGenerate(entry);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="block text-[10px] uppercase tracking-widest text-text-dim">
          Entry Name
        </label>
        <input
          type="text"
          className="w-full bg-glass border border-glass-border rounded-lg py-3 px-4 text-sm text-white focus:border-accent-orange outline-none transition-all placeholder:text-text-dim/20"
          value={entry.name}
          onChange={(e) => setEntry({ ...entry, name: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-[10px] uppercase tracking-widest text-text-dim">
          Geographic Origin
        </label>
        <input
          type="text"
          className="w-full bg-glass border border-glass-border rounded-lg py-3 px-4 text-sm text-white focus:border-accent-orange outline-none transition-all placeholder:text-text-dim/20"
          value={entry.origin}
          onChange={(e) => setEntry({ ...entry, origin: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-[10px] uppercase tracking-widest text-text-dim">
          Tasting Notes
        </label>
        <textarea
          rows={3}
          className="w-full bg-glass border border-glass-border rounded-lg py-3 px-4 text-sm text-white focus:border-accent-orange outline-none transition-all resize-none placeholder:text-text-dim/20"
          value={entry.tastingNotes}
          onChange={(e) => setEntry({ ...entry, tastingNotes: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-accent-orange text-black py-4 rounded-full flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 font-bold uppercase tracking-widest text-xs mt-8 shadow-[0_0_20px_rgba(255,94,0,0.3)]"
      >
        {loading ? (
          <Loader2 className="animate-spin" size={18} />
        ) : (
          <>
            <span>GENERATE ESSENCE</span>
            <Send size={14} />
          </>
        )}
      </button>
    </form>
  );
};
