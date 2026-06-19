import { useState } from 'react';
import { BusinessProfile, EMPTY_PROFILE, saveProfile } from '../profile';

interface Props {
  onDone: () => void;
}

const STEPS = [
  {
    title: "Welcome to Hatch 🪺",
    subtitle: "AI helpers built for your home business. Let's set up your profile so every Kit speaks in your voice.",
    fields: [
      { key: 'ownerName', label: 'Your first name', placeholder: 'e.g. Sofia' },
      { key: 'businessName', label: 'Business name', placeholder: 'e.g. Sweet by Sofia' },
    ],
  },
  {
    title: "Tell us what you do",
    subtitle: "This helps every Kit understand your business without you having to repeat yourself.",
    fields: [
      { key: 'whatYouOffer', label: 'What you offer', placeholder: 'e.g. custom cakes, lash sets, handmade candles' },
      { key: 'location', label: 'City or area (optional)', placeholder: 'e.g. Austin TX, South London' },
    ],
  },
  {
    title: "Your brand, your voice",
    subtitle: "We'll use this to make every reply and post sound like YOU.",
    fields: [
      { key: 'brandVibe', label: 'Brand vibe', placeholder: 'e.g. warm and playful, luxe and minimal, bold and direct' },
      { key: 'platforms', label: 'Where you post or sell', placeholder: 'e.g. Instagram, TikTok, Etsy, my own website' },
      { key: 'thingsToAvoid', label: 'Things to never say or do (optional)', placeholder: 'e.g. no slang, never mention competitors' },
    ],
  },
];

export default function Onboarding({ onDone }: Props) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<BusinessProfile>({ ...EMPTY_PROFILE });

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  function handleNext(e: React.FormEvent) {
    e.preventDefault();
    if (isLast) {
      saveProfile(profile);
      onDone();
    } else {
      setStep(step + 1);
    }
  }

  function updateField(key: string, value: string) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  const requiredKeys = step === 0 ? ['businessName'] : [];
  const canProceed = requiredKeys.every((k) => profile[k as keyof BusinessProfile]?.trim());

  return (
    <div className="min-h-screen bg-[#F6F5F2] flex flex-col">
      {/* Top gradient */}
      <div
        className="px-6 pt-16 pb-10 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1c1c2e 0%, #2d1b4e 100%)' }}
      >
        <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }} />
        <div className="relative">
          <div className="text-4xl mb-4">🪺</div>
          <h1 className="text-white text-2xl font-black leading-tight mb-1">{current.title}</h1>
          <p className="text-white/60 text-sm leading-relaxed">{current.subtitle}</p>
        </div>
        {/* Progress */}
        <div className="flex gap-2 mt-6">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === step ? 'flex-1 bg-white' : i < step ? 'w-6 bg-white/40' : 'w-6 bg-white/15'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 px-4 py-6">
        <form onSubmit={handleNext} className="space-y-3">
          {current.fields.map((field) => (
            <div key={field.key} className="bg-white rounded-2xl px-4 py-3.5 shadow-card">
              <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
                {field.label}
              </label>
              <input
                type="text"
                placeholder={field.placeholder}
                value={profile[field.key as keyof BusinessProfile]}
                onChange={(e) => updateField(field.key, e.target.value)}
                className="w-full text-sm text-stone-800 placeholder-stone-300 focus:outline-none bg-transparent"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={!canProceed && requiredKeys.length > 0}
            className="w-full mt-2 bg-brand-600 hover:bg-brand-700 disabled:bg-stone-200 disabled:text-stone-400 text-white font-bold py-4 rounded-2xl transition-colors text-sm"
          >
            {isLast ? "Let's go →" : 'Next →'}
          </button>

          {step === 0 && (
            <p className="text-center text-xs text-stone-400 mt-2">
              Everything stays on your device only. No accounts needed.
            </p>
          )}
        </form>

        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="w-full text-center text-stone-400 text-sm mt-4 hover:text-stone-600"
          >
            ← Back
          </button>
        )}
      </div>
    </div>
  );
}
