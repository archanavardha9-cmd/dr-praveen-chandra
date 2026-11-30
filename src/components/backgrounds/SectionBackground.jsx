// SectionBackground.jsx – Coordinated scroll-reactive background + optional parallax medical backdrop
import ScrollSceneCanvas from './ScrollSceneCanvas';
import './SectionBackground.css';

export default function SectionBackground({
  variant = 'cardiac-particles',
  theme = 'light',
  className = '',
  focalX = 0.5,
  focalY = 0.5,
  density = 1,
  backdropImage = null,
  showEcgTrace = false,
}) {
  return (
    <div className={`sec-bg-layer sec-bg-layer--${theme} ${className}`.trim()} aria-hidden="true">
      {backdropImage && (
        <div className="sec-bg-cine-media">
          <img src={backdropImage} alt="" loading="lazy" />
        </div>
      )}

      <div className="sec-bg-gradient-drift" />

      <ScrollSceneCanvas
        variant={variant}
        theme={theme}
        focalX={focalX}
        focalY={focalY}
        density={density}
      />

      {showEcgTrace && (
        <svg viewBox="0 0 1200 120" className="sec-bg-ecg-svg" preserveAspectRatio="none">
          <path
            className="sec-bg-ecg-path"
            d="M0,64 L210,64 L232,52 L248,64 L290,64 L305,84 L323,22 L343,98 L361,56 L377,64 L740,64 L762,52 L778,64 L820,64 L835,84 L853,22 L873,98 L891,56 L907,64 L1200,64"
            fill="none"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
