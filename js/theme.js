// Runs in <head> so the saved theme applies before first paint.
const store = {
  get() { try { return localStorage.getItem('theme'); } catch { return null; } },
  set(v) { try { v ? localStorage.setItem('theme', v) : localStorage.removeItem('theme'); } catch {} }
};
const systemTheme = () => matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
const saved = store.get();
document.documentElement.dataset.theme = ['light', 'dark'].includes(saved) ? saved : 'dark';
