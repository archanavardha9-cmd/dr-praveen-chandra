/**
 * Applies per-element viewport reveal to all content elements within a section.
 * Each element (h1-h6, p, img) gets its own IntersectionObserver:
 * hidden before entering viewport, reveals on enter, hides on leave,
 * replays on every re-entry. No JSX structural changes required.
 */
export function applySectionReveal(
  sectionEl,
  {
    enterFrom = 'up',
    stagger = 0.05,
    threshold = 0.1,
    rootMargin = '0px 0px -10% 0px',
  } = {}
) {
  if (!sectionEl) return () => {};

  const baseTransform =
    enterFrom === 'scale'
      ? 'scale(0.9)'
      : enterFrom === 'fade'
        ? 'scale(1)'
        : enterFrom === 'left'
          ? 'translateX(-26px)'
          : enterFrom === 'right'
            ? 'translateX(26px)'
            : 'translateY(26px)';
  const baseFilter = enterFrom === 'fade' ? 'blur(10px)' : 'none';

  const revealSelectors =
    'h1, h2, h3, h4, h5, h6, p, img, .section-kicker, .section-heading, .section-lead';

  // Collect all revealable elements
  const elements = sectionEl.querySelectorAll(revealSelectors);

  // Strictly hide all before any render flash
  elements.forEach((el, idx) => {
    el.dataset.revealDelay = (idx * stagger).toFixed(2);
    el.style.visibility = 'hidden';
    el.style.opacity = '0';
    el.style.transform = baseTransform;
    el.style.filter = baseFilter;
    el.style.transition = 'none';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const target = entry.target;
        const delay = parseFloat(target.dataset.revealDelay || '0');

        if (entry.isIntersecting) {
          target.style.visibility = 'visible';
          target.style.opacity = '1';
          target.style.transform = 'translateY(0) scale(1)';
          target.style.filter = 'none';
          target.style.transition = `all 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;
        } else {
          target.style.visibility = 'hidden';
          target.style.opacity = '0';
          target.style.transform = baseTransform;
          target.style.filter = baseFilter;
          target.style.transition = 'none';
        }
      });
    },
    { threshold, rootMargin }
  );

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}

export default applySectionReveal;
