import { useState } from 'react';

interface Props {
  remixes: string[];
  onAdd: (text: string) => void;
  onRemove: (index: number) => void;
}

export default function RemixPanel({ remixes, onAdd, onRemove }: Props) {
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    onAdd(text);
    setValue('');
  }

  return (
    <div className="bg-coral-50 border-b border-coral-100 px-4 py-4">
      <h3 className="text-sm font-semibold text-coral-700 mb-1">Tell me what to change</h3>
      <p className="text-xs text-coral-500 mb-3">
        e.g. "make it funnier", "always end by asking for their phone number"
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Describe a change…"
          className="flex-1 border border-coral-200 bg-white rounded-xl px-3 py-2 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-coral-300 focus:border-transparent"
        />
        <button
          type="submit"
          disabled={!value.trim()}
          className="bg-coral-500 hover:bg-coral-600 disabled:bg-stone-200 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          Save
        </button>
      </form>

      {remixes.length > 0 && (
        <div className="mt-3 space-y-1.5">
          <p className="text-xs text-coral-400 font-medium uppercase tracking-wide">Active customizations</p>
          {remixes.map((r, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-white border border-coral-100 rounded-xl px-3 py-2"
            >
              <span className="flex-1 text-sm text-stone-700">{r}</span>
              <button
                onClick={() => onRemove(i)}
                className="text-stone-300 hover:text-red-400 transition-colors text-base leading-none"
                aria-label="Remove"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
