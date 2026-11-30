// Home.jsx – Non-split vertical portrait hero, asymmetric alternating image/video stages & scrubbed visual choreography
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
import {
  animateNumericCounters,
  animateProgressiveHeader,
  applyScrollColorShift,
  animateSectionContent,
  initSectionOverlapTransitions,
} from '../../utils/motionHelpers';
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
    objectPos: 'center 14%',
    companion: DOCTOR.images.cathLab,
    companionLabel: 'Medanta Cath Lab, Gurugram',
  },
  {
    id: 'padma',
    index: '02',
    label: 'Padma Shri 2016',
    caption: 'Conferred the Padma Shri by the President of India (2016)',
    image: DOCTOR.images.awardPodium,
    objectPos: 'center 22%',
    companion: DOCTOR.images.hero,
    companionLabel: 'Rashtrapati Bhavan Investiture',
  },
  {
    id: 'cathlab',
    index: '03',
    label: 'Cath Lab Pioneer',
    caption: 'Leading complex coronary & structural heart procedures',
    image: DOCTOR.images.cathLab,
    objectPos: 'center 26%',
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
  const currentLegacy = LEGACY_COLLAGE[legacyCycle.activeIndex];
  const currentVideo = SPOTLIGHT_VIDEOS[videoCycle.activeIndex];
  const isDevicesReversed = deviceCycle.activeIndex % 2 === 1;

  useEffect(() => {
    const scopeEl = homeRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // ── 0. UNIFIED SECTION-OVERLAP CURTAIN STACK ──
        initSectionOverlapTransitions(scopeEl, ':scope > section');

        // ── 1. HERO ENTRANCE + SCROLL-DRIVEN SCALE/POSITION CONVERGENCE ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.hero-editorial-kicker', { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.44 }, 0.02)
          .fromTo(
            '.hero-editorial-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.54, stagger: 0.036 },
            0.06
          )
          .fromTo('.hero-editorial-lead', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.44 }, 0.2)
          .fromTo('.hero-editorial-actions > *', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08 }, 0.26)
          .fromTo('.hero-main-frame', { x: -42, scale: 0.94, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.68 }, 0.16)
          .fromTo('.hero-companion-column', { x: 42, scale: 0.94, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.68 }, 0.22)
          .fromTo('.hero-ledger-cell', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.34);

        animateNumericCounters('.hero-ledger-val', {
          trigger: '.home-hero-stage',
          start: 'top 95%',
        });

        // Subtle Hero scale/position drift while scrolling toward Atlas
        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.home-hero-stage',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
          .to('.hero-main-frame', { scale: 0.93, x: -24, y: 40, ease: 'none' }, 0)
          .to('.hero-companion-card', { scale: 1.04, x: 20, y: -12, ease: 'none' }, 0)
          .to('.hero-editorial-ledger', { y: 24, ease: 'none' }, 0);

        // ── 2. ANATOMY STAGE — Progressive Header, Dual Card Scale/Slide & Sapphire->Teal Color Shift ──
        const anatSec = scopeEl.querySelector('.home-anatomy-stage');
        animateProgressiveHeader(anatSec);
        applyScrollColorShift(anatSec, {
          fromGradient: 'linear-gradient(135deg, #094d7a 0%, #0a6394 55%, #0b6e80 100%)',
          toGradient: 'linear-gradient(135deg, #06385a 0%, #095978 55%, #0c7b7d 100%)',
          accentSelector: '.anat-milestone-gold, .section-kicker--light',
          fromAccent: '#f0c975',
          toAccent: '#7ec8f0',
        });

        const anatTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-anatomy-stage',
            start: 'top 92%',
            end: 'top 24%',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });

        anatTl
          .fromTo('.anat-rail-tab', { y: 24, scale: 0.92, opacity: 0.25 }, { y: 0, scale: 1, opacity: 1, duration: 0.3, stagger: 0.05 }, 0.02)
          .fromTo('.anatomy-diagram-stage', { x: -58, scale: 1.07, opacity: 0.3 }, { x: 0, scale: 1, opacity: 1, duration: 0.48 }, 0.08)
          .fromTo('.anat-matched-frame', { x: 58, scale: 0.86, opacity: 0.3 }, { x: 0, scale: 1, opacity: 1, duration: 0.48 }, 0.1)
          .fromTo('.anatomy-dossier-bar', { y: 36, scale: 0.94, opacity: 0.3 }, { y: 0, scale: 1, opacity: 1, duration: 0.4 }, 0.22);

        // ── 3. DEVICES GALLERY — Large Shrinking Primary + Expanding Crossing Secondary + Mint->Azure Color Shift ──
        const devSec = scopeEl.querySelector('.home-devices-stage');
        animateProgressiveHeader(devSec);
        applyScrollColorShift(devSec?.querySelector('.devices-mint-band'), {
          fromGradient: 'linear-gradient(168deg, #ffffff 0%, #eaf6f3 52%, #f4f9fe 100%)',
          toGradient: 'linear-gradient(168deg, #f1f8fe 0%, #def0fa 52%, #e8f6f3 100%)',
        });

        const devTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-devices-stage',
            start: 'top 92%',
            end: 'top 24%',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });

        devTl
          .fromTo('.dev-h-tab', { y: 20, scale: 0.94, opacity: 0.25 }, { y: 0, scale: 1, opacity: 1, duration: 0.28, stagger: 0.04 }, 0)
          .fromTo('.dev-primary-stage', { x: 46, y: -26, scale: 1.09, opacity: 0.35 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.5 }, 0.08)
          .fromTo('.dev-secondary-preview', { x: -46, y: 34, scale: 0.84, opacity: 0.3 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.5 }, 0.12)
          .fromTo('.dev-spec-bar', { y: 32, scale: 0.95, opacity: 0.3 }, { y: 0, scale: 1, opacity: 1, duration: 0.38 }, 0.26);

        // ── 4. LEGACY 4-PHOTO MOSAIC — Staggered Shrink & Corner-to-Grid Settlement ──
        const legSec = scopeEl.querySelector('.home-legacy-stage');
        animateProgressiveHeader(legSec);
        applyScrollColorShift(legSec, {
          fromBg: '#f5f7fa',
          toBg: '#e8f3fa',
          accentSelector: '.legacy-rail-year',
          fromAccent: '#b8821c',
          toAccent: '#005b94',
        });

        const legTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-legacy-stage',
            start: 'top 92%',
            end: 'top 22%',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });

        legTl
          .fromTo('.collage-tile-0', { x: 36, y: 28, scale: 1.08, opacity: 0.35 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.46 }, 0.04)
          .fromTo('.collage-tile-1', { x: 58, y: -28, scale: 0.84, opacity: 0.3 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.46 }, 0.08)
          .fromTo('.collage-tile-2', { x: -58, y: 34, scale: 0.86, opacity: 0.3 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.46 }, 0.12)
          .fromTo('.collage-tile-3', { x: 48, y: 40, scale: 0.88, opacity: 0.3 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.46 }, 0.16)
          .fromTo('.legacy-editorial-rail', { y: 30, scale: 0.95, opacity: 0.3 }, { y: 0, scale: 1, opacity: 1, duration: 0.38 }, 0.28);

        // ── 5. CLINICAL CINEMA — Oversized Widescreen Shrink & Unfold + Asymmetric Filmstrip Stagger ──
        const cinSec = scopeEl.querySelector('.home-cinema-stage');
        animateProgressiveHeader(cinSec);
        applyScrollColorShift(cinSec, {
          fromGradient: 'linear-gradient(155deg, #05223a 0%, #083d66 60%, #0a5870 100%)',
          toGradient: 'linear-gradient(155deg, #04192b 0%, #094c6e 60%, #0d6d76 100%)',
          accentSelector: '.cinema-cat-text',
          fromAccent: '#f0c975',
          toAccent: '#86e3e3',
        });

        const cinTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-cinema-stage',
            start: 'top 92%',
            end: 'top 22%',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });

        cinTl
          .fromTo(
            '.cinema-widescreen-player',
            { clipPath: 'inset(8% 12% 8% 12% round 24px)', scale: 1.09, y: 28, opacity: 0.35 },
            { clipPath: 'inset(0% 0% 0% 0% round 24px)', scale: 1, y: 0, opacity: 1, duration: 0.48 },
            0.04
          )
          .fromTo(
            '.cinema-filmstrip-item',
            { y: 42, scale: 0.88, opacity: 0.3 },
            { y: 0, scale: 1, opacity: 1, duration: 0.4, stagger: 0.06 },
            0.2
          );

        // ── 6. CONSULTATION CLOSING STAGE ──
        const ctaSec = scopeEl.querySelector('.home-consult-ribbon');
        applyScrollColorShift(ctaSec, {
          fromGradient: 'linear-gradient(135deg, #0b6b78 0%, #094d7a 100%)',
          toGradient: 'linear-gradient(135deg, #063d61 0%, #096873 100%)',
          accentSelector: '.section-kicker--light',
          fromAccent: '#f0c975',
          toAccent: '#7ec8f0',
        });

        const ribbonTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.home-consult-ribbon',
            start: 'top 94%',
            end: 'top 42%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });
        ribbonTl.fromTo(
          '.consult-ribbon-center > *',
          { y: 28, scale: 0.96, opacity: 0.28 },
          { y: 0, scale: 1, opacity: 1, duration: 0.4, stagger: 0.08 },
          0
        );

        // ── Individual entry-reveal animations for every section ──
        animateSectionContent(scopeEl.querySelector('.home-anatomy-stage'), {
          selectors: '.section-kicker, .section-heading, .section-lead, .anat-rail-tab, .anatomy-diagram-stage, .anat-matched-frame, .anatomy-dossier-bar, .btn-clinical',
          stagger: 0.06,
          fromY: 30,
        });
        animateSectionContent(scopeEl.querySelector('.home-devices-stage'), {
          selectors: '.section-kicker, .section-heading, .dev-h-tab, .dev-primary-stage, .dev-secondary-preview, .dev-spec-bar, .btn-clinical',
          stagger: 0.06,
          fromY: 30,
        });
        animateSectionContent(scopeEl.querySelector('.home-legacy-stage'), {
          selectors: '.section-kicker, .section-heading, .collage-tile, .legacy-editorial-rail, .btn-clinical',
          stagger: 0.06,
          fromY: 30,
        });
        animateSectionContent(scopeEl.querySelector('.home-cinema-stage'), {
          selectors: '.section-kicker, .section-heading, .cinema-widescreen-player, .cinema-filmstrip-item, .btn-clinical',
          stagger: 0.06,
          fromY: 30,
        });
        animateSectionContent(scopeEl.querySelector('.home-consult-ribbon'), {
          selectors: '.section-kicker, h2, p, .btn-clinical',
          stagger: 0.05,
          fromY: 25,
        });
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
      {/* ── 1. VERTICAL EDITORIAL PORTRAIT & ARCHITECTURAL HERO (NON-SPLIT) ── */}
      <section className="home-hero-stage" aria-label="Introduction">
        <SectionBackground
          variant="cardiac-chamber"
          theme="light"
          focalX={0.5}
          focalY={0.44}
          showEcgTrace
        />

        <div className="container home-z1">
          <div className="hero-masthead-center">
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
          </div>

          <div className="hero-gallery-exhibition">
            <div className="hero-main-frame">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHero.id}
                  className="hero-main-frame-inner"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ResponsiveImage
                    src={currentHero.image}
                    alt={currentHero.caption}
                    priority
                    objectFit="cover"
                    objectPosition={currentHero.objectPos}
                    sizes="(max-width: 960px) 94vw, 640px"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="hero-frame-caption-bar">
                <span className="hero-frame-idx tabular-nums">{currentHero.index}</span>
                <span>{currentHero.caption}</span>
              </div>
            </div>

            <div className="hero-companion-column">
              <div className="hero-companion-card">
                <div className="hero-companion-img">
                  <ResponsiveImage
                    src={currentHero.companion}
                    alt={currentHero.companionLabel}
                    objectFit="cover"
                    objectPosition="center 22%"
                    sizes="(max-width: 960px) 90vw, 420px"
                  />
                </div>
                <span className="hero-companion-tag">{currentHero.companionLabel}</span>
              </div>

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
      </section>

      {/* ── 2. INTERACTIVE CARDIAC ATLAS STAGE (SAPPHIRE CONTRAST, VISUAL DUO + DOSSIER BAR) ── */}
      <section className="section home-anatomy-stage" id="anatomy" aria-label="Interactive Cardiac Anatomy">
        <SectionBackground variant="valve-harmonics" theme="dark" focalX={0.5} focalY={0.48} />

        <div className="container home-z1">
          <div className="stage-header-center anat-section-header">
            <div className="section-kicker section-kicker--light">Interactive Cardiac Atlas</div>
            <SplitHeading
              as="h2"
              className="section-heading section-heading--light"
              text="Target Zone & Catheter Therapy"
            />
            <p className="section-lead section-lead--light">
              Select any cardiac zone below to inspect its matched catheter intervention.
            </p>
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

          <div className="anatomy-visual-duo">
            <div className="anatomy-diagram-stage">
              <div className="anatomy-circle-backdrop" aria-hidden="true" />
              <div className="anatomy-image-holder">
                <ResponsiveImage
                  src={DOCTOR.illustrations.anatomy}
                  alt="Human cardiac anatomy illustration showing valves and coronary arteries"
                  objectFit="cover"
                  sizes="(max-width: 900px) 92vw, 480px"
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

            <div className="anat-matched-frame">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHotspot.id}
                  className="anat-matched-visual"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ResponsiveImage
                    src={currentHotspot.image}
                    alt={`${currentHotspot.procedure} illustration`}
                    objectFit="cover"
                    sizes="(max-width: 900px) 92vw, 540px"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="anat-matched-caption">
                <span>{currentHotspot.procedure}</span>
                <span>{currentHotspot.milestone}</span>
              </div>
            </div>
          </div>

          <div className="anatomy-dossier-bar">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHotspot.id}
                className="anatomy-dossier-inner"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32 }}
              >
                <div className="anat-dossier-copy">
                  <div className="anat-zone-kicker">
                    <span className="tabular-nums">{currentHotspot.index}</span>
                    <span>·</span>
                    <span>{currentHotspot.zone}</span>
                    <span>·</span>
                    <span className="anat-milestone-gold">{currentHotspot.device}</span>
                  </div>
                  <h3 className="anat-proc-title">{currentHotspot.procedure}</h3>
                  <p className="anat-proc-summary">{currentHotspot.summary}</p>
                </div>

                <Link to={`/treatments#${currentHotspot.id}`} className="btn-clinical btn-clinical--light">
                  Inspect {currentHotspot.procedure.split(' ')[0]} →
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── 3. DEVICES GALLERY — ASYMMETRIC ALTERNATING LARGE / COMPACT STAGE ── */}
      <section className="section home-devices-stage" aria-label="Medical Devices Showcase">
        <div className="devices-mint-band" aria-hidden="true" />
        <SectionBackground variant="vascular-flow" theme="light" />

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

          <div className={`dev-asymmetric-stage ${isDevicesReversed ? 'is-reversed' : ''}`}>
            {!isDevicesReversed ? (
              <>
                <div className="dev-primary-stage">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentDevice.id}
                      className="dev-primary-visual"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.36 }}
                    >
                      <ResponsiveImage
                        src={currentDevice.image}
                        alt={currentDevice.name}
                        objectFit="cover"
                        sizes="(max-width: 900px) 94vw, 720px"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  className="dev-secondary-preview"
                  onClick={deviceCycle.next}
                  aria-label={`View next device: ${nextDevice.name}`}
                >
                  <div className="dev-secondary-visual">
                    <ResponsiveImage
                      src={nextDevice.image}
                      alt={nextDevice.name}
                      objectFit="cover"
                      sizes="(max-width: 900px) 92vw, 380px"
                    />
                  </div>
                  <div className="dev-secondary-bar">
                    <span className="dev-side-caption">Next: {nextDevice.name.split('(')[0].trim()} →</span>
                    <span className="dev-side-sub">{nextDevice.tag}</span>
                  </div>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="dev-secondary-preview"
                  onClick={deviceCycle.next}
                  aria-label={`View next device: ${nextDevice.name}`}
                >
                  <div className="dev-secondary-visual">
                    <ResponsiveImage
                      src={nextDevice.image}
                      alt={nextDevice.name}
                      objectFit="cover"
                      sizes="(max-width: 900px) 92vw, 380px"
                    />
                  </div>
                  <div className="dev-secondary-bar">
                    <span className="dev-side-caption">Next: {nextDevice.name.split('(')[0].trim()} →</span>
                    <span className="dev-side-sub">{nextDevice.tag}</span>
                  </div>
                </button>

                <div className="dev-primary-stage">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentDevice.id}
                      className="dev-primary-visual"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.36 }}
                    >
                      <ResponsiveImage
                        src={currentDevice.image}
                        alt={currentDevice.name}
                        objectFit="cover"
                        sizes="(max-width: 900px) 94vw, 720px"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </>
            )}
          </div>

          <div className="dev-spec-bar">
            <div className="dev-spec-copy">
              <span className="device-tag-mono">{currentDevice.tag}</span>
              <h3>{currentDevice.name}</h3>
              <p>{currentDevice.benefit}</p>
            </div>
            <div className="device-arrow-pair">
              <button type="button" onClick={deviceCycle.prev} aria-label="Previous device" className="round-nav-btn">←</button>
              <button type="button" onClick={deviceCycle.next} aria-label="Next device" className="round-nav-btn">→</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. PADMA SHRI & HERITAGE — REVERSING 4-PHOTO ASYMMETRIC EXHIBITION ── */}
      <section className="section home-legacy-stage" aria-label="National Honors and Heritage">
        <SectionBackground
          variant="cardiac-chamber"
          theme="light"
          focalX={0.48}
          focalY={0.46}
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
                      objectPosition="center 22%"
                      sizes="(max-width: 768px) 92vw, 48vw"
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

      {/* ── 5. CLINICAL CINEMA — TALL 16:9 PLAYER + ALTERNATING ASYMMETRIC FILMSTRIP ── */}
      <section className="section home-cinema-stage" aria-label="Featured Videos">
        <SectionBackground
          variant="cine-reel"
          theme="dark"
          backdropImage="/images/doctor/dr-praveen-cath-lab.webp"
          focalX={0.5}
          focalY={0.44}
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
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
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
                    sizes="(max-width: 960px) 94vw, 960px"
                  />
                  <div className="cinema-play-circle" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M6.5 4.5v11l9-5.5-9-5.5z" />
                    </svg>
                  </div>
                </div>

                <div className="cinema-theater-bar">
                  <div className="cinema-theater-meta">
                    <span className="cinema-cat-text">
                      {currentVideo.category} · <span className="tabular-nums">{currentVideo.duration}</span>
                    </span>
                    <h3>{currentVideo.title}</h3>
                    <p>{currentVideo.description}</p>
                  </div>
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

      {/* ── 6. CONSULTATION CLOSING STAGE ── */}
      <section className="home-consult-ribbon" aria-label="Book Appointment">
        <HeartAnimation variant="ecg" />

        <div className="container home-z1">
          <div className="consult-ribbon-center">
            <span className="section-kicker section-kicker--light">Medanta – The Medicity · Gurugram</span>
            <h2>Consult Dr. Praveen Chandra at Medanta</h2>
            <p className="tabular-nums">
              Sector 38, Gurugram · <a href={`tel:${CONTACT_INFO.phones[0]}`}>{CONTACT_INFO.phones[0]}</a> · <a href={`tel:${CONTACT_INFO.phones[1]}`}>{CONTACT_INFO.phones[1]}</a> · Emergency 1068
            </p>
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
