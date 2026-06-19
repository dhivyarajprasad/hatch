import { useState } from 'react';
import { BusinessProfile, getProfile, EMPTY_PROFILE, saveProfile } from '../profile';
import Toast from './Toast';

interface Props {
  onBack: () => void;
}

const FIELDS: { key: keyof BusinessProfile; label: string; placeholder: string; icon: string }[] = [
  { key: 'ownerName', label: 'Your first name', placeholder: 'e.g. Sofia', icon: '👤' },
  { key: 'businessName', label: 'Business name', placeholder: 'e.g. Sweet by Sofia', icon: '🏷️' },
  { key: 'whatYouOffer', label: 'What you offer', placeholder: 'e.g. custom cakes, lash sets', icon: '📦' },
  { key: 'brandVibe', label: 'Brand vibe', placeholder: 'e.g. warm and playful, luxe and minimal', icon: '✨' },
  { key: 'platforms', label: 'Platforms', placeholder: 'e.g. Instagram, TikTok, Etsy', icon: '📱' },
  { key: 'location', label: 'City or area', placeholder: 'e.g. Austin TX', icon: '📍' },
  { key: 'thingsToAvoid', label: 'Things to never say or do', placeholder: 'e.g. no slang, no all-caps', icon: '🚫' },
];

export default function ProfilePage({ onBack }: Props) {
  const [profile, setProfile] = useState<BusinessProfile>(getProfile() ?? { ...EMPTY_PROFILE });
  const [toast, setToast] = useState<string | null>(null);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    saveProfile(profile);
    setToast('Profile saved!');
    setTimeout(() => setToast(null), 2500);
  }

  return (
    <div className="min-h-full bg-[#F6F5F2] pb-8">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-4 flex items-center gap-3 shadow-[0_1px_0_rgba(0,0,0,0.06)]">
        <button onClick={onBack} className="w-9 h-9 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-stone-200 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <div>
          <h1 className="font-black text-stone-900 text-xl">My Profile</h1>
          <p className="text-stone-400 text-xs">All Kits use this automatically</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="px-4 pt-5 space-y-3">
        {FIELDS.map((field) => (
          <div key={field.key} className="bg-white rounded-2xl px-4 py-3.5 shadow-card">
            <label className="flex items-center gap-2 text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
              <span>{field.icon}</span>
              {field.label}
            </label>
            <input
              type="text"
              placeholder={field.placeholder}
              value={profile[field.key]}
              onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
              className="w-full text-sm text-stone-800 placeholder-stone-300 focus:outline-none bg-transparent"
            />
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-2xl transition-colors mt-2 text-sm"
        >
          Save profile
        </button>

        <p className="text-center text-xs text-stone-400 mt-2">
          Your data lives on this device only.
        </p>
      </form>
      {toast && <Toast message={toast} />}
    </div>
  );
}
