import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Per-element viewport reveal using IntersectionObserver.
 * Elements start visually hidden (opacity:0, y-offset). When they enter the
 * viewport they reveal with a staggered animation; when they leave they hide
 * again. Reveals replay every time the element re-enters.
 *
 * @param {Object} options
 * @param {number} options.threshold - IntersectionObserver threshold (0-1)
 * @param {string} options.rootMargin - margin around viewport
 * @param {boolean} options.replay - replay on every re-entry (default true)
 * @param {string} options.enterFrom - reveal direction: 'up', 'down', 'left', 'right', 'scale', 'fade'
 * @param {number} options.delay - stagger delay in seconds
 * @returns {[ref, { visible, entering, exit }]} ref to attach, visibility state
 */
export function useViewportReveal({
  threshold = 0.12,
  rootMargin = '0px 0px -8% 0px',
  replay = true,
  enterFrom = 'up',
  delay = 0,
} = {}) {
  const [state, setState] = useState({
    visible: false,
    entering: false,
    exited: true,
  });
  const elRef = useRef(null);
  const obsRef = useRef(null);
  const animRef = useRef(null);
  const delayRef = useRef(delay);

  const cleanup = useCallback(() => {
    if (obsRef.current) {
      obsRef.current.disconnect();
      obsRef.current = null;
    }
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return undefined;

    // Start strictly hidden before any render/flash
    el.style.opacity = '0';
    el.style.visibility = 'hidden';
    el.style.transition = 'none';

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        const isIntersecting = entry.isIntersecting;

        if (isIntersecting) {
          // Element entered viewport — reveal
          setState((prev) => {
            if (prev.visible && !replay) return prev;
            return { visible: true, entering: true, exited: false };
          });

          // Trigger the CSS animation frame
          animRef.current = requestAnimationFrame(() => {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
            el.style.transition = 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
            el.style.transform = 'translateY(0) scale(1)';
            el.style.filter = 'none';
            el.style['--reveal-delay'] = `${delayRef.current}s`;

            animRef.current = requestAnimationFrame(() => {
              setState((prev) => ({ ...prev, entering: false }));
            });
          });
        } else if (replay || !state.visible) {
          // Element left viewport — hide
          setState((prev) => ({ visible: false, entering: false, exited: true }));

          animRef.current = requestAnimationFrame(() => {
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
            el.style.transition = 'none';

            const revealDir = enterFrom === 'scale' ? 'scale(0.9)' : 'translateY(24px)';
            const blurDir = enterFrom === 'fade' ? 'blur(8px)' : 'none';
            el.style.transform = revealDir;
            el.style.filter = blurDir;
          });
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    obsRef.current = observer;

    return cleanup;
  }, [threshold, rootMargin, replay, enterFrom, delay, state.visible, cleanup]);

  return [elRef, state];
}

export default useViewportReveal;
