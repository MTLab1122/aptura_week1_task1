/**
 * Navbar mobile toggle behavior.
 * Handles open/close, close-on-link-click, close-on-outside-click,
 * close-on-Escape, and resetting state when resizing past the desktop breakpoint.
 */

const DESKTOP_BREAKPOINT_PX = 768;

function initNavbar(): void {
  const toggle = document.getElementById('navToggle') as HTMLButtonElement | null;
  const menu = document.getElementById('navMenu') as HTMLDivElement | null;

  if (!toggle || !menu) return;

  const isOpen = (): boolean => toggle.getAttribute('aria-expanded') === 'true';

  const openMenu = (): void => {
    menu.classList.remove('translate-x-full');
    menu.classList.add('translate-x-0');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('overflow-hidden');
  };

  const closeMenu = (): void => {
    menu.classList.remove('translate-x-0');
    menu.classList.add('translate-x-full');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('overflow-hidden');
  };

  toggle.addEventListener('click', () => {
    isOpen() ? closeMenu() : openMenu();
  });

  menu.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event: MouseEvent) => {
    if (!isOpen()) return;
    const target = event.target as Node;
    const clickedInsideMenu = menu.contains(target);
    const clickedToggle = toggle.contains(target);
    if (!clickedInsideMenu && !clickedToggle) closeMenu();
  });

  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen()) {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= DESKTOP_BREAKPOINT_PX && isOpen()) closeMenu();
  });
}

initNavbar();
