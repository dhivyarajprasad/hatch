import { Kit } from '../kits';
import { getIntakeAnswers } from '../storage';

interface Props {
  kits: Kit[];
  onOpenKit: (kit: Kit) => void;
}

const STAGES = [
  {
    id: 'presence',
    emoji: '🌱',
    label: 'Set up your presence',
    description: 'Get your business online and looking good.',
    kitIds: ['landing', 'product'],
    gradient: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    badge: 'bg-emerald-100 text-emerald-700',
    dot: 'bg-emerald-500',
  },
  {
    id: 'customers',
    emoji: '📣',
    label: 'Get customers',
    description: 'Build your audience and drive people to buy.',
    kitIds: ['caption', 'promo'],
    gradient: 'from-indigo-500 to-violet-500',
    bg: 'bg-indigo-50',
    badge: 'bg-indigo-100 text-indigo-700',
    dot: 'bg-indigo-500',
  },
  {
    id: 'booking',
    emoji: '📅',
    label: 'Book & intake',
    description: 'Turn interest into confirmed bookings.',
    kitIds: ['booking'],
    gradient: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50',
    badge: 'bg-violet-100 text-violet-700',
    dot: 'bg-violet-500',
  },
  {
    id: 'serve',
    emoji: '💬',
    label: 'Serve customers',
    description: 'Handle every message professionally.',
    kitIds: ['reply', 'review'],
    gradient: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-50',
    badge: 'bg-rose-100 text-rose-700',
    dot: 'bg-rose-500',
  },
  {
    id: 'grow',
    emoji: '📊',
    label: 'Understand & grow',
    description: "Know what's working and double down.",
    kitIds: ['analytics'],
    gradient: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    badge: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-500',
  },
];

export default function WorkshopScreen({ kits, onOpenKit }: Props) {
  return (
    <div className="min-h-full pb-4">
      {/* Header */}
      <div className="px-5 pt-14 pb-6 bg-white border-b border-stone-100">
        <h1 className="text-2xl font-black text-stone-900">Workshop 🛠</h1>
        <p className="text-stone-500 text-sm mt-1">Your in-app AI assistants, organized by stage.</p>
      </div>

      <div className="px-4 pt-5 space-y-6">
        {STAGES.map((stage) => {
          const stageKits = stage.kitIds.map((id) => kits.find((k) => k.id === id)).filter(Boolean) as Kit[];
          const doneCount = stageKits.filter((k) => k.intakeFields.length === 0 || Object.keys(getIntakeAnswers(k.id)).length > 0).length;
          const allDone = doneCount === stageKits.length;

          return (
            <div key={stage.id}>
              {/* Stage header */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-9 h-9 rounded-2xl bg-gradient-to-br ${stage.gradient} flex items-center justify-center text-lg shadow-sm`}>
                  {stage.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-stone-800 font-bold text-base">{stage.label}</h2>
                    {allDone && (
                      <span className="text-xs bg-emerald-100 text-emerald-600 font-semibold px-2 py-0.5 rounded-full">Done</span>
                    )}
                  </div>
                  <p className="text-stone-400 text-xs">{stage.description}</p>
                </div>
                <span className="text-xs text-stone-400 font-medium flex-shrink-0">{doneCount}/{stageKits.length}</span>
              </div>

              {/* Kit cards */}
              <div className="space-y-2 ml-2">
                {stageKits.map((kit) => {
                  const isSetup = kit.intakeFields.length === 0 || Object.keys(getIntakeAnswers(kit.id)).length > 0;
                  return (
                    <button
                      key={kit.id}
                      onClick={() => onOpenKit(kit)}
                      className={`w-full ${stage.bg} rounded-2xl p-4 flex items-center gap-4 text-left active:scale-[0.98] transition-all`}
                    >
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stage.gradient} flex items-center justify-center text-2xl flex-shrink-0 shadow-sm`}>
                        {kit.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-stone-800 font-semibold text-sm">{kit.name}</p>
                          {isSetup && (
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${stage.badge}`}>Ready</span>
                          )}
                        </div>
                        <p className="text-stone-500 text-xs leading-relaxed line-clamp-2">{kit.outcomeDescription}</p>
                      </div>
                      <svg className="text-stone-300 flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
