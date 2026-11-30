// Media.jsx – Widescreen Screening Theater Hero, Video Library Stage, Broadsheet Press Archive & Clinical Mosaic
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoModal from '../../components/media/VideoModal';
import AppointmentButton from '../../components/common/AppointmentButton';
import SplitHeading from '../../components/motion/SplitHeading';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { useAutoCycle } from '../../hooks/useAutoCycle';
import {
  MEDIA_VIDEOS,
  PHOTO_GALLERY,
  NEWS_ARTICLES,
  DOCTOR,
} from '../../data/doctorData';
import './Media.css';

gsap.registerPlugin(ScrollTrigger);

const VIDEO_TABS = [
  { id: 'procedure', label: 'Procedure Guides' },
  { id: 'patient-story', label: 'Patient Stories' },
  { id: 'informational', label: 'Doctor Talks' },
  { id: 'media', label: 'Ceremony & Telemedicine' },
];

const MAIN_GRAPHIC_IMAGE_MAP = {
  procedure: '/images/treatments/valve-replacement-tavi.webp',
  'patient-story': '/images/doctor/dr-praveen-consultation.webp',
  informational: '/images/doctor/dr-praveen-speaking.webp',
  media: '/images/doctor/dr-praveen-award-podium.webp',
};

export default function Media() {
  const [modalVideo, setModalVideo] = useState(null);
  const [activeTab, setActiveTab] = useState('procedure');
  const [activeInlineVideo, setActiveInlineVideo] = useState(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const [newsIndex, setNewsIndex] = useState(0);
  const [newsDirection, setNewsDirection] = useState(1);
  const [isNewsPaused, setIsNewsPaused] = useState(false);

  const [photoIndex, setPhotoIndex] = useState(0);
  const pageRef = useRef(null);

  const heroVideos = MEDIA_VIDEOS.slice(0, 4);
  const heroCycle = useAutoCycle(heroVideos.length, 6500);
  const currentHeroVideo = heroVideos[heroCycle.activeIndex];
  const filteredVideos = MEDIA_VIDEOS.filter((v) => v.type === activeTab);

  useEffect(() => {
    if (isNewsPaused) return;
    const timer = setInterval(() => {
      setNewsDirection((d) => -d);
      setNewsIndex((prev) => (prev + 1) % NEWS_ARTICLES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isNewsPaused]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % PHOTO_GALLERY.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const handleManualNewsChange = (dir) => {
    setIsNewsPaused(true);
    setNewsDirection(dir);
    setNewsIndex((prev) => {
      if (dir > 0) return (prev + 1) % NEWS_ARTICLES.length;
      return (prev - 1 + NEWS_ARTICLES.length) % NEWS_ARTICLES.length;
    });
    setTimeout(() => setIsNewsPaused(false), 9000);
  };

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // ── 1. SCREENING THEATER SPLIT HERO — Opposing entrance + aperture uncover ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.med-hero-kicker', { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45 }, 0.04)
          .fromTo(
            '.med-hero-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.56, stagger: 0.04 },
            0.08
          )
          .fromTo('.med-hero-lead', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.2)
          .fromTo('.med-hero-actions > *', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.26)
          .fromTo('.med-hero-reel-cue', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.44 }, 0.34)
          .fromTo(
            '.med-hero-stage-card',
            { clipPath: 'inset(0 0 0 100% round 22px)', scale: 1.04, opacity: 0 },
            { clipPath: 'inset(0 0 0 0% round 22px)', scale: 1, opacity: 1, duration: 0.72 },
            0.08
          )
          .fromTo('.med-hero-filmstrip-thumb', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06 }, 0.3);

        // Scroll parallax on theater frame
        gsap.to('.med-hero-stage-card', {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.media-cinema-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        // ── 2. VIDEO SPOTLIGHT + DECK — Spatial header converge & curtain uncover ──
        const dirTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.media-archive-stage',
            start: 'top 90%',
            end: 'bottom 10%',
            scrub: 0.7,
          },
        });

        dirTl
          .fromTo('.media-stage-header .section-heading', { x: -42 }, { x: 0, duration: 0.32, ease: 'power2.out' }, 0)
          .fromTo('.media-filter-tabs', { x: 42 }, { x: 0, duration: 0.32, ease: 'power2.out' }, 0)
          .fromTo(
            '.med-main-display-stage',
            { scale: 0.9, y: 36, clipPath: 'inset(5% 3% 5% 3% round 22px)' },
            { scale: 1.01, y: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 0.36, ease: 'power2.out' },
            0
          )
          .fromTo('.med-cards-deck-grid', { y: 34 }, { y: 0, duration: 0.36 }, 0.05)
          .to('.med-main-display-stage', { scale: 1, y: 0, duration: 0.34 }, 0.36)
          .to('.med-main-display-stage', { scale: 0.94, y: -22, duration: 0.3 }, 0.7)
          .to('.med-cards-deck-grid', { y: -14, duration: 0.3 }, 0.7);

        // ── 3. BROADSHEET PRESS ARCHIVE — Centerpiece + Flanking Wings spread ──
        const newsTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.media-news-stage',
            start: 'top 90%',
            end: 'bottom 10%',
            scrub: 0.7,
          },
        });

        newsTl
          .fromTo('.news-stage-header .section-heading', { y: -28 }, { y: 0, duration: 0.32 }, 0)
          .fromTo('.news-opposing-stage', { scale: 0.88, y: 40 }, { scale: 1.01, y: 0, duration: 0.36 }, 0.02)
          .fromTo('.news-wing-prev', { x: -64, rotate: -6 }, { x: 0, rotate: -2.5, duration: 0.36 }, 0.04)
          .fromTo('.news-wing-next', { x: 64, rotate: 6 }, { x: 0, rotate: 2.5, duration: 0.36 }, 0.04)
          .to('.news-opposing-stage', { scale: 1, y: 0, duration: 0.34 }, 0.36)
          .to('.news-opposing-stage', { scale: 0.92, y: -24, duration: 0.3 }, 0.7);

        // ── 4. 5-PHOTO MOSAIC — Iris aperture uncover & rail parallax ──
        const galTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.media-zigzag-gallery',
            start: 'top 90%',
            end: 'bottom 10%',
            scrub: 0.7,
          },
        });

        galTl
          .fromTo('.gal-stage-header .section-heading', { y: -28 }, { y: 0, duration: 0.32 }, 0)
          .fromTo(
            '.photo-shared-viewport',
            { scale: 0.9, y: 38, clipPath: 'inset(7% 8% 7% 8% round 22px)' },
            { scale: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 0.38 },
            0
          )
          .fromTo('.photo-mosaic-rail', { x: 48 }, { x: 0, duration: 0.36 }, 0.04)
          .to('.photo-shared-viewport', { scale: 1, y: 0, duration: 0.32 }, 0.38)
          .to('.photo-shared-viewport', { scale: 0.94, y: -20, duration: 0.3 }, 0.7)
          .to('.photo-mosaic-rail', { x: -24, duration: 0.3 }, 0.7);

        // ── 5. CONSULTATION CTA RIBBON ──
        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.med-cta-ribbon',
            start: 'top 92%',
            end: 'bottom 15%',
            scrub: 0.65,
          },
        });
        ctaTl
          .fromTo('.med-cta-flex > div:first-child', { x: -55 }, { x: 0, duration: 0.4 }, 0)
          .fromTo('.med-cta-actions', { x: 55 }, { x: 0, duration: 0.4 }, 0)
          .to('.med-cta-flex', { y: 0, scale: 1, duration: 0.35 }, 0.4)
          .to('.med-cta-flex', { y: -14, scale: 0.96, duration: 0.25 }, 0.75);
      }, scopeEl);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray('.med-uniform-video-card');
        if (cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 20, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.4,
              stagger: 0.05,
              clearProps: 'transform,opacity',
              ease: 'power3.out',
            }
          );
        }
      }, scopeEl);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [activeTab]);

  const activeArticle = NEWS_ARTICLES[newsIndex];
  const prevArticle = NEWS_ARTICLES[(newsIndex - 1 + NEWS_ARTICLES.length) % NEWS_ARTICLES.length];
  const nextArticle = NEWS_ARTICLES[(newsIndex + 1) % NEWS_ARTICLES.length];
  const activePhoto = PHOTO_GALLERY[photoIndex];

  return (
    <div ref={pageRef} className="media-root">
      {/* ── 1. WIDESCREEN SCREENING THEATER SPLIT HERO ── */}
      <section className="media-cinema-hero" aria-label="Clinical Cinema Hero">
        <SectionBackground
          variant="cine-reel"
          theme="dark"
          focalX={0.72}
          focalY={0.48}
          backdropImage={currentHeroVideo.thumbnail}
        />

        <div className="container med-z1">
          <div className="med-hero-split">
            <div className="med-hero-copy">
              <div className="med-hero-kicker">
                Clinical Media Archive · Medanta Heart Institute
              </div>
              <SplitHeading as="h1" className="med-hero-title" text="Cardiology Cinema & National Press" />
              <p className="med-hero-lead">
                Procedure explainers, patient recovery journeys, and keynote addresses with Padma Shri Dr. Praveen Chandra at Medanta – The Medicity.
              </p>

              <div className="med-hero-actions">
                <button
                  type="button"
                  className="btn-clinical btn-clinical--light"
                  onClick={() => setModalVideo(currentHeroVideo)}
                >
                  Watch Featured Film ▶
                </button>
                <a
                  href={DOCTOR.medantaMediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-clinical btn-clinical--ghost-light"
                >
                  Medanta Press Desk ↗
                </a>
              </div>

              <div className="med-hero-reel-cue">
                <span className="med-reel-index tabular-nums">
                  REEL 0{heroCycle.activeIndex + 1} / 0{heroVideos.length}
                </span>
                <span className="med-reel-title">{currentHeroVideo.title}</span>
              </div>
            </div>

            <div className="med-hero-theater-col">
              <div
                className="med-hero-stage-card"
                onClick={() => setModalVideo(currentHeroVideo)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setModalVideo(currentHeroVideo);
                  }
                }}
                aria-label={`Play featured video: ${currentHeroVideo.title}`}
              >
                <ResponsiveImage
                  src={currentHeroVideo.thumbnail}
                  alt={currentHeroVideo.title}
                  priority
                  objectFit="cover"
                  objectPosition="center 35%"
                  sizes="(max-width: 960px) 92vw, 560px"
                />
                <div className="med-stage-vignette" aria-hidden="true" />
                <div className="med-stage-overlay-meta">
                  <span className="med-stage-cat">{currentHeroVideo.category}</span>
                  <span className="med-stage-play">Play Screening ▶</span>
                </div>
              </div>

              <div className="med-hero-filmstrip" role="tablist" aria-label="Featured Video Reel Switcher">
                {heroVideos.map((vid, idx) => (
                  <button
                    key={vid.id}
                    type="button"
                    role="tab"
                    aria-selected={heroCycle.activeIndex === idx}
                    className={`med-hero-filmstrip-thumb ${heroCycle.activeIndex === idx ? 'is-active' : ''}`}
                    onClick={() => heroCycle.selectIndex(idx)}
                  >
                    <ResponsiveImage src={vid.thumbnail} alt="" objectFit="cover" sizes="140px" />
                    <span className="med-filmstrip-num tabular-nums">0{idx + 1}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WIDESCREEN VIDEO SPOTLIGHT + MULTI-COLUMN DECK ── */}
      <section className="section media-archive-stage" id="videos" aria-label="Complete Video Archive">
        <SectionBackground variant="cardiac-particles" theme="light" focalX={0.5} focalY={0.42} />

        <div className="container med-z1">
          <div className="media-stage-header">
            <div>
              <div className="section-kicker">Video Directory</div>
              <SplitHeading as="h2" className="section-heading" text="Educational Cardiology Video Library" />
            </div>

            <div className="media-filter-tabs" role="tablist" aria-label="Filter videos by category">
              {VIDEO_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`media-filter-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setActiveInlineVideo(null);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="med-video-spotlight-stack">
            <div className="med-main-display-stage">
              <div className="med-display-mask media-reveal-mask">
                {activeInlineVideo ? (
                  <div className="med-active-video-player">
                    <div className="med-iframe-box">
                      <iframe
                        src={`https://www.youtube.com/embed/${activeInlineVideo.youtubeId}?autoplay=1&rel=0`}
                        title={activeInlineVideo.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <div className="med-active-video-bar">
                      <div>
                        <span className="med-active-tag tabular-nums">
                          {activeInlineVideo.category} · {activeInlineVideo.duration}
                        </span>
                        <h3>{activeInlineVideo.title}</h3>
                        <p>{activeInlineVideo.description}</p>
                      </div>
                      <button
                        type="button"
                        className="btn-clinical btn-clinical--secondary"
                        onClick={() => setActiveInlineVideo(null)}
                      >
                        Close Player ✕
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="med-graphic-banner-stage">
                    <div className="med-banner-visual">
                      <ResponsiveImage
                        src={MAIN_GRAPHIC_IMAGE_MAP[activeTab] || '/images/illustrations/cardiac-anatomy-bright.webp'}
                        alt={
                          activeTab === 'procedure'
                            ? 'Transcatheter Valve Procedure Illustration'
                            : activeTab === 'patient-story'
                            ? 'Patient Consultation Scene'
                            : activeTab === 'informational'
                            ? 'Doctor Speaking at Symposium'
                            : 'Medical Awards and Media Coverage'
                        }
                        objectFit="contain"
                        sizes="(max-width: 900px) 92vw, 480px"
                      />
                    </div>
                    <div className="med-placeholder-overlay">
                      <span className="med-placeholder-kicker">Interactive Video Hub</span>
                      <h3>Select Any Video Below to Watch</h3>
                      <p>Choose a film from the deck below to view procedural walkthroughs, patient recovery journeys, and clinical talks directly inline.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="med-cards-deck-grid" role="list" aria-label="Video Cards">
              {filteredVideos.map((vid) => {
                const isCurrent = activeInlineVideo?.id === vid.id;
                return (
                  <article
                    key={vid.id}
                    className={`med-uniform-video-card ${isCurrent ? 'is-playing' : ''}`}
                    onClick={() => setActiveInlineVideo(vid)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveInlineVideo(vid);
                      }
                    }}
                    aria-label={`Play: ${vid.title}`}
                  >
                    <div className="med-card-thumb-wrap">
                      <ResponsiveImage src={vid.thumbnail} alt={vid.title} objectFit="cover" sizes="240px" />
                      <span className="med-card-play-overlay">
                        {isCurrent ? 'Playing' : 'Play ▶'}
                      </span>
                      <span className="med-card-dur tabular-nums">{vid.duration}</span>
                    </div>
                    <div className="med-card-body-wrap">
                      <span className="med-card-cat-label">{vid.category}</span>
                      <h4>{vid.title}</h4>
                      <p>{vid.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. BROADSHEET PRESS ARCHIVE WITH FLANKING PREV/NEXT CLIPPING STACK ── */}
      <section className="section media-news-stage" aria-label="Newspaper and News Coverage">
        <SectionBackground variant="vascular-flow" theme="light" />

        <div className="container med-z1">
          <div className="news-stage-header">
            <div className="news-stage-title-box">
              <div className="section-kicker">Press Archive</div>
              <SplitHeading as="h2" className="section-heading" text="Newspaper & National Press" />
              <p className="section-lead">
                Verified newspaper clippings and clinical breakthroughs featured in national dailies.
              </p>
            </div>
          </div>

          <div className="news-opposing-wrapper">
            <div className="news-broadsheet-arena">
              <button
                type="button"
                className="news-wing-card news-wing-prev"
                onClick={() => handleManualNewsChange(-1)}
                aria-label={`Previous article: ${prevArticle.headline}`}
              >
                <ResponsiveImage src={prevArticle.image} alt="" objectFit="cover" sizes="200px" />
                <span>← Prev Feature</span>
              </button>

              <div className="news-opposing-stage">
                <AnimatePresence mode="wait" custom={newsDirection}>
                  <motion.div
                    key={activeArticle.id}
                    custom={newsDirection}
                    className="news-opposing-card"
                    initial={{ opacity: 0, x: newsDirection * 48 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -newsDirection * 48 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={(_, { offset }) => {
                      if (Math.abs(offset.x) > 60) {
                        handleManualNewsChange(offset.x > 0 ? -1 : 1);
                      }
                    }}
                    onClick={() =>
                      setLightboxPhoto({
                        src: activeArticle.image,
                        title: activeArticle.headline,
                        caption: `${activeArticle.source} · ${activeArticle.date}`,
                      })
                    }
                  >
                    <div className="news-large-image-frame">
                      <ResponsiveImage
                        src={activeArticle.image}
                        alt={activeArticle.headline}
                        objectFit="contain"
                        sizes="(max-width: 900px) 92vw, 720px"
                      />
                      <div className="news-zoom-badge">
                        <span>Enlarge Clipping ↗</span>
                      </div>
                    </div>

                    <div className="news-condensed-info">
                      <div className="news-meta-row">
                        <span className="clip-source-label">{activeArticle.source}</span>
                        <span aria-hidden="true">·</span>
                        <span className="clip-date-tag">{activeArticle.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="clip-topic-label">{activeArticle.tag}</span>
                      </div>
                      <h3>{activeArticle.headline}</h3>
                      <p>{activeArticle.excerpt}</p>

                      <div className="news-switch-footer">
                        <span className="news-drag-hint">Swipe or click adjacent clippings</span>
                        <span className="news-counter-label tabular-nums">
                          {newsIndex + 1} / {NEWS_ARTICLES.length}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="news-wing-card news-wing-next"
                onClick={() => handleManualNewsChange(1)}
                aria-label={`Next article: ${nextArticle.headline}`}
              >
                <ResponsiveImage src={nextArticle.image} alt="" objectFit="cover" sizes="200px" />
                <span>Next Feature →</span>
              </button>
            </div>

            <div className="news-opposing-nav">
              <button
                type="button"
                className="round-nav-btn"
                onClick={() => handleManualNewsChange(-1)}
                aria-label="Previous clipping"
              >
                ←
              </button>
              <div className="news-indicator-track">
                {NEWS_ARTICLES.map((_, i) => (
                  <span
                    key={i}
                    className={`news-nav-dot ${i === newsIndex ? 'is-active' : ''}`}
                    onClick={() => {
                      setIsNewsPaused(true);
                      setNewsDirection(i > newsIndex ? 1 : -1);
                      setNewsIndex(i);
                      setTimeout(() => setIsNewsPaused(false), 9000);
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                className="round-nav-btn"
                onClick={() => handleManualNewsChange(1)}
                aria-label="Next clipping"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. 5-PHOTO ASYMMETRIC CURATED CLINICAL GALLERY ── */}
      <section className="section media-zigzag-gallery" aria-label="Clinical Photography Archive">
        <SectionBackground variant="valve-harmonics" theme="light" focalX={0.35} focalY={0.5} />

        <div className="container med-z1">
          <div className="gal-stage-header">
            <div>
              <div className="section-kicker">Photo Archive</div>
              <SplitHeading as="h2" className="section-heading" text="Curated Clinical Mosaic" />
            </div>
            <p className="section-lead">
              Select any frame across the mosaic to expand it into full-screen resolution.
            </p>
          </div>

          <div className="photo-mosaic-layout">
            <div className="photo-shared-viewport">
              <div className="photo-viewport-mask media-reveal-mask">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.src}
                    className="photo-shared-slide"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setLightboxPhoto(activePhoto)}
                  >
                    <ResponsiveImage
                      src={activePhoto.src}
                      alt={activePhoto.title}
                      objectFit="contain"
                      sizes="(max-width: 900px) 92vw, 760px"
                    />
                    <div className="photo-shared-overlay">
                      <span className="photo-shared-cat">{activePhoto.category}</span>
                      <h3>{activePhoto.title}</h3>
                      <p>{activePhoto.caption}</p>
                      <span className="photo-zoom-tag">Open full resolution ↗</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="photo-mosaic-rail">
              {PHOTO_GALLERY.map((p, idx) => (
                <button
                  key={p.src}
                  type="button"
                  className={`photo-mosaic-tile ${idx === photoIndex ? 'is-active' : ''}`}
                  onClick={() => setPhotoIndex(idx)}
                  aria-label={`Show photo ${idx + 1}: ${p.title}`}
                >
                  <div className="photo-seq-thumb">
                    <ResponsiveImage src={p.src} alt="" objectFit="cover" sizes="240px" />
                  </div>
                  <div className="photo-seq-meta">
                    <span className="photo-seq-cat">{p.category}</span>
                    <span className="photo-seq-label">{p.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. APPOINTMENT CALLOUT RIBBON ── */}
      <section className="med-cta-ribbon" aria-label="Book Cardiac Consultation">
        <HeartAnimation variant="ecg" color="#7dd3fc" />
        <div className="container med-z1">
          <div className="med-cta-flex">
            <div>
              <h2>Have Questions After Watching a Procedure Guide?</h2>
              <p>Book a structured OPD evaluation or angiogram second opinion at Medanta – The Medicity.</p>
            </div>
            <div className="med-cta-actions">
              <AppointmentButton variant="light" size="lg" label="Book Consultation" />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="gal-lightbox"
          onClick={() => setLightboxPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
        >
          <div className="gal-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxPhoto.src} alt={lightboxPhoto.title} />
            <div className="gal-lightbox-info">
              <h3>{lightboxPhoto.title}</h3>
              <p>{lightboxPhoto.caption}</p>
            </div>
            <button
              type="button"
              className="gal-lightbox-close"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close image"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Video Modal Component */}
      {modalVideo && (
        <VideoModal video={modalVideo} onClose={() => setModalVideo(null)} />
      )}
    </div>
  );
}
