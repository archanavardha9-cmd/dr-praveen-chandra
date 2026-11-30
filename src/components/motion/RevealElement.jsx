import { Children, cloneElement, isValidElement, useCallback } from 'react';
import { useRevealElement } from '../hooks/useRevealElement';

/**
 * Wraps a single element with per-element viewport reveal.
 * Starts hidden, reveals when entering viewport, hides when leaving.
 * Replays on every re-entry.
 *
 * Usage: <RevealElement enterFrom="up" delay={0.1}><h1>Heading</h1></RevealElement>
 */
function RevealElement({ children, enterFrom = 'up', delay = 0 }) {
  const revealRef = useRevealElement({ enterFrom, delay });

  const child = Children.only(children);
  if (!isValidElement(child)) return child;

  const refCallback = useCallback((node) => {
    revealRef(node);
  }, [revealRef]);

  return cloneElement(child, { ref: refCallback });
}

export default RevealElement;
