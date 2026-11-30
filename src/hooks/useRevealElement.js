import { useEffect, useRef, useCallback } from 'react';

/**
 * Per-element viewport reveal using IntersectionObserver.
 * Manages visibility by directly toggling CSS classes on the DOM element
 * (bypassing React's render cycle so observer-driven changes aren't overridden).
 *
 * Element must have `data-reveal` attribute set. Initial hidden state is
 * applied via inline style on first render to prevent flash.
 *
 * @param {Object} options
 * @param {number} options.threshold - IntersectionObserver threshold
 * @param {string} options.rootMargin - margin around viewport
 * @param {string} options.enterFrom - reveal direction: 'up', 'down', 'left', 'right', 'scale', 'fade'
 * @param {number} options.delay - stagger delay in seconds
 * @returns {ref} callback ref to attach to the element
 */
export function useRevealElement({
  threshold = 0.1,
  rootMargin = '0px 0px -10% 0px',
  enterFrom = 'up',
  delay = 0,
} = {}) {
  const elRef = useRef(null);
  const obsRef = useRef(null);

  const observe = useCallback((el) => {
    if (!el) return;

    // Initial hidden state (prevents flash before observer attaches)
    const baseTransform =
      enterFrom === 'scale'
        ? 'scale(0.9)'
        : enterFrom === 'fade'
          ? 'scale(1)'
          : 'translateY(26px)';
    const baseFilter = enterFrom === 'fade' ? 'blur(10px)' : 'none';

    el.style.visibility = 'hidden';
    el.style.opacity = '0';
    el.style.transform = baseTransform;
    el.style.filter = baseFilter;
    el.style.transition = 'none';
    el.dataset.revealDelay = String(delay);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target;
          if (entry.isIntersecting) {
            // Reveal: apply animated styles
            target.style.visibility = 'visible';
            target.style.opacity = '1';
            target.style.transform = 'translateY(0) scale(1)';
            target.style.filter = 'none';
            target.style.transition = `all 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;
          } else {
            // Hide when leaving (replay on re-entry)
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

    observer.observe(el);
    obsRef.current = observer;

    return () => {
      observer.disconnect();
      obsRef.current = null;
    };
  }, [threshold, rootMargin, enterFrom, delay]);

  return useCallback((node) => {
    elRef.current = node;
    if (node) {
      observe(node);
    }
    return () => {
      if (obsRef.current) {
        obsRef.current.disconnect();
        obsRef.current = null;
      }
    };
  }, [observe]);
}

export default useRevealElement;
