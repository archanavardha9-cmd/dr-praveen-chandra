// HeartAnimation.jsx – Scroll-scrubbed cardiac ECG baseline overlay
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeartAnimation.css';

gsap.registerPlugin(ScrollTrigger);

export default function HeartAnimation({ variant = 'ecg', className = '' }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = svg?.querySelector('.ecg-stroke');
    if (!svg || !path) return undefined;

    const len = path.getTotalLength?.() || 900;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: svg.closest('section') || svg,
            start: 'top 90%',
            end: 'center 45%',
            scrub: 0.6,
          },
        });
      });
      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      path.style.strokeDashoffset = '0';
    });

    return () => mm.revert();
  }, []);

  if (variant !== 'ecg') return null;

  return (
    <div className={`heart-bg-layer ${className}`} aria-hidden="true">
      <svg ref={svgRef} viewBox="0 0 1200 120" className="heart-bg-svg" preserveAspectRatio="none">
        <path
          className="ecg-stroke"
          d="M0,64 L260,64 L282,52 L298,64 L340,64 L354,84 L372,22 L392,98 L410,56 L426,64 L760,64 L782,52 L798,64 L840,64 L854,84 L872,22 L892,98 L910,56 L926,64 L1200,64"
          fill="none"
          stroke="rgba(0, 91, 148, 0.2)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
