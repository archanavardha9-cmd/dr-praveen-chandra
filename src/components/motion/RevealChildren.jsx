import { useState, useEffect, useRef, useCallback, Children, cloneElement, isValidElement } from 'react';

/**
 * Reveals each direct child individually as it enters the viewport.
 * Children start strictly hidden (opacity:0, transformed). Each child gets its
 * own IntersectionObserver so it reveals/hides independently based on its own
 * viewport position. Replays on every re-entry.
 */
export function RevealChildren({
  children,
  enterFrom = 'up',
  stagger = 0.05,
  threshold = 0.1,
  rootMargin = '0px 0px -10% 0px',
  className,
  style,
}) {
  const childArray = Children.toArray(children).filter(isValidElement);
  const [revealedIds, setRevealedIds] = useState(new Set());
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef(null);
  const observerRef = useRef(null);

  // Mark as mounted after first render so initial hidden CSS applies
  useEffect(() => {
    setMounted(true);
  }, []);

  const baseTransform =
    enterFrom === 'scale' ? 'scale(0.9)' : enterFrom === 'fade' ? 'scale(1)' : 'translateY(26px)';
  const baseFilter = enterFrom === 'fade' ? 'blur(10px)' : 'none';

  const handleIntersect = useCallback(
    (entries, observer) => {
      entries.forEach((entry) => {
        const el = entry.target;
        const id = el.dataset.revealId;
        if (!id) return;

        if (entry.isIntersecting) {
          setRevealedIds((prev) => {
            if (prev.has(id) && !mounted) return prev;
            const next = new Set(prev);
            next.add(id);
            return next;
          });

          // Apply reveal styles immediately
          el.style.visibility = 'visible';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0) scale(1)';
          el.style.filter = 'none';
          el.style.transition = `all 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${parseFloat(el.dataset.revealDelay || '0')}s`;
        } else {
          // Hide when leaving viewport (replay)
          setRevealedIds((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
          });

          el.style.visibility = 'hidden';
          el.style.opacity = '0';
          el.style.transform = baseTransform;
          el.style.filter = baseFilter;
          el.style.transition = 'none';
        }
      });
    },
    [mounted, baseTransform, baseFilter]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    // Strictly hide all children before any render flash
    childArray.forEach((child, idx) => {
      const el = container.querySelector(`[data-reveal-id="${child.key || idx}"]`);
      if (el) {
        el.style.visibility = 'hidden';
        el.style.opacity = '0';
        el.style.transform = baseTransform;
        el.style.filter = baseFilter;
        el.style.transition = 'none';
      }
    });

    const observer = new IntersectionObserver(handleIntersect, {
      threshold,
      rootMargin,
    });

    childArray.forEach((child, idx) => {
      const id = String(child.key || idx);
      const el = container.querySelector(`[data-reveal-id="${id}"]`);
      if (el) {
        el.dataset.revealId = id;
        el.dataset.revealDelay = (idx * stagger).toFixed(2);
        observer.observe(el);
      }
    });

    observerRef.current = observer;
    return () => observer.disconnect();
  }, [childArray, stagger, threshold, rootMargin, handleIntersect, baseTransform, baseFilter]);

  const revealChildren = childArray.map((child, idx) => {
    const id = String(child.key || idx);
    const isRevealed = revealedIds.has(id);
    const delay = idx * stagger;

    return cloneElement(child, {
      key: id,
      'data-reveal-id': id,
      'data-reveal-delay': delay.toFixed(2),
      style: {
        ...child.props.style,
        visibility: isRevealed || !mounted ? 'hidden' : 'hidden',
        opacity: isRevealed ? 1 : 0,
        transform: isRevealed ? 'translateY(0) scale(1)' : baseTransform,
        filter: isRevealed ? 'none' : baseFilter,
        transition: isRevealed ? `all 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s` : 'none',
      },
    });
  });

  return (
    <div ref={containerRef} className={className} style={style}>
      {revealChildren}
    </div>
  );
}

export default RevealChildren;
