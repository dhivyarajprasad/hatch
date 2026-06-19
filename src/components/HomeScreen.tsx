import { Kit, KITS } from '../kits';
import { getProfile } from '../profile';
import { getIntakeAnswers } from '../storage';
import { Tab } from './BottomNav';

interface Props {
  kits: Kit[];
  onOpenKit: (kit: Kit) => void;
  onEditProfile: () => void;
  onGoTab: (tab: Tab) => void;
}

const STAGES = [
  { label: 'Set up your presence', kitIds: ['landing', 'product'], color: '#10B981' },
  { label: 'Get customers', kitIds: ['caption', 'promo'], color: '#6366F1' },
  { label: 'Book & intake', kitIds: ['booking'], color: '#8B5CF6' },
  { label: 'Serve customers', kitIds: ['reply', 'review'], color: '#F43F5E' },
  { label: 'Understand & grow', kitIds: ['analytics'], color: '#F59E0B' },
];

function getSetupCount() {
  return KITS.filter((k) => Object.keys(getIntakeAnswers(k.id)).length > 0 || k.intakeFields.length === 0).length;
}

function getNextSuggestion(profile: ReturnType<typeof getProfile>) {
  for (const stage of STAGES) {
    for (const id of stage.kitIds) {
      const kit = KITS.find((k) => k.id === id);
      if (!kit) continue;
      const hasSetup = kit.intakeFields.length === 0 || Object.keys(getIntakeAnswers(kit.id)).length > 0;
      if (!hasSetup) return { kit, stageLabel: stage.label, color: stage.color };
    }
  }
  return null;
}

function getRecentKits(): Kit[] {
  return KITS.filter((k) => {
    try {
      return !!localStorage.getItem(`hatch_remixes_${k.id}`) || Object.keys(getIntakeAnswers(k.id)).length > 0;
    } catch { return false; }
  }).slice(0, 3);
}

export default function HomeScreen({ kits, onOpenKit, onEditProfile, onGoTab }: Props) {
  const profile = getProfile();
  const firstName = profile?.ownerName?.split(' ')[0];
  const setupCount = getSetupCount();
  const suggestion = getNextSuggestion(profile);
  const recentKits = getRecentKits();

  return (
    <div className="min-h-full pb-4">
      {/* Hero header */}
      <div
        className="relative overflow-hidden px-5 pt-14 pb-8"
        style={{ background: 'linear-gradient(135deg, #1c1c2e 0%, #2d1b4e 60%, #1a1a3e 100%)' }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }} />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #f472b6, transparent)' }} />

        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <span className="text-2xl">🪺</span>
            <button
              onClick={onEditProfile}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-white/20 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
              </svg>
            </button>
          </div>

          <h1 className="text-white text-3xl font-bold leading-tight mb-1">
            {firstName ? `Hey, ${firstName} 👋` : 'Welcome back 👋'}
          </h1>
          <p className="text-white/60 text-sm">
            {profile?.businessName ?? 'Your business, powered by AI'}
          </p>

          {/* Progress pill */}
          <div className="mt-5 inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
            <div className="flex gap-1">
              {KITS.slice(0, 8).map((k, i) => {
                const done = k.intakeFields.length === 0 || Object.keys(getIntakeAnswers(k.id)).length > 0;
                return (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full ${done ? 'bg-emerald-400' : 'bg-white/20'}`}
                  />
                );
              })}
            </div>
            <span className="text-white/70 text-xs">{setupCount}/{KITS.length} kits ready</span>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-5">
        {/* Next step suggestion */}
        {suggestion && (
          <div
            className="rounded-3xl p-5 text-white shadow-card"
            style={{ background: `linear-gradient(135deg, ${suggestion.color}dd, ${suggestion.color}99)` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1">Suggested next</p>
                <h3 className="text-white font-bold text-lg leading-tight mb-1">{suggestion.kit.name}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{suggestion.kit.outcomeDescription}</p>
              </div>
              <span className="text-4xl">{suggestion.kit.icon}</span>
            </div>
            <button
              onClick={() => onOpenKit(suggestion.kit)}
              className="mt-4 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-5 py-2.5 rounded-2xl transition-colors"
            >
              Set it up →
            </button>
          </div>
        )}

        {/* Quick actions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-stone-800 font-bold text-base">Quick access</h2>
            <button onClick={() => onGoTab('workshop')} className="text-brand-500 text-sm font-medium">See all</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {kits.slice(0, 4).map((kit) => (
              <button
                key={kit.id}
                onClick={() => onOpenKit(kit)}
                className="bg-white rounded-2xl p-4 text-left shadow-card hover:shadow-card-hover active:scale-[0.98] transition-all"
              >
                <div className="text-3xl mb-3">{kit.icon}</div>
                <p className="text-stone-800 font-semibold text-sm leading-tight">{kit.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Workshop stages teaser */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-stone-800 font-bold text-base">Your journey</h2>
            <button onClick={() => onGoTab('workshop')} className="text-brand-500 text-sm font-medium">Workshop →</button>
          </div>
          <div className="space-y-2">
            {STAGES.map((stage, i) => {
              const stageDone = stage.kitIds.every((id) => {
                const kit = KITS.find((k) => k.id === id);
                return kit && (kit.intakeFields.length === 0 || Object.keys(getIntakeAnswers(kit.id)).length > 0);
              });
              return (
                <button
                  key={i}
                  onClick={() => onGoTab('workshop')}
                  className="w-full bg-white rounded-2xl px-4 py-3.5 flex items-center gap-3 shadow-card text-left"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{ background: stageDone ? stage.color : '#e5e7eb' }}>
                    {stageDone ? '✓' : i + 1}
                  </div>
                  <span className={`text-sm font-medium ${stageDone ? 'text-stone-500 line-through' : 'text-stone-700'}`}>
                    {stage.label}
                  </span>
                  <svg className="ml-auto text-stone-300" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
              );
            })}
          </div>
        </div>

        {/* Deploy teaser */}
        <div
          className="rounded-3xl p-5 text-white"
          style={{ background: 'linear-gradient(135deg, #1c1c2e 0%, #3730a3 100%)' }}
        >
          <div className="flex items-start gap-3">
            <div>
              <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1">Deploy</p>
              <h3 className="text-white font-bold text-base mb-1">Put AI to work for your customers</h3>
              <p className="text-white/70 text-sm">Embed a booking agent or FAQ bot on your website — runs 24/7 without you.</p>
            </div>
            <span className="text-3xl flex-shrink-0">⚡</span>
          </div>
          <button
            onClick={() => onGoTab('deploy')}
            className="mt-4 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-5 py-2.5 rounded-2xl transition-colors"
          >
            Explore →
          </button>
        </div>
      </div>
    </div>
  );
}
