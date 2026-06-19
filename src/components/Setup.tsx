import { useState } from 'react';
import { Kit } from '../kits';
import { saveIntakeAnswers } from '../storage';

interface Props {
  kit: Kit;
  onDone: () => void;
  onBack: () => void;
}

export default function Setup({ kit, onDone, onBack }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    saveIntakeAnswers(kit.id, answers);
    onDone();
  }

  if (kit.intakeFields.length === 0) {
    onDone();
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sage-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        <button onClick={onBack} className="text-stone-400 hover:text-stone-600 text-sm mb-6 flex items-center gap-1">
          ← Back
        </button>

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">{kit.icon}</div>
          <h1 className="text-2xl font-bold text-stone-800 mb-2">{kit.name}</h1>
          <p className="text-stone-500 text-sm">
            A couple of details specific to this Kit.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 space-y-5">
          {kit.intakeFields.map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-stone-700 mb-1">{field.label}</label>
              <input
                type="text"
                placeholder={field.placeholder}
                value={answers[field.key] ?? ''}
                onChange={(e) => setAnswers({ ...answers, [field.key]: e.target.value })}
                className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-transparent"
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-sage-500 hover:bg-sage-600 text-white font-medium py-3 rounded-xl transition-colors mt-2"
          >
            Start chatting →
          </button>
        </form>
      </div>
    </div>
  );
}
