import { Children, cloneElement, isValidElement } from 'react';

/**
 * Splits text into words, each wrapped in a span with data-reveal-el so that
 * a parent RevealSection can reveal each word individually as it enters the
 * viewport.
 */
export function RevealText({ text, className, style, ...props }) {
  if (!text) return null;
  const words = text.split(/\s+/);
  return (
    <span className={className} style={style} {...props}>
      {words.map((word, idx) => (
        <span
          key={idx}
          data-reveal-el
          data-reveal-delay={(idx * 0.04).toFixed(2)}
          style={{
            visibility: 'hidden',
            opacity: 0,
            transform: 'translateY(12px)',
            filter: 'none',
            transition: 'none',
            display: 'inline-block',
          }}
        >
          {word}{idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

export default RevealText;
