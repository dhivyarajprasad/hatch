import { useState, useRef, useEffect } from 'react';
import { Kit } from '../kits';
import { getIntakeAnswers, getRemixes, saveRemixes, buildSystemPrompt } from '../storage';
import { getProfile } from '../profile';
import RemixPanel from './RemixPanel';
import Toast from './Toast';
import LandingPreview from './LandingPreview';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Props {
  kit: Kit;
  onBack: () => void;
  onEditProfile: () => void;
}

export default function RunKit({ kit, onBack, onEditProfile }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remixes, setRemixes] = useState<string[]>(() => getRemixes(kit.id));
  const [toast, setToast] = useState<string | null>(null);
  const [showRemix, setShowRemix] = useState(false);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Check if kit needs setup (has intake fields with no answers yet)
  const [kitAnswers, setKitAnswers] = useState<Record<string, string>>(() => getIntakeAnswers(kit.id));
  const [showSetup, setShowSetup] = useState(() => {
    if (kit.intakeFields.length === 0) return false;
    const saved = getIntakeAnswers(kit.id);
    return Object.keys(saved).length === 0;
  });

  function saveKitAnswers(answers: Record<string, string>) {
    setKitAnswers(answers);
    import('../storage').then((m) => m.saveIntakeAnswers(kit.id, answers));
    setShowSetup(false);
  }

  async function send(text?: string) {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    setInput('');
    setError(null);
    setPreviewHtml(null);

    const userMsg: Message = { role: 'user', content };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    const profile = getProfile();
    const system = buildSystemPrompt(kit.baseInstructions, profile, kitAnswers, remixes);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ system, messages: newMessages }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error ?? 'Something went wrong — please try again.');
      } else {
        const assistantContent = data.content as string;
        setMessages([...newMessages, { role: 'assistant', content: assistantContent }]);
        if (kit.isLandingPage && assistantContent.trim().startsWith('<!DOCTYPE')) {
          setPreviewHtml(assistantContent);
        }
      }
    } catch {
      setError("Could not reach the server. Make sure it's running and try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  function addRemix(text: string) {
    const updated = [...remixes, text];
    setRemixes(updated);
    saveRemixes(kit.id, updated);
    setToast("Customization saved! It'll apply to future messages.");
    setTimeout(() => setToast(null), 3000);
  }

  function removeRemix(index: number) {
    const updated = remixes.filter((_, i) => i !== index);
    setRemixes(updated);
    saveRemixes(kit.id, updated);
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      setToast('Copied to clipboard!');
      setTimeout(() => setToast(null), 2000);
    });
  }

  // Kit-specific setup overlay
  if (showSetup && kit.intakeFields.length > 0) {
    return <KitSetupOverlay kit={kit} onSave={saveKitAnswers} onSkip={() => setShowSetup(false)} />;
  }

  return (
    <div className="h-screen bg-[#F6F5F2] flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-3 flex items-center gap-3 sticky top-0 z-10 shadow-[0_1px_0_rgba(0,0,0,0.06)]">
        <button onClick={onBack} className="w-9 h-9 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-stone-200 transition-colors flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <div className="w-9 h-9 rounded-2xl bg-brand-100 flex items-center justify-center text-xl flex-shrink-0">
          {kit.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="font-bold text-stone-800 text-sm leading-tight truncate">{kit.name}</h1>
        </div>
        <button
          onClick={() => kit.intakeFields.length > 0 ? setShowSetup(true) : onEditProfile()}
          className="w-9 h-9 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 transition-colors"
          title={kit.intakeFields.length > 0 ? 'Kit settings' : 'Edit business profile'}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>
        <button
          onClick={() => setShowRemix(!showRemix)}
          className={`text-xs font-semibold px-3 py-2 rounded-2xl transition-colors ${
            showRemix
              ? 'bg-coral-500 text-white'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          {remixes.length > 0 ? `✦ ${remixes.length}` : '✦ Remix'}
        </button>
      </div>

      {/* Remix panel */}
      {showRemix && (
        <RemixPanel remixes={remixes} onAdd={addRemix} onRemove={removeRemix} />
      )}

      {/* Landing page preview */}
      {previewHtml && (
        <LandingPreview html={previewHtml} onClose={() => setPreviewHtml(null)} />
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin">
        {messages.length === 0 && (
          <EmptyState kit={kit} profile={getProfile()} onExample={(p) => send(p)} />
        )}
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} onCopy={copyToClipboard} />
        ))}
        {loading && (
          <div className="flex gap-2 items-start">
            <div className="text-xl">{kit.icon}</div>
            <div className="bg-white border border-stone-100 rounded-2xl rounded-tl-sm px-4 py-3 text-stone-400 text-sm shadow-sm">
              <span className="animate-pulse">Thinking…</span>
            </div>
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-100 rounded-2xl px-4 py-3 text-red-600 text-sm">
            {error}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-stone-100 px-4 py-3" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        <div className="flex gap-2 items-end">
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message…"
            className="flex-1 border border-stone-200 rounded-2xl px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-transparent resize-none max-h-32 bg-stone-50"
            style={{ lineHeight: '1.5' }}
          />
          <button
            onClick={() => send()}
            disabled={!input.trim() || loading}
            className="w-11 h-11 bg-brand-600 hover:bg-brand-700 disabled:bg-stone-200 text-white rounded-2xl transition-colors flex-shrink-0 flex items-center justify-center"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>

      {toast && <Toast message={toast} />}
    </div>
  );
}

function MessageBubble({ message, onCopy }: { message: Message; onCopy: (t: string) => void }) {
  const isUser = message.role === 'user';
  return (
    <div className={`flex gap-2 items-start ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && <div className="text-xl flex-shrink-0 mt-0.5">🤖</div>}
      <div className="max-w-[85%] flex flex-col gap-1">
        <div
          className={`rounded-3xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-brand-600 text-white rounded-tr-md shadow-sm'
              : 'bg-white text-stone-700 rounded-tl-md shadow-card'
          }`}
        >
          {message.content}
        </div>
        {!isUser && (
          <button
            onClick={() => onCopy(message.content)}
            className="self-start text-xs text-stone-400 hover:text-stone-600 flex items-center gap-1 px-1"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Copy
          </button>
        )}
      </div>
    </div>
  );
}

