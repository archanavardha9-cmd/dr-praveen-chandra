// About.jsx – Tall non-split monograph hero, expanding career triptych, centered academic fellowship ledger & alternating dual plates
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AppointmentButton from '../../components/common/AppointmentButton';
import SplitHeading from '../../components/motion/SplitHeading';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { useAutoCycle } from '../../hooks/useAutoCycle';
import {
  animateProgressiveHeader,
  applyScrollColorShift,
  animateSectionContent,
  initSectionOverlapTransitions,
} from '../../utils/motionHelpers';
import {
  DOCTOR,
  QUALIFICATIONS,
  FELLOWSHIPS,
  CAREER_TIMELINE,
  ACHIEVEMENTS,
} from '../../data/doctorData';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const MILESTONE_CATEGORIES = [
  {
    id: 'National Honors',
    label: 'National Honors',
    image: DOCTOR.images.awardPodium,
    companion: '/images/newspaper/dr4.webp',
    items: ACHIEVEMENTS.filter((item) => item.category === 'National Honor' || item.category === 'Clinical Honor'),
  },
  {
    id: 'Structural Heart',
    label: 'Structural Heart',
    image: '/images/treatments/valve-replacement-tavi.webp',
    companion: '/images/illustrations/mitraclip-repair-diagram.webp',
    items: ACHIEVEMENTS.filter(
      (item) =>
        item.category === 'Structural Heart' ||
        item.category === 'Coronary Innovation' ||
        item.category === 'Device Pioneer'
    ),
  },
  {
    id: 'Academic & Leadership',
    label: 'Academic & Leadership',
    image: DOCTOR.images.speaking,
    companion: DOCTOR.images.consultation,
    items: ACHIEVEMENTS.filter((item) => item.category === 'Leadership' || item.category === 'Research'),
  },
];

const FELLOWSHIP_DETAILS = {
  FACC: 'Recognized by the American College of Cardiology for sustained excellence in cardiovascular medicine.',
  FESC: 'Awarded by the European Society of Cardiology for contributions to international interventional trials and care.',
  FSCAI: 'Conferred by the Society for Cardiovascular Angiography & Interventions (USA) for catheter therapy leadership.',
  FAPSIC: 'Elected Fellow of the Asia Pacific Society of Interventional Cardiology celebrating regional innovation.',
  FCSI: 'Life Fellow of India’s Cardiological Society advancing national interventional training and standards.',
};

