/*
 * Progressive enhancements only. Every feature below is optional: with
 * JavaScript disabled the page is fully readable and navigable.
 *
 *   1. Mobile navigation disclosure
 *   2. Current-section indicator in the navigation
 *   3. Copy email address to clipboard
 *   4. Footer year
 */

const DESKTOP_QUERY = window.matchMedia('(width >= 56rem)');

/* 1. Mobile navigation ---------------------------------------------------- */

function initNavigation() {
  const toggle = document.querySelector('.site-nav__toggle');
  const list = document.getElementById(toggle?.getAttribute('aria-controls') ?? '');
  if (!toggle || !list) return;

  const label = toggle.querySelector('.site-nav__toggle-label');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (open, { restoreFocus = false } = {}) => {
    toggle.setAttribute('aria-expanded', String(open));
    list.toggleAttribute('data-open', open);
    if (label) label.textContent = open ? 'Close' : 'Menu';
    if (!open && restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Following a link closes the menu; the browser handles the scroll.
  list.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) setOpen(false, { restoreFocus: true });
  });

  // Close when focus or a pointer leaves the navigation.
  document.addEventListener('pointerdown', (event) => {
    if (isOpen() && !event.target.closest('.site-nav')) setOpen(false);
  });
  list.addEventListener('focusout', (event) => {
    if (isOpen() && !event.relatedTarget?.closest('.site-nav')) setOpen(false);
  });

  DESKTOP_QUERY.addEventListener('change', () => setOpen(false));
}

/* 2. Current-section indicator ------------------------------------------- */

function initSectionIndicator() {
  if (!('IntersectionObserver' in window)) return;

  const links = new Map(
    [...document.querySelectorAll('.site-nav__list a[href^="#"]')].map((link) => [
      link.getAttribute('href').slice(1),
      link,
    ]),
  );
  const sections = [...links.keys()]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (!sections.length) return;

  const visible = new Set();

  const update = () => {
    // The first section (in document order) that crosses the reading line wins.
    const current = sections.find((section) => visible.has(section));
    for (const [id, link] of links) {
      if (current && id === current.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };

  // A thin band near the top of the viewport acts as the "reading line".
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    },
    { rootMargin: '-30% 0px -65% 0px' },
  );

  sections.forEach((section) => observer.observe(section));
}

/* 3. Copy email ----------------------------------------------------------- */

function initCopyButtons() {
  if (!navigator.clipboard?.writeText) return; // Leave the button hidden.

  document.querySelectorAll('[data-copy]').forEach((button) => {
    const label = button.querySelector('.copy-button__label');
    const status = button.parentElement.querySelector('.copy-status');
    const idleText = label?.textContent ?? '';
    let resetTimer;

    button.hidden = false;
    button.addEventListener('click', async () => {
      clearTimeout(resetTimer);
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.dataset.state = 'copied';
        if (label) label.textContent = 'Copied';
        if (status) status.textContent = 'Email address copied to clipboard.';
      } catch {
        delete button.dataset.state;
        if (status) {
          status.textContent = `Couldn’t copy automatically. The address is ${button.dataset.copy}.`;
        }
      }
      resetTimer = setTimeout(() => {
        delete button.dataset.state;
        if (label) label.textContent = idleText;
        if (status) status.textContent = '';
      }, 4000);
    });
  });
}

/* 4. Footer year ---------------------------------------------------------- */

function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = year;
  });
}

initNavigation();
initSectionIndicator();
initCopyButtons();
initYear();
