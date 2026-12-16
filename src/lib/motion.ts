import { createOrbitalField } from './orbitalField';

/** One preference for decorative motion; OS reduced motion always wins. */
export function wireMotion() {
  const root = document.documentElement;
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]');
  const fields = new Map([...document.querySelectorAll<HTMLElement>('[data-kinetic]')].map(el => [el, createOrbitalField(el)]));
  let paused = false;
  try { paused = localStorage.getItem('m3mm-motion') === 'paused'; } catch { /* Storage is optional. */ }
  function render() {
    const enabled = !query.matches && !paused;
    root.dataset.motion = enabled ? 'full' : 'paused';
    fields.forEach((field, el) => field.sync(enabled, el.dataset.inView === 'true'));
    buttons.forEach(button => {
      button.hidden = false;
      button.disabled = query.matches;
      button.setAttribute('aria-pressed', String(!enabled));
      button.textContent = query.matches ? 'Motion reduced' : enabled ? 'Pause motion' : 'Resume motion';
    });
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('m3mm-motion', paused ? 'paused' : 'full'); } catch { /* Still works this visit. */ }
    render();
  }));
  query.addEventListener('change', render);
  render();
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const el = entry.target as HTMLElement;
      el.dataset.inView = String(entry.isIntersecting);
      fields.get(el)?.sync(root.dataset.motion === 'full', entry.isIntersecting);
    });
  });
  document.querySelectorAll('[data-kinetic]').forEach(el => observer.observe(el));
}
