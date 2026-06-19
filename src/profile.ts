export interface BusinessProfile {
  ownerName: string;
  businessName: string;
  whatYouOffer: string;
  brandVibe: string;
  platforms: string;
  location: string;
  thingsToAvoid: string;
}

export const EMPTY_PROFILE: BusinessProfile = {
  ownerName: '',
  businessName: '',
  whatYouOffer: '',
  brandVibe: '',
  platforms: '',
  location: '',
  thingsToAvoid: '',
};

export function getProfile(): BusinessProfile | null {
  try {
    const raw = localStorage.getItem('hatch_profile');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveProfile(profile: BusinessProfile): void {
  localStorage.setItem('hatch_profile', JSON.stringify(profile));
}

export function hasProfile(): boolean {
  const p = getProfile();
  return !!p && !!p.businessName.trim();
}

export function profileToPromptBlock(profile: BusinessProfile): string {
  const lines: string[] = [];
  if (profile.ownerName) lines.push(`Owner name: ${profile.ownerName}`);
  if (profile.businessName) lines.push(`Business name: ${profile.businessName}`);
  if (profile.whatYouOffer) lines.push(`What they offer: ${profile.whatYouOffer}`);
  if (profile.brandVibe) lines.push(`Brand vibe: ${profile.brandVibe}`);
  if (profile.platforms) lines.push(`Active platforms: ${profile.platforms}`);
  if (profile.location) lines.push(`Location: ${profile.location}`);
  if (profile.thingsToAvoid) lines.push(`Always avoid: ${profile.thingsToAvoid}`);
  return lines.join('\n');
}
