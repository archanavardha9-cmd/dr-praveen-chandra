import { forwardRef } from 'react';
import { useViewportReveal } from '../hooks/useViewportReveal';

/**
 * Wraps any element with per-element viewport reveal.
 * Child starts hidden, reveals when it enters viewport, hides when it leaves.
 */
const RevealWrapper = forwardRef(({ children, className, style, enterFrom = 'up', delay = 0, ...props }, ref) => {
  const [elRef, state] = useViewportReveal({ enterFrom, delay });

  const baseTransform = enterFrom === 'scale' ? 'scale(0.9)' : 'translateY(24px)';
  const baseFilter = enterFrom === 'fade' ? 'blur(8px)' : 'none';

  const revealStyle = {
    ...style,
    opacity: state.visible ? 1 : 0,
    visibility: state.visible ? 'visible' : 'hidden',
    transform: state.visible ? 'translateY(0) scale(1)' : baseTransform,
    filter: state.visible ? 'none' : baseFilter,
    transition: state.visible ? 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
  };

  return (
    <div
      ref={(node) => {
        ref && ref(node);
        elRef.current = node;
      }}
      className={className}
      style={revealStyle}
      {...props}
    >
      {children}
    </div>
  );
});

RevealWrapper.displayName = 'RevealWrapper';

export default RevealWrapper;
