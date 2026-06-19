import { BusinessProfile, profileToPromptBlock } from './profile';

export function getIntakeAnswers(kitId: string): Record<string, string> {
  try {
    const raw = localStorage.getItem(`hatch_intake_${kitId}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveIntakeAnswers(kitId: string, answers: Record<string, string>): void {
  localStorage.setItem(`hatch_intake_${kitId}`, JSON.stringify(answers));
}

export function getRemixes(kitId: string): string[] {
  try {
    const raw = localStorage.getItem(`hatch_remixes_${kitId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRemixes(kitId: string, remixes: string[]): void {
  localStorage.setItem(`hatch_remixes_${kitId}`, JSON.stringify(remixes));
}

export function buildSystemPrompt(
  baseInstructions: string,
  profile: BusinessProfile | null,
  kitAnswers: Record<string, string>,
  remixes: string[]
): string {
  let prompt = baseInstructions;

  if (profile) {
    const block = profileToPromptBlock(profile);
    if (block) {
      prompt += '\n\nBusiness profile:\n' + block;
    }
  }

  const filledAnswers = Object.entries(kitAnswers).filter(([, v]) => v.trim());
  if (filledAnswers.length > 0) {
    prompt += '\n\nAdditional details:\n';
    prompt += filledAnswers.map(([k, v]) => `${k}: ${v}`).join('\n');
  }

  if (remixes.length > 0) {
    prompt += '\n\nUser customizations (always follow these):\n';
    prompt += remixes.join('\n');
  }

  return prompt;
}
