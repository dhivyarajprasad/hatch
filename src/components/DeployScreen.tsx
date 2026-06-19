import { KITS, Kit } from '../kits';

interface Props {
  onOpenKit: (kit: Kit) => void;
}

const DEPLOY_AGENTS = [
  {
    id: 'landing',
    icon: '🏠',
    name: 'Landing Page',
    description: 'Generate a full website for your business and publish it free on Netlify in under a minute.',
    tag: 'Live',
    tagColor: 'bg-emerald-100 text-emerald-700',
    gradient: 'from-emerald-500 to-teal-500',
    cta: 'Build & Deploy →',
    available: true,
  },
  {
    id: 'booking-agent',
    icon: '📅',
    name: 'Booking Agent',
    description: 'A 24/7 chat widget on your website that handles booking inquiries and qualifies leads while you sleep.',
    tag: 'Coming soon',
    tagColor: 'bg-stone-100 text-stone-500',
    gradient: 'from-violet-500 to-purple-600',
    cta: 'Get notified',
    available: false,
  },
  {
    id: 'faq-agent',
    icon: '💬',
    name: 'FAQ Bot',
    description: "Answers your most common customer questions automatically — embed it on your website or share a link.",
    tag: 'Coming soon',
    tagColor: 'bg-stone-100 text-stone-500',
    gradient: 'from-rose-500 to-pink-500',
    cta: 'Get notified',
    available: false,
  },
  {
    id: 'promo-agent',
    icon: '📣',
    name: 'Promo Broadcaster',
    description: 'Set up a campaign once and auto-generate posts, emails, and DMs for your launch week.',
    tag: 'Coming soon',
    tagColor: 'bg-stone-100 text-stone-500',
    gradient: 'from-indigo-500 to-blue-500',
    cta: 'Get notified',
    available: false,
  },
];

export default function DeployScreen({ onOpenKit }: Props) {
  const landingKit = KITS.find((k) => k.id === 'landing')!;

  function handleTap(agent: typeof DEPLOY_AGENTS[number]) {
    if (!agent.available) return;
    if (agent.id === 'landing') onOpenKit(landingKit);
  }

  return (
    <div className="min-h-full pb-4">
      {/* Header */}
      <div
        className="px-5 pt-14 pb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1c1c2e 0%, #3730a3 100%)' }}
      >
        <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }} />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 bg-white/10 text-white/70 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            ⚡ Deploy
          </span>
          <h1 className="text-white text-2xl font-black leading-tight mb-2">
            Put AI to work<br />for your customers
          </h1>
          <p className="text-white/60 text-sm leading-relaxed">
            These aren't tools you use — they're agents that run for you, 24/7, on your website or social.
          </p>
        </div>
      </div>

      {/* Explainer */}
      <div className="mx-4 -mt-4 bg-white rounded-3xl p-4 shadow-card mb-5">
        <div className="flex gap-4">
          <div className="flex-1 text-center">
            <div className="text-2xl mb-1">🛠</div>
            <p className="text-xs font-semibold text-stone-700">Workshop</p>
            <p className="text-xs text-stone-400 mt-0.5">You use it</p>
          </div>
          <div className="w-px bg-stone-100" />
          <div className="flex-1 text-center">
            <div className="text-2xl mb-1">⚡</div>
            <p className="text-xs font-semibold text-stone-700">Deploy</p>
            <p className="text-xs text-stone-400 mt-0.5">It runs for you</p>
          </div>
        </div>
      </div>

      {/* Agent cards */}
      <div className="px-4 space-y-3">
        {DEPLOY_AGENTS.map((agent) => (
          <div
            key={agent.id}
            onClick={() => handleTap(agent)}
            className={`bg-white rounded-3xl overflow-hidden shadow-card ${agent.available ? 'active:scale-[0.98] cursor-pointer hover:shadow-card-hover' : 'opacity-80'} transition-all`}
          >
            {/* Gradient strip */}
            <div className={`h-1.5 w-full bg-gradient-to-r ${agent.gradient}`} />

            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center text-3xl flex-shrink-0 shadow-sm`}>
                  {agent.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-stone-800 font-bold text-base">{agent.name}</h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${agent.tagColor}`}>
                      {agent.tag}
                    </span>
                  </div>
                  <p className="text-stone-500 text-sm leading-relaxed">{agent.description}</p>
                </div>
              </div>

              <div className="mt-4">
                {agent.available ? (
                  <button
                    onClick={() => handleTap(agent)}
                    className={`w-full bg-gradient-to-r ${agent.gradient} text-white text-sm font-bold py-3 rounded-2xl transition-opacity hover:opacity-90`}
                  >
                    {agent.cta}
                  </button>
                ) : (
                  <button className="w-full bg-stone-100 text-stone-400 text-sm font-semibold py-3 rounded-2xl cursor-default">
                    Coming soon
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-stone-400 mt-6 px-8">
        Deployable agents require hosting. Currently one-click via Netlify — full embedding available in the next version.
      </p>
    </div>
  );
}
