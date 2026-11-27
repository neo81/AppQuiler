export type Appearance = 'auto' | 'light' | 'dark';
const key = 'appquiler-appearance';
const media = window.matchMedia('(prefers-color-scheme: dark)');
let current: Appearance = 'auto';
export function getAppearance(): Appearance {
  try { const value = localStorage.getItem(key); return value === 'light' || value === 'dark' ? value : 'auto'; } catch { return current; }
}
export function applyAppearance(value: Appearance) {
  current = value;
  const dark = value === 'dark' || (value === 'auto' && media.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#171d1b' : '#142c38');
}
export function setAppearance(value: Appearance) {
  try { localStorage.setItem(key, value); } catch { /* Keep the selection for this session. */ }
  applyAppearance(value);
}
export function initializeAppearance() {
  applyAppearance(getAppearance());
  media.addEventListener('change', () => { if (current === 'auto') applyAppearance('auto'); });
}
