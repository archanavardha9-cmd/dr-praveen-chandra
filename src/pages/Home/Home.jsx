// Home.jsx – Multi-layer asymmetric hero, scroll-controlled particle/vascular backdrops & distinct section choreographies
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AppointmentButton from '../../components/common/AppointmentButton';
import VideoModal from '../../components/media/VideoModal';
import SplitHeading from '../../components/motion/SplitHeading';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { useAutoCycle } from '../../hooks/useAutoCycle';
import { animateNumericCounters } from '../../utils/motionHelpers';
import {
  DOCTOR,
  ANATOMY_HOTSPOTS,
  DEVICES_SHOWCASE,
  MEDIA_VIDEOS,
  CONTACT_INFO,
} from '../../data/doctorData';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    id: 'chairman',
    index: '01',
    label: 'Chairman, Medanta',
    caption: 'Dr. Praveen Chandra — Chairman, Interventional Cardiology',
    image: DOCTOR.images.hero,
    companion: DOCTOR.images.cathLab,
    companionLabel: 'Medanta Cath Lab, Gurugram',
  },
  {
    id: 'padma',
    index: '02',
    label: 'Padma Shri 2016',
    caption: 'Conferred the Padma Shri by the President of India (2016)',
    image: DOCTOR.images.awardPodium,
    companion: DOCTOR.images.hero,
    companionLabel: 'Rashtrapati Bhavan Investiture',
  },
  {
    id: 'cathlab',
    index: '03',
    label: 'Cath Lab Pioneer',
    caption: 'Leading complex coronary & structural heart procedures',
    image: DOCTOR.images.cathLab,
    companion: DOCTOR.images.consultation,
    companionLabel: 'Structural Heart Program',
  },
];

const LEGACY_COLLAGE = [
  {
    id: 'padma',
    year: '2016',
    title: 'Padma Shri National Honor',
    subtitle: 'Conferred India’s fourth-highest civilian honor by the President of India.',
    image: DOCTOR.images.awardPodium,
    caption: 'Padma Shri Investiture Ceremony, Rashtrapati Bhavan',
    slot: 'slot-hero',
  },
  {
    id: 'firsts',
    year: 'First in India',
    title: 'TAVI & MitraClip Pioneer',
    subtitle: 'First non-surgical aortic & mitral valve interventions in India.',
    image: DOCTOR.images.cathLab,
    caption: 'Cardiac Catheterization Suite, Medanta',
    slot: 'slot-wide',
  },
  {
    id: 'faculty',
    year: '1992 – Present',
    title: '30+ Years Leadership',
    subtitle: 'Past Chairman, National Interventional Council & global faculty.',
    image: DOCTOR.images.speaking,
    caption: 'International Interventional Symposia',
    slot: 'slot-tall',
  },
  {
    id: 'care',
    year: '100+ Papers',
    title: 'Clinical Precision & Evaluation',
    subtitle: 'Physiology-guided angiogram review and multidisciplinary Heart Team care.',
    image: DOCTOR.images.consultation,
    caption: 'Patient Consultation, Medanta',
    slot: 'slot-inset',
  },
];

const SPOTLIGHT_VIDEOS = MEDIA_VIDEOS.slice(0, 4);

