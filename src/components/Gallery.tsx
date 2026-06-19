import { Kit } from '../kits';
import { getProfile } from '../profile';

interface Props {
  kits: Kit[];
  onOpen: (kit: Kit) => void;
  onEditProfile: () => void;
}

export default function Gallery({ kits, onOpen, onEditProfile }: Props) {
  const profile = getProfile();
  const firstName = profile?.ownerName?.split(' ')[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sage-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="text-3xl mb-1">🪺</div>
            <h1 className="text-2xl font-bold text-stone-800">
              {firstName ? `Hey ${firstName}!` : 'Hatch'}
            </h1>
            <p className="text-stone-500 text-sm mt-0.5">
              {profile?.businessName ? `${profile.businessName} · ` : ''}Pick a Kit to get started.
            </p>
          </div>
          <button
            onClick={onEditProfile}
            className="flex items-center gap-2 text-xs text-stone-500 hover:text-stone-700 bg-white border border-stone-200 hover:border-stone-300 px-3 py-2 rounded-xl transition-colors shadow-sm"
          >
            <span>👤</span>
            <span>My Profile</span>
          </button>
        </div>

        {/* Kit grid */}
        <div className="space-y-3">
          {kits.map((kit) => (
            <div
              key={kit.id}
              className="bg-white rounded-2xl shadow-sm border border-stone-100 p-5 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onOpen(kit)}
            >
              <div className="text-4xl flex-shrink-0 mt-0.5">{kit.icon}</div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-stone-800 text-base leading-tight mb-1">{kit.name}</h2>
                <p className="text-stone-500 text-sm leading-relaxed">{kit.outcomeDescription}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onOpen(kit); }}
                className="flex-shrink-0 bg-sage-500 hover:bg-sage-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
              >
                Open
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-stone-400 mt-8">
          Your data stays on your device only.
        </p>
      </div>
    </div>
  );
}
