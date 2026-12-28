import { describe, expect, it } from 'vitest';
import { loadPage } from './helpers/page-scripts';

// The nav is now open by default at both sizes. Crossing the 1000px
// breakpoint preserves an existing nav focus; if the mobile toggle hides,
// move focus to the current nav link rather than losing keyboard focus.
describe('header focus across the nav breakpoint', () => {
  it('keeps the nav expanded and preserves nav-link focus on mobile', () => {
    const { navLinks, menu, nav, doc, setDesktop } = loadPage();
    navLinks[1].focus();
    setDesktop(false);
    expect(menu.getAttribute('aria-expanded')).toBe('true');
    expect(nav.getAttribute('data-open')).not.toBeNull();
    expect(doc.activeElement).toBe(navLinks[1]);
  });

  it('moves focus from the Menu button to the current nav link when the button hides', () => {
    const { navLinks, menu, doc, click, setDesktop } = loadPage();
    setDesktop(false);
    navLinks[1].setAttribute('aria-current', 'page');
    click(menu);
    menu.focus();
    setDesktop(true);
    expect(menu.getAttribute('aria-expanded')).toBe('true');
    expect(doc.activeElement).toBe(navLinks[1]);
  });

  it('opens by default and permits manual collapse and re-expansion', () => {
    const { menu, nav, click, setDesktop } = loadPage();
    setDesktop(false);
    expect(menu.getAttribute('aria-expanded')).toBe('true');
    click(menu);
    expect(menu.getAttribute('aria-expanded')).toBe('false');
    expect(nav.getAttribute('data-open')).toBeNull();
    click(menu);
    expect(menu.getAttribute('aria-expanded')).toBe('true');
    expect(nav.getAttribute('data-open')).not.toBeNull();
  });

  it('leaves focus alone when it is elsewhere on the page', () => {
    const { chat, doc, setDesktop } = loadPage();
    chat['chat-trigger'].focus();
    setDesktop(false);
    expect(doc.activeElement).toBe(chat['chat-trigger']);
  });
});