export default function Home() {
  const heroCycle = useAutoCycle(HERO_SLIDES.length, 4600);
  const anatomyCycle = useAutoCycle(ANATOMY_HOTSPOTS.length, 5500);
  const deviceCycle = useAutoCycle(DEVICES_SHOWCASE.length, 5500);
  const legacyCycle = useAutoCycle(LEGACY_COLLAGE.length, 5200);
  const videoCycle = useAutoCycle(SPOTLIGHT_VIDEOS.length, 6000);

  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const homeRef = useRef(null);

  const currentHero = HERO_SLIDES[heroCycle.activeIndex];
  const currentHotspot = ANATOMY_HOTSPOTS[anatomyCycle.activeIndex];
  const currentDevice = DEVICES_SHOWCASE[deviceCycle.activeIndex];
  const nextDevice = DEVICES_SHOWCASE[(deviceCycle.activeIndex + 1) % DEVICES_SHOWCASE.length];
  const thirdDevice = DEVICES_SHOWCASE[(deviceCycle.activeIndex + 2) % DEVICES_SHOWCASE.length];
  const currentLegacy = LEGACY_COLLAGE[legacyCycle.activeIndex];
  const currentVideo = SPOTLIGHT_VIDEOS[videoCycle.activeIndex];

  useEffect(() => {
    const scopeEl = homeRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // ── 1. HERO ENTRANCE — Split directional meeting + crisp above-the-fold timing ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.hero-sapphire-wedge', { xPercent: 18, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.65 }, 0)
          .fromTo('.hero-editorial-kicker', { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45 }, 0.04)
          .fromTo(
            '.hero-editorial-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.035 },
            0.08
          )
          .fromTo('.hero-editorial-lead', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.24)
          .fromTo(
            '.hero-editorial-actions > *',
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, stagger: 0.08 },
            0.3
          )
          .fromTo('.hero-ledger-cell', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.36)
          .fromTo(
            '.hero-visual-stack',
            { x: 48, scale: 0.94, opacity: 0 },
            { x: 0, scale: 1, opacity: 1, duration: 0.65 },
            0.12
          )
          .fromTo(
            '.hero-companion-inset',
            { x: -26, y: 24, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.55 },
            0.32
          );

        animateNumericCounters('.hero-ledger-val', {
          trigger: '.home-hero-stage',
          start: 'top 95%',
        });

        // Hero gentle scroll-out parallax separation (reversible on scroll back up)
        gsap.to('.hero-visual-stack', {
          y: -34,
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
        gsap.to('.hero-companion-inset', {
          y: 26,
          x: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        // ── 2. ANATOMY STAGE — Iris clip-path uncover + orbital ring scale + diagonal split ──
        const anatTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-anatomy-stage',
            start: 'top 88%',
            end: 'bottom 12%',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        anatTl
          .fromTo('.anat-section-header .section-heading', { x: -48 }, { x: 0, duration: 0.32, ease: 'power2.out' }, 0)
          .fromTo('.anat-section-header .section-lead', { x: 48 }, { x: 0, duration: 0.32, ease: 'power2.out' }, 0)
          .fromTo(
            '.anatomy-circle-backdrop',
            { scale: 0.55, rotate: -18 },
            { scale: 1.05, rotate: 0, duration: 0.36, ease: 'power2.out' },
            0
          )
          .fromTo(
            '.anatomy-image-holder',
            { clipPath: 'circle(24% at 50% 50%)', scale: 0.88, y: 36 },
            { clipPath: 'circle(75% at 50% 50%)', scale: 1, y: 0, duration: 0.36, ease: 'power2.out' },
            0
          )
          .fromTo(
            '.anatomy-dynamic-stage',
            { x: 64, y: 24 },
            { x: 0, y: 0, duration: 0.36, ease: 'power2.out' },
            0.03
          )
          .fromTo('.anatomy-zone-rail', { y: 36 }, { y: 0, duration: 0.32 }, 0.05)
          .to('.anatomy-image-holder', { scale: 1, y: 0, duration: 0.34 }, 0.36)
          .to('.anatomy-diagram-stage', { y: -28, scale: 0.94, duration: 0.3, ease: 'power1.in' }, 0.7)
          .to('.anatomy-dynamic-stage', { x: 32, y: -18, duration: 0.3, ease: 'power1.in' }, 0.7);

        // ── 3. DEVICES GALLERY — Spatial Triptych gliding along horizontal vector ──
        const devTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-devices-stage',
            start: 'top 88%',
            end: 'bottom 12%',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        devTl
          .fromTo('.dev-wide-header .section-heading', { y: -24 }, { y: 0, duration: 0.3 }, 0)
          .fromTo('.dev-horizontal-tabs', { y: 24 }, { y: 0, duration: 0.3 }, 0.03)
          .fromTo('.dev-gallery-primary', { scale: 0.88, y: 40 }, { scale: 1.02, y: 0, duration: 0.36, ease: 'power2.out' }, 0)
          .fromTo(
            '.dev-gallery-side-left',
            { x: -72, y: 28, rotate: -3.5 },
            { x: 0, y: 0, rotate: 0, duration: 0.36, ease: 'power2.out' },
            0.03
          )
          .fromTo(
            '.dev-gallery-side-right',
            { x: 72, y: -28, rotate: 3.5 },
            { x: 0, y: 0, rotate: 0, duration: 0.36, ease: 'power2.out' },
            0.03
          )
          .to('.dev-gallery-primary', { scale: 1, duration: 0.32 }, 0.36)
          .to('.dev-gallery-side-left', { x: -38, y: -18, rotate: -1.5, duration: 0.32 }, 0.68)
          .to('.dev-gallery-side-right', { x: 38, y: 18, rotate: 1.5, duration: 0.32 }, 0.68);

        // ── 4. LEGACY 4-PHOTO MOSAIC — Converges inward from 4 corners & fans back out on scroll reversal ──
        const legTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-legacy-stage',
            start: 'top 90%',
            end: 'bottom 10%',
            scrub: 0.78,
            invalidateOnRefresh: true,
          },
        });

        legTl
          .fromTo('.leg-section-header', { y: -24 }, { y: 0, duration: 0.3 }, 0)
          .fromTo('.collage-tile-0', { x: -64, y: -42, rotate: -2.4, scale: 0.9 }, { x: 0, y: 0, rotate: 0, scale: 1, duration: 0.36 }, 0)
          .fromTo('.collage-tile-1', { x: 64, y: -38, rotate: 2.2, scale: 0.9 }, { x: 0, y: 0, rotate: 0, scale: 1, duration: 0.36 }, 0.03)
          .fromTo('.collage-tile-2', { x: -52, y: 46, rotate: 2, scale: 0.9 }, { x: 0, y: 0, rotate: 0, scale: 1, duration: 0.36 }, 0.05)
          .fromTo('.collage-tile-3', { x: 56, y: 46, rotate: -2, scale: 0.9 }, { x: 0, y: 0, rotate: 0, scale: 1, duration: 0.36 }, 0.07)
          .fromTo('.legacy-editorial-rail', { y: 34 }, { y: 0, duration: 0.32 }, 0.04)
          .to('.collage-tile', { x: 0, y: 0, rotate: 0, scale: 1, duration: 0.32 }, 0.36)
          .to('.collage-tile-0', { x: -42, y: -24, scale: 0.94, duration: 0.32 }, 0.68)
          .to('.collage-tile-1', { x: 42, y: -24, scale: 0.94, duration: 0.32 }, 0.68)
          .to('.collage-tile-2', { x: -32, y: 22, scale: 0.94, duration: 0.32 }, 0.68)
          .to('.collage-tile-3', { x: 32, y: 22, scale: 0.94, duration: 0.32 }, 0.68);

        // ── 5. CLINICAL CINEMA — Widescreen curtain wipe + horizontal filmstrip glide ──
        const cinTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-cinema-stage',
            start: 'top 90%',
            end: 'bottom 10%',
            scrub: 0.78,
            invalidateOnRefresh: true,
          },
        });

        cinTl
          .fromTo('.cin-section-header', { y: -22 }, { y: 0, duration: 0.3 }, 0)
          .fromTo(
            '.cinema-widescreen-player',
            { clipPath: 'inset(0 12% 0 12% round 24px)', scale: 0.92, y: 34 },
            { clipPath: 'inset(0 0% 0 0% round 24px)', scale: 1, y: 0, duration: 0.38, ease: 'power2.out' },
            0
          )
          .fromTo(
            '.cinema-filmstrip-item',
            { x: 68, y: 18 },
            { x: 0, y: 0, duration: 0.34, stagger: 0.045, ease: 'power2.out' },
            0.05
          )
          .to('.cinema-widescreen-player', { scale: 1, y: 0, duration: 0.32 }, 0.38)
          .to('.cinema-widescreen-player', { scale: 0.94, y: -22, duration: 0.3 }, 0.7)
          .to('.cinema-filmstrip-row', { x: -36, duration: 0.3 }, 0.7);

        // ── 6. CONSULTATION RIBBON — Opposing horizontal meet ──
        const ribbonTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-consult-ribbon',
            start: 'top 94%',
            end: 'bottom 20%',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        ribbonTl
          .fromTo('.consult-ribbon-copy', { x: -56 }, { x: 0, duration: 0.45 }, 0)
          .fromTo('.consult-ribbon-actions', { x: 56 }, { x: 0, duration: 0.45 }, 0)
          .to('.consult-ribbon-flex', { y: 0, duration: 0.55 }, 0.45);
      }, scopeEl);

      const timer = setTimeout(() => ScrollTrigger.refresh(), 140);
      return () => {
        clearTimeout(timer);
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={homeRef} className="home-root">
      {/* ── 1. ASYMMETRIC SPLIT-AXIS PANORAMA HERO WITH SCROLL-REACTIVE PARTICLES ── */}
      <section className="home-hero-stage" aria-label="Introduction">
        <SectionBackground
          variant="cardiac-particles"
          theme="light"
          focalX={0.74}
          focalY={0.48}
          density={1.1}
          showEcgTrace
        />
        <div className="hero-sapphire-wedge" aria-hidden="true" />

        <div className="container home-z1">
          <div className="hero-split-grid">
            <div className="hero-editorial-col">
              <div className="hero-editorial-kicker">
                Padma Shri 2016 · Chairman, Interventional Cardiology
              </div>

              <SplitHeading
                as="h1"
                className="hero-editorial-title"
                text="Non-Surgical Heart Valve & Coronary Care"
              />

              <p className="hero-editorial-lead">
                Dr. Praveen Chandra leads structural heart interventions at Medanta – The Medicity, Gurugram — pioneering TAVI valve replacement, MitraClip repair, and complex coronary angioplasty in India.
              </p>

              <div className="hero-editorial-actions">
                <AppointmentButton variant="primary" size="lg" label="Book Appointment" />
                <Link to="/treatments" className="btn-clinical btn-clinical--secondary">
                  Explore Procedures →
                </Link>
              </div>

              <dl className="hero-editorial-ledger">
                <div className="hero-ledger-cell">
                  <dt className="hero-ledger-val tabular-nums">30+</dt>
                  <dd className="hero-ledger-lbl">Years Clinical Leadership</dd>
                </div>
                <div className="hero-ledger-cell">
                  <dt className="hero-ledger-val tabular-nums">100+</dt>
                  <dd className="hero-ledger-lbl">Scientific Papers</dd>
                </div>
                <div className="hero-ledger-cell">
                  <dt className="hero-ledger-val tabular-nums">1st in India</dt>
                  <dd className="hero-ledger-lbl">TAVI &amp; MitraClip Pioneer</dd>
                </div>
              </dl>
            </div>

            <div className="hero-visual-col">
              <div className="hero-visual-stack">
                <div className="hero-main-frame">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentHero.id}
                      className="hero-main-frame-inner"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.03 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ResponsiveImage
                        src={currentHero.image}
                        alt={currentHero.caption}
                        priority
                        objectFit="cover"
                        objectPosition="center 22%"
                        sizes="(max-width: 900px) 92vw, 480px"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="hero-frame-caption-bar">
                    <span className="hero-frame-idx tabular-nums">{currentHero.index}</span>
                    <span>{currentHero.caption}</span>
                  </div>
                </div>

                {/* Secondary floating clinical inset with opposing parallax */}
                <div className="hero-companion-inset" aria-hidden="true">
                  <div className="hero-companion-img">
                    <ResponsiveImage
                      src={currentHero.companion}
                      alt=""
                      objectFit="cover"
                      sizes="180px"
                    />
                  </div>
                  <span className="hero-companion-tag">{currentHero.companionLabel}</span>
                </div>

                {/* Clean hairline hero chapter switcher */}
                <div className="hero-slide-switcher" role="tablist" aria-label="Featured highlights">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = heroCycle.activeIndex === idx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`hero-slide-tab ${isActive ? 'is-active' : ''}`}
                        onClick={() => heroCycle.selectIndex(idx)}
                      >
                        <span className="tabular-nums">{slide.index}</span>
                        <span>{slide.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. INTERACTIVE CARDIAC ANATOMY STAGE (DEEP SAPPHIRE + ORBITAL VALVE HARMONICS) ── */}
      <section className="section home-anatomy-stage" id="anatomy" aria-label="Interactive Cardiac Anatomy">
        <SectionBackground
          variant="valve-harmonics"
          theme="dark"
          focalX={0.28}
          focalY={0.52}
        />

        <div className="container home-z1">
          <div className="stage-header-row anat-section-header">
            <div>
              <div className="section-kicker section-kicker--light">Interactive Cardiac Atlas</div>
              <SplitHeading
                as="h2"
                className="section-heading section-heading--light"
                text="Target Zone & Catheter Therapy"
              />
            </div>
            <p className="section-lead section-lead--light">
              Select any cardiac zone to inspect its matched catheter therapy.
            </p>
          </div>

          <div className="anatomy-stage-grid">
            <div className="anatomy-diagram-stage">
              <div className="anatomy-circle-backdrop" aria-hidden="true" />
              <div className="anatomy-image-holder">
                <ResponsiveImage
                  src={DOCTOR.illustrations.anatomy}
                  alt="Human cardiac anatomy illustration showing valves and coronary arteries"
                  objectFit="contain"
                  sizes="(max-width: 900px) 90vw, 480px"
                />
                {ANATOMY_HOTSPOTS.map((spot, idx) => {
                  const isActive = anatomyCycle.activeIndex === idx;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      className={`anat-pin-btn ${isActive ? 'is-active' : ''}`}
                      style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
                      onClick={() => anatomyCycle.selectIndex(idx)}
                      aria-label={`Select ${spot.zone}: ${spot.procedure}`}
                      aria-pressed={isActive}
                    >
                      <span className="tabular-nums">{spot.index}</span>
                      {isActive && <span className="anat-pin-ripple" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="anatomy-dynamic-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHotspot.id}
                  className="anatomy-dynamic-inner"
                  initial={{ opacity: 0, x: 24, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.98 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="anat-text-block">
                    <div className="anat-zone-kicker">
                      <span className="tabular-nums">{currentHotspot.index}</span>
                      <span>·</span>
                      <span>{currentHotspot.zone}</span>
                      <span>·</span>
                      <span className="anat-milestone-gold">{currentHotspot.milestone}</span>
                    </div>
                    <h3 className="anat-proc-title">{currentHotspot.procedure}</h3>
                    <p className="anat-proc-summary">{currentHotspot.summary}</p>
                  </div>

                  <div className="anat-visual-pair">
                    <div className="anat-matched-visual">
                      <ResponsiveImage
                        src={currentHotspot.image}
                        alt={`${currentHotspot.procedure} illustration`}
                        objectFit="contain"
                        sizes="(max-width: 900px) 88vw, 420px"
                      />
                    </div>
                    <div className="anat-inset-lab" aria-hidden="true">
                      <ResponsiveImage
                        src={DOCTOR.images.cathLab}
                        alt=""
                        objectFit="cover"
                        sizes="180px"
                      />
                      <span>Medanta Cath Lab</span>
                    </div>
                  </div>

                  <div className="anat-action-row">
                    <Link to={`/treatments#${currentHotspot.id}`} className="btn-clinical btn-clinical--light">
                      Inspect {currentHotspot.procedure.split(' ')[0]} →
                    </Link>
                    <span className="anat-device-note">{currentHotspot.device}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="anatomy-zone-rail" role="tablist" aria-label="Cardiac zones">
            {ANATOMY_HOTSPOTS.map((spot, idx) => {
              const isActive = anatomyCycle.activeIndex === idx;
              return (
                <button
                  key={spot.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`anat-rail-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => anatomyCycle.selectIndex(idx)}
                >
                  <div className="anat-rail-label">
                    <span className="tabular-nums">{spot.index}</span>
                    <span>{spot.zone}</span>
                  </div>
                  <div className="cycle-progress-track cycle-progress-track--light">
                    {isActive && (
                      <div
                        key={`anat-prog-${anatomyCycle.cycleKey}`}
                        className="cycle-progress-bar"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. DEVICES GALLERY — LUMINOUS FLOW STAGE + 3-FRAME SPATIAL TRIPTYCH ── */}
      <section className="section home-devices-stage" aria-label="Medical Devices Showcase">
        <div className="devices-mint-band" aria-hidden="true" />
        <SectionBackground variant="vascular-flow" theme="light" density={0.95} />

        <div className="container home-z1">
          <div className="stage-header-row dev-wide-header">
            <div>
              <div className="section-kicker">Pioneering Technologies</div>
              <SplitHeading as="h2" className="section-heading" text="Devices & Catheter Breakthroughs" />
            </div>
            <Link to="/treatments" className="btn-clinical btn-clinical--secondary">
              All 7 Procedures →
            </Link>
          </div>

          <div className="dev-horizontal-tabs" role="tablist" aria-label="Medical devices">
            {DEVICES_SHOWCASE.map((dev, idx) => {
              const isActive = deviceCycle.activeIndex === idx;
              return (
                <button
                  key={dev.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`dev-h-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => deviceCycle.selectIndex(idx)}
                >
                  <span className="dev-h-num tabular-nums">0{idx + 1}</span>
                  <span className="dev-h-name">{dev.name.split('(')[0].trim()}</span>
                  {isActive && (
                    <div className="cycle-progress-track" style={{ marginTop: '0.45rem' }}>
                      <div
                        key={`dev-prog-${deviceCycle.cycleKey}`}
                        className="cycle-progress-bar"
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="dev-gallery-triptych">
            <button
              type="button"
              className="dev-gallery-side dev-gallery-side-left"
              onClick={deviceCycle.prev}
              aria-label={`View previous device: ${DEVICES_SHOWCASE[(deviceCycle.activeIndex - 1 + DEVICES_SHOWCASE.length) % DEVICES_SHOWCASE.length].name}`}
            >
              <div className="dev-side-frame">
                <ResponsiveImage
                  src={DEVICES_SHOWCASE[(deviceCycle.activeIndex - 1 + DEVICES_SHOWCASE.length) % DEVICES_SHOWCASE.length].image}
                  alt={DEVICES_SHOWCASE[(deviceCycle.activeIndex - 1 + DEVICES_SHOWCASE.length) % DEVICES_SHOWCASE.length].name}
                  objectFit="contain"
                  sizes="280px"
                />
              </div>
              <span className="dev-side-caption">
                ← {DEVICES_SHOWCASE[(deviceCycle.activeIndex - 1 + DEVICES_SHOWCASE.length) % DEVICES_SHOWCASE.length].name.split('(')[0].trim()}
              </span>
            </button>

            <div className="dev-gallery-primary">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDevice.id}
                  className="dev-primary-stage"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -8 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="dev-primary-visual">
                    <ResponsiveImage
                      src={currentDevice.image}
                      alt={currentDevice.name}
                      objectFit="contain"
                      sizes="(max-width: 900px) 92vw, 560px"
                    />
                  </div>
                  <div className="dev-primary-info">
                    <div className="dev-info-meta">
                      <span className="device-tag-mono">{currentDevice.tag}</span>
                      <div className="device-arrow-pair">
                        <button type="button" onClick={deviceCycle.prev} aria-label="Previous device" className="round-nav-btn">←</button>
                        <button type="button" onClick={deviceCycle.next} aria-label="Next device" className="round-nav-btn">→</button>
                      </div>
                    </div>
                    <h3>{currentDevice.name}</h3>
                    <p>{currentDevice.benefit}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="dev-gallery-side dev-gallery-side-right"
              onClick={deviceCycle.next}
              aria-label={`View next device: ${nextDevice.name}`}
            >
              <div className="dev-side-frame">
                <ResponsiveImage
                  src={nextDevice.image}
                  alt={nextDevice.name}
                  objectFit="contain"
                  sizes="280px"
                />
              </div>
              <span className="dev-side-caption">
                {nextDevice.name.split('(')[0].trim()} →
              </span>
              <span className="dev-side-sub">{thirdDevice.tag}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── 4. PADMA SHRI & HERITAGE — 4-CORNER PARTICLE CONVERGENCE MOSAIC ── */}
      <section className="section home-legacy-stage" aria-label="National Honors and Heritage">
        <SectionBackground
          variant="cardiac-particles"
          theme="light"
          focalX={0.45}
          focalY={0.44}
          density={0.9}
        />

        <div className="container home-z1">
          <div className="stage-header-row leg-section-header">
            <div>
              <div className="section-kicker">National Honor &amp; Heritage</div>
              <SplitHeading
                as="h2"
                className="section-heading"
                text="Three Decades of Pioneering Firsts"
              />
            </div>
            <Link to="/about" className="btn-clinical btn-clinical--primary">
              Full Biography &amp; Qualifications →
            </Link>
          </div>

          <div className="legacy-mosaic-grid">
            {LEGACY_COLLAGE.map((scene, idx) => {
              const isActive = legacyCycle.activeIndex === idx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => legacyCycle.selectIndex(idx)}
                  className={`collage-tile collage-tile-${idx} ${scene.slot} ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                >
                  <div className="collage-tile-img">
                    <ResponsiveImage
                      src={scene.image}
                      alt={scene.caption}
                      objectFit="cover"
                      sizes="(max-width: 768px) 92vw, 38vw"
                    />
                  </div>
                  <div className="collage-tile-overlay">
                    <span className="collage-year tabular-nums">{scene.year}</span>
                    <span className="collage-title">{scene.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="legacy-editorial-rail">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLegacy.id}
                className="legacy-rail-content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="legacy-rail-left">
                  <span className="legacy-rail-year tabular-nums">{currentLegacy.year}</span>
                  <h3>{currentLegacy.title}</h3>
                </div>
                <p className="legacy-rail-desc">{currentLegacy.subtitle}</p>
                <span className="legacy-rail-caption">{currentLegacy.caption}</span>
              </motion.div>
            </AnimatePresence>
            <div className="cycle-progress-track" style={{ marginTop: '0.85rem' }}>
              <div
                key={`leg-prog-${legacyCycle.cycleKey}`}
                className="cycle-progress-bar"
                style={{ animationDuration: '5.2s' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. CLINICAL CINEMA — ATMOSPHERIC VIDEO-MOTION THEATER + FILMSTRIP ── */}
      <section className="section home-cinema-stage" aria-label="Featured Videos">
        <SectionBackground
          variant="cine-reel"
          theme="dark"
          backdropImage="/images/doctor/dr-praveen-cath-lab.webp"
          focalX={0.35}
          focalY={0.45}
        />

        <div className="container home-z1">
          <div className="stage-header-row cin-section-header">
            <div>
              <div className="section-kicker section-kicker--light">Watch &amp; Learn</div>
              <SplitHeading
                as="h2"
                className="section-heading section-heading--light"
                text="Clinical Explainers & Patient Stories"
              />
            </div>
            <Link to="/media" className="btn-clinical btn-clinical--light">
              View All 10 Videos →
            </Link>
          </div>

          <div className="cinema-widescreen-player">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentVideo.id}
                className="cinema-theater-grid"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.34 }}
              >
                <div
                  className="cinema-thumb-hero"
                  onClick={() => setActiveVideoModal(currentVideo)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveVideoModal(currentVideo);
                    }
                  }}
                  aria-label={`Play video: ${currentVideo.title}`}
                >
                  <ResponsiveImage
                    src={currentVideo.thumbnail}
                    alt={currentVideo.title}
                    objectFit="cover"
                    sizes="(max-width: 900px) 92vw, 720px"
                  />
                  <div className="cinema-play-circle" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M6.5 4.5v11l9-5.5-9-5.5z" />
                    </svg>
                  </div>
                </div>

                <div className="cinema-theater-meta">
                  <span className="cinema-cat-text">
                    {currentVideo.category} · <span className="tabular-nums">{currentVideo.duration}</span>
                  </span>
                  <h3>{currentVideo.title}</h3>
                  <p>{currentVideo.description}</p>
                  <div className="cinema-links-group">
                    <button
                      type="button"
                      className="btn-clinical btn-clinical--light"
                      onClick={() => setActiveVideoModal(currentVideo)}
                    >
                      Play Video
                    </button>
                    <a
                      href={`https://www.youtube.com/watch?v=${currentVideo.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-clinical cinema-outline-light"
                    >
                      YouTube ↗
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="cinema-filmstrip-row" role="tablist" aria-label="Spotlight videos">
            {SPOTLIGHT_VIDEOS.map((vid, idx) => {
              const isActive = videoCycle.activeIndex === idx;
              return (
                <button
                  key={vid.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cinema-filmstrip-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => videoCycle.selectIndex(idx)}
                >
                  <div className="cinema-fs-thumb">
                    <ResponsiveImage src={vid.thumbnail} alt={vid.title} objectFit="cover" sizes="280px" />
                    <span className="cinema-fs-dur tabular-nums">{vid.duration}</span>
                  </div>
                  <div className="cinema-fs-info">
                    <span className="cinema-pl-cat">{vid.category}</span>
                    <span className="cinema-pl-title">{vid.title}</span>
                    {isActive && (
                      <div className="cycle-progress-track cycle-progress-track--light" style={{ marginTop: '0.45rem' }}>
                        <div
                          key={`vid-prog-${videoCycle.cycleKey}`}
                          className="cycle-progress-bar"
                          style={{ animationDuration: '6s' }}
                        />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. CONSULTATION RIBBON WITH SCRUBBED ECG HANDOFF ── */}
      <section className="home-consult-ribbon" aria-label="Book Appointment">
        <HeartAnimation variant="ecg" />

        <div className="container home-z1">
          <div className="consult-ribbon-flex">
            <div className="consult-ribbon-copy">
              <h2>Consult Dr. Praveen Chandra at Medanta</h2>
              <p className="tabular-nums">
                Sector 38, Gurugram · <a href={`tel:${CONTACT_INFO.phones[0]}`}>{CONTACT_INFO.phones[0]}</a> · <a href={`tel:${CONTACT_INFO.phones[1]}`}>{CONTACT_INFO.phones[1]}</a> · Emergency 1068
              </p>
            </div>
            <div className="consult-ribbon-actions">
              <AppointmentButton variant="white" size="lg" label="Book Appointment" />
              <Link to="/contact" className="btn-clinical btn-clinical--light">
                Map &amp; OPD Checklist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {activeVideoModal && (
        <VideoModal video={activeVideoModal} onClose={() => setActiveVideoModal(null)} />
      )}
    </div>
  );
}