export default function About() {
  const careerCycle = useAutoCycle(CAREER_TIMELINE.length, 5500);
  const fellowshipCycle = useAutoCycle(FELLOWSHIPS.length, 4800);
  const categoryCycle = useAutoCycle(MILESTONE_CATEGORIES.length, 6200);

  const [selectedItemId, setSelectedItemId] = useState(null);
  const pageRef = useRef(null);

  const activeCategory = MILESTONE_CATEGORIES[categoryCycle.activeIndex];
  const activeEra = CAREER_TIMELINE[careerCycle.activeIndex];
  const activeFellowship = FELLOWSHIPS[fellowshipCycle.activeIndex];
  const isLedgerReversed = categoryCycle.activeIndex % 2 === 1;

  const activeItem = selectedItemId
    ? activeCategory.items.find((i) => i.id === selectedItemId) || activeCategory.items[0]
    : activeCategory.items[0];

  const handleCategoryClick = (idx) => {
    categoryCycle.selectIndex(idx);
    setSelectedItemId(null);
  };

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // ── 0. UNIFIED SECTION-OVERLAP CURTAIN STACK ──
        initSectionOverlapTransitions(scopeEl, ':scope > section');

        // ── 1. HERO MONOGRAPH — Vertical masthead + contrasting scale portraits ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.about-hero-kicker', { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42 }, 0.02)
          .fromTo(
            '.about-display-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.54, stagger: 0.036 },
            0.06
          )
          .fromTo('.about-role-sub, .about-short-bio', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.06 }, 0.2)
          .fromTo('.about-hero-actions > *', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08 }, 0.28)
          .fromTo('.about-portrait-frame', { x: -48, scale: 0.92, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.68 }, 0.14)
          .fromTo('.about-podium-frame', { x: 48, scale: 1.05, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.68 }, 0.2)
          .fromTo('.about-credential-cell', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.34);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.about-hero-stage',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
          .to('.about-portrait-frame', { scale: 0.93, x: -20, y: 36, ease: 'none' }, 0)
          .to('.about-podium-frame', { scale: 1.04, x: 20, y: -14, ease: 'none' }, 0);

        // ── 2. CAREER TRIPTYCH — Center oversized shrink + flanking cards rise & align ──
        const careerSec = scopeEl.querySelector('.about-career-stage');
        animateProgressiveHeader(careerSec);
        applyScrollColorShift(careerSec, {
          fromGradient: 'linear-gradient(180deg, #f4f9fe 0%, #eaf6f3 100%)',
          toGradient: 'linear-gradient(180deg, #e3f0fa 0%, #eef5f2 100%)',
          accentSelector: '.career-tab-period, .career-copy-period',
          fromAccent: '#005b94',
          toAccent: '#097c7c',
        });

        const careerTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.about-career-stage',
            start: 'top 92%',
            end: 'top 24%',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });

        careerTl
          .fromTo('.career-era-tab', { y: 20, scale: 0.94, opacity: 0.25 }, { y: 0, scale: 1, opacity: 1, duration: 0.3, stagger: 0.05 }, 0.02)
          .fromTo('.career-triptych-card:nth-child(1)', { x: -32, y: 44, scale: 0.86, opacity: 0.3 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.46 }, 0.08)
          .fromTo('.career-triptych-card:nth-child(2)', { y: -22, scale: 1.08, opacity: 0.35 }, { y: 0, scale: 1, opacity: 1, duration: 0.46 }, 0.1)
          .fromTo('.career-triptych-card:nth-child(3)', { x: 32, y: 52, scale: 0.86, opacity: 0.3 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.46 }, 0.12)
          .fromTo('.career-era-detail-bar', { y: 28, scale: 0.95, opacity: 0.3 }, { y: 0, scale: 1, opacity: 1, duration: 0.38 }, 0.24);

        // ── 3. ACADEMIC & FELLOWSHIPS — Sequential alternating slide + Sapphire->Teal Color Shift ──
        const acadSec = scopeEl.querySelector('.about-academic-stage');
        animateProgressiveHeader(acadSec);
        applyScrollColorShift(acadSec, {
          fromGradient: 'linear-gradient(135deg, #094d7a 0%, #0a6394 55%, #0b6e80 100%)',
          toGradient: 'linear-gradient(135deg, #06395c 0%, #095b77 55%, #0d7a78 100%)',
          accentSelector: '.acad-year-mono, .fellow-region-mono',
          fromAccent: '#f0c975',
          toAccent: '#7ec8f0',
        });

        const acadTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.about-academic-stage',
            start: 'top 92%',
            end: 'top 22%',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });

        acadTl
          .fromTo('.acad-degree-row', { x: -42, scale: 0.96, opacity: 0.28 }, { x: 0, scale: 1, opacity: 1, duration: 0.36, stagger: 0.06 }, 0.04)
          .fromTo('.acad-fellow-panel', { y: 36, scale: 0.9, opacity: 0.3 }, { y: 0, scale: 1, opacity: 1, duration: 0.44 }, 0.16);

        // ── 4. HONORS & FIRSTS — Opposing Shrink & Grow Dual Plates ──
        const ledgerSec = scopeEl.querySelector('.about-ledger-stage');
        animateProgressiveHeader(ledgerSec);
        applyScrollColorShift(ledgerSec, {
          fromBg: '#ffffff',
          toBg: '#eef5fb',
          accentSelector: '.ledger-stage-meta, .ledger-row-year',
          fromAccent: '#b8821c',
          toAccent: '#005b94',
        });

        const ledgerTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.about-ledger-stage',
            start: 'top 92%',
            end: 'top 22%',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });

        ledgerTl
          .fromTo('.ledger-stage-visual', { x: 34, scale: 1.07, opacity: 0.35 }, { x: 0, scale: 1, opacity: 1, duration: 0.48 }, 0.04)
          .fromTo('.ledger-companion-visual', { x: -34, scale: 0.85, opacity: 0.3 }, { x: 0, scale: 1, opacity: 1, duration: 0.48 }, 0.08)
          .fromTo('.ledger-select-card', { y: 26, scale: 0.94, opacity: 0.28 }, { y: 0, scale: 1, opacity: 1, duration: 0.36, stagger: 0.04 }, 0.22);

        // ── 5. CTA FINALE ──
        const ctaSec = scopeEl.querySelector('.about-cta-ribbon');
        applyScrollColorShift(ctaSec, {
          fromGradient: 'linear-gradient(135deg, #094d7a 0%, #0a6394 55%, #0b6e80 100%)',
          toGradient: 'linear-gradient(135deg, #063d61 0%, #0a5875 55%, #0c787a 100%)',
        });

        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.about-cta-ribbon',
            start: 'top 94%',
            end: 'top 42%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });
        ctaTl.fromTo(
          '.about-cta-center > *',
          { y: 26, scale: 0.96, opacity: 0.28 },
          { y: 0, scale: 1, opacity: 1, duration: 0.4, stagger: 0.08 },
          0
        );

        // ── Individual entry-reveal animations for every section ──
        animateSectionContent(scopeEl.querySelector('.about-career-stage'), {
          selectors: '.section-kicker, .section-heading, .section-lead, .career-era-tab, .career-triptych-card, .career-era-detail-bar, .btn-clinical',
          stagger: 0.06,
          fromY: 30,
        });
        animateSectionContent(scopeEl.querySelector('.about-academic-stage'), {
          selectors: '.section-kicker, .section-heading, .section-lead, .acad-degree-row, .acad-fellow-panel, .btn-clinical',
          stagger: 0.06,
          fromY: 30,
        });
        animateSectionContent(scopeEl.querySelector('.about-ledger-stage'), {
          selectors: '.section-kicker, .section-heading, .ledger-filter-tab, .ledger-stage-visual, .ledger-companion-visual, .ledger-select-card, .btn-clinical',
          stagger: 0.06,
          fromY: 30,
        });
        animateSectionContent(scopeEl.querySelector('.about-cta-ribbon'), {
          selectors: '.section-kicker, h2, p, .btn-clinical, .Link',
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
    <div ref={pageRef} className="about-root">
      {/* ── 1. NON-SPLIT ARCHIVAL PORTRAIT MONOGRAPH HERO ── */}
      <section className="about-hero-stage" aria-label="Biography Overview">
        <SectionBackground variant="cardiac-chamber" theme="light" focalX={0.5} focalY={0.44} />

        <div className="container abt-z1">
          <div className="about-hero-masthead">
            <div className="about-hero-kicker">
              Clinical Monograph · King George’s Medical College Alumnus
            </div>
            <SplitHeading as="h1" className="about-display-title" text="Dr. Praveen Chandra" />
            <p className="about-role-sub">
              {DOCTOR.title} · {DOCTOR.hospital}
            </p>
            <p className="about-short-bio">
              Chairman of Interventional Cardiology at Medanta – The Medicity and pioneer of TAVI, MitraClip, and percutaneous myocardial laser revascularization in India.
            </p>
            <div className="about-hero-actions">
              <AppointmentButton variant="primary" size="lg" label="Book Consultation" />
              <Link to="/treatments" className="btn-clinical btn-clinical--secondary">
                Clinical Specialties →
              </Link>
            </div>
          </div>

          <div className="about-portrait-exhibition">
            <div className="about-portrait-frame">
              <div className="about-portrait-img">
                <ResponsiveImage
                  src={DOCTOR.images.profile}
                  alt="Dr. Praveen Chandra — Chairman, Interventional Cardiology at Medanta"
                  priority
                  objectFit="cover"
                  objectPosition="center 14%"
                  sizes="(max-width: 900px) 92vw, 440px"
                />
              </div>
              <div className="about-portrait-caption">
                <span className="tabular-nums">Padma Shri · 2016</span>
                <span>Medanta – The Medicity</span>
              </div>
            </div>

            <div className="about-podium-frame">
              <div className="about-podium-img">
                <ResponsiveImage
                  src={DOCTOR.images.awardPodium}
                  alt="Dr. Praveen Chandra receiving the Padma Shri award at Rashtrapati Bhavan"
                  priority
                  objectFit="cover"
                  objectPosition="center 22%"
                  sizes="(max-width: 900px) 92vw, 520px"
                />
              </div>
              <div className="about-podium-caption">
                <span>Rashtrapati Bhavan Investiture</span>
                <span>Civilian Honor</span>
              </div>
            </div>
          </div>

          <dl className="about-credentials-ledger">
            <div className="about-credential-cell">
              <dt>Medical Lineage</dt>
              <dd className="tabular-nums">MBBS 1985 · MD 1989 · DM 1991</dd>
            </div>
            <div className="about-credential-cell">
              <dt>Global Fellowships</dt>
              <dd>FACC · FESC · FSCAI · FAPSIC · FCSI</dd>
            </div>
            <div className="about-credential-cell">
              <dt>National Recognition</dt>
              <dd className="tabular-nums">Padma Shri Awardee (2016)</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── 2. CAREER TRAJECTORY — EXPANDING 3-ERA PHOTO TRIPTYCH ── */}
      <section className="section about-career-stage" aria-label="Career Milestones">
        <SectionBackground variant="vascular-flow" theme="light" />

        <div className="container abt-z1">
          <div className="about-stage-header abt-career-stage-header">
            <div>
              <div className="section-kicker">Career Trajectory</div>
              <SplitHeading
                as="h2"
                className="section-heading"
                text="Three Decades of Institutional Leadership"
              />
            </div>
            <p className="section-lead">
              Click any appointment chapter below to expand its institutional record.
            </p>
          </div>

          <div className="career-era-tabs-row" role="tablist" aria-label="Career chapters">
            {CAREER_TIMELINE.map((era, idx) => {
              const isActive = careerCycle.activeIndex === idx;
              return (
                <button
                  key={era.period}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`career-era-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => careerCycle.selectIndex(idx)}
                >
                  <div className="career-tab-head">
                    <span className="career-tab-period tabular-nums">{era.period}</span>
                    <span className="career-tab-inst">{era.institution.split(',')[0]}</span>
                  </div>
                  {isActive && (
                    <div className="cycle-progress-track" style={{ marginTop: '0.5rem' }}>
                      <div
                        key={`car-prog-${careerCycle.cycleKey}`}
                        className="cycle-progress-bar"
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="career-triptych-row">
            {CAREER_TIMELINE.map((era, idx) => {
              const isActive = careerCycle.activeIndex === idx;
              return (
                <button
                  key={era.period}
                  type="button"
                  onClick={() => careerCycle.selectIndex(idx)}
                  className={`career-triptych-card ${isActive ? 'is-focused' : ''}`}
                  aria-label={`${era.role} at ${era.institution}`}
                >
                  <div className="career-triptych-img">
                    <ResponsiveImage
                      src={era.photo}
                      alt={`${era.role} at ${era.institution}`}
                      objectFit="cover"
                      objectPosition="center 22%"
                      sizes="(max-width: 900px) 92vw, 44vw"
                    />
                  </div>
                  <div className="career-triptych-overlay">
                    <span className="tabular-nums">{era.period}</span>
                    <h4>{era.institution.split(',')[0]}</h4>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="career-era-detail-bar">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEra.period}
                className="career-era-copy-wide"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              >
                <div>
                  <span className="career-copy-period tabular-nums">{activeEra.period} · {activeEra.caption}</span>
                  <h3>{activeEra.role}</h3>
                  <p className="career-copy-org">{activeEra.institution}</p>
                </div>
                <p className="career-copy-desc">{activeEra.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── 3. KGMC QUALIFICATIONS & GLOBAL FELLOWSHIPS (CENTERED SAPPHIRE STAGE) ── */}
      <section className="section about-academic-stage" aria-label="Academic Qualifications and Fellowships">
        <SectionBackground variant="valve-harmonics" theme="dark" focalX={0.5} focalY={0.52} />

        <div className="container abt-z1">
          <div className="about-stage-center abt-academic-stage-header">
            <div className="section-kicker section-kicker--light">Academic Heritage</div>
            <SplitHeading
              as="h2"
              className="section-heading section-heading--light"
              text="King George’s Medical College & Global Fellowships"
            />
            <p className="section-lead section-lead--light">
              Internal medicine and cardiology super-specialization followed by international cardiology fellowships.
            </p>
          </div>

          <div className="acad-vertical-stack">
            <div className="acad-rows-list">
              {QUALIFICATIONS.map((q) => (
                <div className="acad-degree-row" key={q.degree}>
                  <span className="acad-year-mono tabular-nums">{q.year}</span>
                  <div>
                    <h4>{q.degree} · {q.field}</h4>
                    <p>{q.institution}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="acad-fellow-panel">
              <div className="fellow-selector-bar" role="tablist" aria-label="International fellowships">
                {FELLOWSHIPS.map((f, idx) => {
                  const isActive = fellowshipCycle.activeIndex === idx;
                  return (
                    <button
                      key={f.short}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`fellow-tab-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => fellowshipCycle.selectIndex(idx)}
                    >
                      <span>{f.short}</span>
                    </button>
                  );
                })}
              </div>

              <div className="cycle-progress-track cycle-progress-track--light" style={{ margin: '1rem 0 1.45rem' }}>
                <div
                  key={`fel-prog-${fellowshipCycle.cycleKey}`}
                  className="cycle-progress-bar"
                  style={{ animationDuration: '4.8s' }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFellowship.short}
                  className="fellow-spotlight-body"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -10 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="fellow-region-mono">{activeFellowship.region}</span>
                  <div className="fellow-big-code">{activeFellowship.short}</div>
                  <h3>{activeFellowship.full}</h3>
                  <p>{FELLOWSHIP_DETAILS[activeFellowship.short]}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. HONORS & FIRSTS — ALTERNATING DUAL-PLATE EXHIBITION ── */}
      <section className="section about-ledger-stage" aria-label="Honors and Milestones">
        <SectionBackground variant="cardiac-chamber" theme="light" focalX={0.5} focalY={0.5} />

        <div className="container abt-z1">
          <div className="about-stage-header abt-ledger-stage-header">
            <div>
              <div className="section-kicker">Honors &amp; Clinical Firsts</div>
              <SplitHeading
                as="h2"
                className="section-heading"
                text="Padma Shri & Pioneer Milestones"
              />
            </div>

            <div className="ledger-filter-bar" role="tablist" aria-label="Filter milestones by category">
              {MILESTONE_CATEGORIES.map((cat, idx) => {
                const isActive = categoryCycle.activeIndex === idx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ledger-filter-tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleCategoryClick(idx)}
                  >
                    <span>{cat.label}</span>
                    {isActive && (
                      <div className="cycle-progress-track" style={{ marginTop: '0.35rem' }}>
                        <div
                          key={`cat-prog-${categoryCycle.cycleKey}`}
                          className="cycle-progress-bar"
                          style={{ animationDuration: '6.2s' }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory.id}-${activeItem.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`ledger-dual-exhibition ${isLedgerReversed ? 'is-reversed' : ''}`}>
                {!isLedgerReversed ? (
                  <>
                    <div className="ledger-stage-visual">
                      <ResponsiveImage
                        src={activeItem.photo || activeCategory.image}
                        alt={activeItem.title}
                        objectFit="cover"
                        objectPosition="center 22%"
                        sizes="(max-width: 900px) 92vw, 680px"
                      />
                    </div>
                    <div className="ledger-companion-visual" aria-hidden="true">
                      <ResponsiveImage
                        src={activeCategory.companion}
                        alt=""
                        objectFit="cover"
                        objectPosition="center 22%"
                        sizes="(max-width: 900px) 92vw, 420px"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="ledger-companion-visual" aria-hidden="true">
                      <ResponsiveImage
                        src={activeCategory.companion}
                        alt=""
                        objectFit="cover"
                        objectPosition="center 22%"
                        sizes="(max-width: 900px) 92vw, 420px"
                      />
                    </div>
                    <div className="ledger-stage-visual">
                      <ResponsiveImage
                        src={activeItem.photo || activeCategory.image}
                        alt={activeItem.title}
                        objectFit="cover"
                        objectPosition="center 22%"
                        sizes="(max-width: 900px) 92vw, 680px"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="ledger-active-dossier">
                <span className="ledger-stage-meta tabular-nums">
                  {activeItem.year} · {activeItem.category}
                </span>
                <h3>{activeItem.title}</h3>
                <p>{activeItem.description}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="ledger-selector-strip">
            {activeCategory.items.map((item) => {
              const isSelected = activeItem.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ledger-select-card ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedItemId(item.id)}
                >
                  <div className="ledger-row-top">
                    <span className="ledger-row-year tabular-nums">{item.year}</span>
                    <span className="ledger-row-cat">{item.category}</span>
                  </div>
                  <h4>{item.title}</h4>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. CTA FINALE ── */}
      <section className="about-cta-ribbon" aria-label="Schedule Consultation">
        <HeartAnimation variant="ecg" />
        <div className="container abt-z1">
          <div className="about-cta-center">
            <span className="section-kicker section-kicker--light">Medanta – The Medicity · Gurugram</span>
            <h2>Evaluate Non-Surgical Valve &amp; Coronary Options</h2>
            <p>Outpatient clinics &amp; angiogram second opinions at Medanta – The Medicity, Gurugram.</p>
            <div className="about-cta-actions">
              <AppointmentButton variant="white" size="lg" label="Book Appointment" />
              <Link to="/contact" className="btn-clinical btn-clinical--light">
                Hospital &amp; OPD Access
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
