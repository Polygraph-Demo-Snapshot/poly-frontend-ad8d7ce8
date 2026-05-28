export const APP_TITLE_FALLBACK = 'PolyShopping';

interface AppTitleResponse {
  title: string;
}

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getAppTitle(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/app-title`);
  if (!res.ok) throw new Error('Failed to fetch app title');

  const data = (await res.json()) as AppTitleResponse;
  if (typeof data.title !== 'string' || data.title.trim().length === 0) {
    throw new Error('Invalid app title response');
  }

  return data.title;
}
