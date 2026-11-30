import { useEffect, useRef, useCallback, Children, cloneElement, isValidElement } from 'react';

/**
 * RevealSection wraps a section's content and applies per-element viewport
 * visibility to every revealable child (headings, paragraphs, images, cards,
 * buttons, stats, chips, etc.). Each element gets its own IntersectionObserver:
 * hidden before entering, reveals on enter, hides on leave, replays on re-entry.
 *
 * Usage:
 *   <RevealSection enterFrom="up" stagger={0.06}>
 *     <h2>Heading</h2>
 *     <p>Paragraph</p>
 *     <img src="..." />
 *     <Button />
 *   </RevealSection>
 */
export function RevealSection({
  children,
  enterFrom = 'up',
  stagger = 0.05,
  threshold = 0.1,
  rootMargin = '0px 0px -10% 0px',
  className,
  style,
}) {
  const containerRef = useRef(null);
  const observerRef = useRef(null);
  const childArray = Children.toArray(children).filter(isValidElement);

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

  // Selectors for elements that should receive individual reveal (content only, not interactive controls)
  const revealSelectors =
    'h1, h2, h3, h4, h5, h6, p, img, .card, .box, .item, .tile, .stat-box, .fact-box, .label, .value, .desc, .copy, .kicker, .lead, .heading, .title, .meta, .caption, .badge, .tag, .section-kicker, .section-heading, .section-lead';

  const hideAll = useCallback((container) => {
    if (!container) return;
    container.querySelectorAll('[data-reveal-el]').forEach((el) => {
      el.style.visibility = 'hidden';
      el.style.opacity = '0';
      el.style.transform = baseTransform;
      el.style.filter = baseFilter;
      el.style.transition = 'none';
    });
  }, [baseTransform, baseFilter]);

  const setupObserver = useCallback((container) => {
    if (!container) return undefined;

    hideAll(container);

    // Tag all revealable descendants
    const elements = container.querySelectorAll(revealSelectors);
    elements.forEach((el, idx) => {
      if (!el.dataset.revealEl) {
        el.dataset.revealEl = '1';
        el.dataset.revealDelay = (idx * stagger).toFixed(2);
      }
    });

    const revealEls = container.querySelectorAll('[data-reveal-el]');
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

    revealEls.forEach((el) => observer.observe(el));
    observerRef.current = observer;
    return () => observer.disconnect();
  }, [stagger, threshold, rootMargin, baseTransform, baseFilter, hideAll, revealSelectors]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      hideAll(container);
    }
    return setupObserver(container);
  }, [setupObserver, hideAll]);

  // Wrap direct children; RevealSection's observer will find all revealable descendants
  const revealChildren = childArray.map((child, idx) => {
    return cloneElement(child, {
      key: String(child.key || idx),
      style: {
        ...child.props.style,
        visibility: 'hidden',
        opacity: 0,
        transform: baseTransform,
        filter: baseFilter,
        transition: 'none',
      },
    });
  });

  return (
    <div ref={containerRef} className={className} style={style}>
      {revealChildren}
    </div>
  );
}

export default RevealSection;
