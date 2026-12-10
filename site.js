/* Progressive enhancement only. Navigation also works without JavaScript. */
(() => {
  const menu = document.querySelector('.mobile-menu');
  const toggle = menu?.querySelector('summary');
  const close = (restoreFocus = false) => {
    if (!menu?.open) return;
    menu.open = false;
    if (restoreFocus) toggle.focus();
  };
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.open) {
      close(true);
      event.preventDefault();
    }
  });
  document.addEventListener('click', event => {
    if (menu?.open && !menu.contains(event.target)) close();
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => close()));
  window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
    if (event.matches) close();
  });
  const printDetails = new Map();
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.planner-checklist').forEach(details => {
      printDetails.set(details, details.open);
      details.open = true;
    });
  });
  window.addEventListener('afterprint', () => {
    printDetails.forEach((wasOpen, details) => { details.open = wasOpen; });
    printDetails.clear();
  });
})();