function buildDynamicExamples(kit: Kit, offer: string): string[] {
  const o = offer || 'your products';
  const examples: Record<string, string[]> = {
    booking: [
      `A customer just messaged: "Hi! Are you available to book ${o} for next Saturday?"`,
      `Someone asked: "How much do you charge and what's your deposit policy for ${o}?"`,
    ],
    caption: [
      `Write 3 Instagram captions for a photo of my ${o}.`,
      `Give me a 7-day post plan for my ${o} business this week.`,
    ],
    reply: [
      `Customer: "I ordered your ${o} last week and haven't heard back. Is everything okay?"`,
      `Customer: "Can I get a refund? I changed my mind about my ${o} order."`,
    ],
    landing: [
      `Create a landing page for my ${o} business.`,
      `Make a landing page focused on getting people to book or message me about ${o}.`,
    ],
    analytics: [
      `My Instagram reach this week was 1,200 but I only got 2 DMs about ${o}. What does that mean?`,
      `My link-in-bio got 80 clicks but zero inquiries for ${o}. What should I fix?`,
    ],
    product: [
      `Write a product description for my ${o}.`,
      `Make a polished Etsy listing for my ${o} — I'll give you the basic details.`,
    ],
    review: [
      `5-star review: "Amazing ${o}! So professional and easy to work with."`,
      `3-star review: "The ${o} was good but arrived later than expected."`,
    ],
    promo: [
      `I'm running a weekend sale — 15% off all ${o}. Write the announcement.`,
      `Only 5 slots left for ${o} this month. Help me create urgency in a post.`,
    ],
  };
  return examples[kit.id] ?? kit.examplePrompts;
}

function EmptyState({
  kit,
  profile,
  onExample,
}: {
  kit: Kit;
  profile: ReturnType<typeof getProfile>;
  onExample: (p: string) => void;
}) {
  const offer = profile?.whatYouOffer ?? '';
  const name = profile?.businessName ?? '';
  const prompts = buildDynamicExamples(kit, offer);

  return (
    <div className="flex flex-col items-center text-center py-8 px-4">
      <div className="text-6xl mb-4">{kit.icon}</div>
      <h2 className="font-semibold text-stone-700 text-lg mb-2">Ready when you are</h2>
      <p className="text-stone-400 text-sm mb-1 max-w-xs leading-relaxed">
        {kit.outcomeDescription}
      </p>
      {name && (
        <p className="text-sage-500 text-xs font-medium mb-4">Personalized for {name} ✓</p>
      )}
      <p className="text-stone-400 text-xs mb-3 uppercase tracking-wide font-medium">Try an example</p>
      <div className="space-y-2 w-full max-w-sm">
        {prompts.map((p, i) => (
          <button
            key={i}
            onClick={() => onExample(p)}
            className="w-full text-left bg-white border border-stone-200 hover:border-sage-300 hover:bg-sage-50 rounded-xl px-4 py-3 text-sm text-stone-600 transition-colors shadow-sm"
          >
            "{p}"
          </button>
        ))}
      </div>
    </div>
  );
}

function KitSetupOverlay({
  kit,
  onSave,
  onSkip,
}: {
  kit: Kit;
  onSave: (a: Record<string, string>) => void;
  onSkip: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>(() => getIntakeAnswers(kit.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sage-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">{kit.icon}</div>
          <h1 className="text-2xl font-bold text-stone-800 mb-2">{kit.name}</h1>
          <p className="text-stone-500 text-sm">A couple of details specific to this Kit.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 space-y-5">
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
            onClick={() => onSave(answers)}
            className="w-full bg-sage-500 hover:bg-sage-600 text-white font-medium py-3 rounded-xl transition-colors"
          >
            Save & start chatting →
          </button>
          <button
            onClick={onSkip}
            className="w-full text-stone-400 text-sm py-1 hover:text-stone-600"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
