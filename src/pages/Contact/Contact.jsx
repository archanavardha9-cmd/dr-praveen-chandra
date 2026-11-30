// Contact.jsx – Luminous Ice-Azure OPD Split Hub, Transit Map Stage, Diagnostic Checklist & 24/7 Emergency Band
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AppointmentButton from '../../components/common/AppointmentButton';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SplitHeading from '../../components/motion/SplitHeading';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { useAutoCycle } from '../../hooks/useAutoCycle';
import { CONTACT_INFO, DOCTOR } from '../../data/doctorData';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const PRE_VISIT_DOCS = [
  { id: 'ecg', label: 'Recent 12-Lead ECG report' },
  { id: 'echo', label: '2D Echocardiogram (Echo) report & measurements' },
  { id: 'angio', label: 'Coronary Angiogram CD / DVD (if previously performed)' },
  { id: 'meds', label: 'Current prescription list & prior discharge summaries' },
];

const TRANSIT_ROUTES = [
  {
    id: 'airport',
    mode: 'Air Arrival',
    name: 'Indira Gandhi International Airport (T3)',
    distance: '~19 km · 30–35 min via NH-48',
    detail: 'Direct cab via NH-48 (~30 min). International Desk concierge assists with airport transfers and medical visa coordination.',
  },
  {
    id: 'metro',
    mode: 'Delhi Metro',
    name: 'Millennium City Centre (Yellow Line)',
    distance: '~5.2 km · 12 min auto/cab',
    detail: 'Yellow Line terminal connects Central Delhi and New Delhi Railway Station directly to the Medanta Road approach.',
  },
  {
    id: 'highway',
    mode: 'Expressway',
    name: 'NH-48 / Bakhtawar Chowk Approach',
    distance: 'Gate 1 & Cardiology OPD Wing',
    detail: 'Multi-level hospital parking available for patient families entering via CH Baktawar Singh Road, Sector 38, Gurugram.',
  },
];

export default function Contact() {
  const transitCycle = useAutoCycle(TRANSIT_ROUTES.length, 5000);
  const [checkedDocs, setCheckedDocs] = useState({});
  const pageRef = useRef(null);

  const activeRoute = TRANSIT_ROUTES[transitCycle.activeIndex];
  const completedCount = PRE_VISIT_DOCS.filter((d) => checkedDocs[d.id]).length;

  const toggleDoc = (id) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // ── 1. LUMINOUS ICE-AZURE SPLIT OPD HERO — Staggered ledger + dual-frame opposing parallax ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.cnt-hero-kicker', { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45 }, 0.04)
          .fromTo(
            '.cnt-main-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.56, stagger: 0.04 },
            0.08
          )
          .fromTo('.cnt-main-lead', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.44 }, 0.2)
          .fromTo('.cnt-hero-actions > *', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.26)
          .fromTo('.cnt-fact-box', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.32)
          .fromTo(
            '.cnt-collage-primary',
            { clipPath: 'inset(0 0 0 100% round 22px)', scale: 1.04, opacity: 0 },
            { clipPath: 'inset(0 0 0 0% round 22px)', scale: 1, opacity: 1, duration: 0.72 },
            0.08
          )
          .fromTo('.cnt-collage-inset', { y: 26, x: -16, opacity: 0 }, { y: 0, x: 0, opacity: 1, duration: 0.5 }, 0.28);

        gsap.to('.cnt-collage-primary', {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: '.cnt-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
        gsap.to('.cnt-collage-inset', {
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: '.cnt-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        // ── 2. HOSPITAL HUB & MAP — Horizontal opposing merge & curtain frame ──
        const hubTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.cnt-hub-stage',
            start: 'top 90%',
            end: 'bottom 10%',
            scrub: 0.7,
          },
        });

        hubTl
          .fromTo('.cnt-hub-left', { x: -48, y: 20 }, { x: 0, y: 0, duration: 0.36, ease: 'power2.out' }, 0)
          .fromTo(
            '.cnt-hub-right',
            { x: 52, y: -16, scale: 0.92 },
            { x: 0, y: 0, scale: 1.01, duration: 0.36, ease: 'power2.out' },
            0
          )
          .to('.cnt-hub-right', { scale: 1, x: 0, y: 0, duration: 0.34 }, 0.36)
          .to('.cnt-hub-left', { x: -24, duration: 0.3 }, 0.7)
          .to('.cnt-hub-right', { x: 24, scale: 0.95, duration: 0.3 }, 0.7);

        // ── 3. PRE-VISIT CHECKLIST & INTERNATIONAL CARE — Curtain uncover ──
        const prepTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.cnt-prep-stage',
            start: 'top 90%',
            end: 'bottom 10%',
            scrub: 0.7,
          },
        });

        prepTl
          .fromTo('.cnt-checklist-col', { x: -46 }, { x: 0, duration: 0.36, ease: 'power2.out' }, 0)
          .fromTo(
            '.cnt-intl-visual-main',
            { clipPath: 'inset(6% 6% 6% 6% round 20px)', scale: 0.92, x: 46 },
            { clipPath: 'inset(0% 0% 0% 0% round 20px)', scale: 1, x: 0, duration: 0.36, ease: 'power2.out' },
            0
          )
          .to(['.cnt-checklist-col', '.cnt-intl-visual-main'], { x: 0, scale: 1, duration: 0.34 }, 0.36)
          .to('.cnt-checklist-col', { x: -22, duration: 0.3 }, 0.7)
          .to('.cnt-intl-col', { scale: 0.96, y: -18, duration: 0.3 }, 0.7);

        // ── 4. EMERGENCY BAND — Opposing split ──
        const emgTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.cnt-emergency-band',
            start: 'top 92%',
            end: 'bottom 12%',
            scrub: 0.65,
          },
        });
        emgTl
          .fromTo('.cnt-emergency-flex > div:first-child', { x: -55 }, { x: 0, duration: 0.4 }, 0)
          .fromTo('.cnt-emergency-flex .btn-clinical', { x: 55 }, { x: 0, duration: 0.4 }, 0)
          .to('.cnt-emergency-flex', { scale: 1, y: 0, duration: 0.35 }, 0.4)
          .to('.cnt-emergency-flex', { scale: 0.96, y: -14, duration: 0.25 }, 0.75);
      }, scopeEl);

      const timer = setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => {
        clearTimeout(timer);
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="contact-root">
      {/* ── 1. ARCHITECTURAL LUMINOUS ICE-AZURE OPD SPLIT HUB HERO ── */}
      <section className="cnt-hero-stage" aria-label="Medanta OPD Contact">
        <SectionBackground variant="cardiac-particles" theme="light" focalX={0.72} focalY={0.5} />

        <div className="container cnt-z1">
          <div className="cnt-hero-grid">
            <div className="cnt-hero-copy">
              <div className="cnt-hero-kicker">
                {CONTACT_INFO.hospital} · Sector 38, Gurugram
              </div>
              <SplitHeading as="h1" className="cnt-main-title" text="OPD Consultations & Hospital Access" />
              <p className="cnt-main-lead">
                Schedule outpatient appointments, complex coronary reviews, or angiogram second opinions directly with Padma Shri Dr. Praveen Chandra.
              </p>

              <div className="cnt-hero-actions">
                <AppointmentButton variant="primary" size="lg" label="Book Appointment" />
                <a href={`tel:${CONTACT_INFO.phones[0]}`} className="btn-clinical btn-clinical--secondary tabular-nums">
                  Call {CONTACT_INFO.phones[0]}
                </a>
              </div>

              <dl className="cnt-quick-facts">
                <div className="cnt-fact-box">
                  <dt>Direct OPD Lines</dt>
                  <dd className="tabular-nums">
                    <a href={`tel:${CONTACT_INFO.phones[0]}`}>{CONTACT_INFO.phones[0]}</a>
                    {' · '}
                    <a href={`tel:${CONTACT_INFO.phones[1]}`}>{CONTACT_INFO.phones[1]}</a>
                  </dd>
                </div>
                <div className="cnt-fact-box">
                  <dt>Clinical Email</dt>
                  <dd>
                    <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                  </dd>
                </div>
                <div className="cnt-fact-box">
                  <dt>24/7 Cardiac Emergency</dt>
                  <dd className="tabular-nums">
                    Helpline {CONTACT_INFO.emergencyLine} · {CONTACT_INFO.hospitalBoard}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="cnt-hero-collage" aria-hidden="true">
              <div className="cnt-collage-primary">
                <ResponsiveImage
                  src="/images/medical/medanta-gurugram-facility.webp"
                  alt="Medanta – The Medicity Gurugram"
                  priority
                  objectFit="cover"
                  objectPosition="center"
                  sizes="(max-width: 960px) 92vw, 540px"
                />
                <span className="cnt-collage-caption">Medanta Heart Institute · Gurugram</span>
              </div>
              <div className="cnt-collage-inset">
                <div className="cnt-inset-thumb">
                  <ResponsiveImage
                    src={DOCTOR.images.consultation}
                    alt="Outpatient clinical review"
                    priority
                    objectFit="cover"
                    objectPosition="center 25%"
                    sizes="240px"
                  />
                </div>
                <div className="cnt-inset-meta">
                  <span className="cnt-inset-tag">Department of Cardiology</span>
                  <p>Chairman – Interventional Cardiology &amp; Structural Heart</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. INTERACTIVE CAMPUS MAP & AUTO-CYCLING TRANSIT STAGE ── */}
      <section className="section cnt-hub-stage" aria-label="Campus Location and Transit">
        <SectionBackground variant="vascular-flow" theme="light" />

        <div className="container cnt-z1">
          <div className="cnt-hub-grid">
            <div className="cnt-hub-left">
              <div className="section-kicker">Campus Location &amp; Directions</div>
              <SplitHeading as="h2" className="section-heading" text="Medanta – The Medicity, Gurugram" />

              <div className="cnt-address-block">
                <span className="cnt-label-mono">Department Address</span>
                <p>
                  <strong>{CONTACT_INFO.division}</strong>
                  <br />
                  {CONTACT_INFO.address}
                </p>
              </div>

              <div className="cnt-transit-stage">
                <span className="cnt-label-mono">Transit &amp; Arrival Guide</span>
                <div className="transit-tab-bar" role="tablist" aria-label="Arrival routes">
                  {TRANSIT_ROUTES.map((route, idx) => {
                    const isActive = transitCycle.activeIndex === idx;
                    return (
                      <button
                        key={route.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`transit-tab-btn ${isActive ? 'is-active' : ''}`}
                        onClick={() => transitCycle.selectIndex(idx)}
                      >
                        <span>{route.mode}</span>
                        {isActive && (
                          <div className="cycle-progress-track" style={{ marginTop: '0.35rem' }}>
                            <div
                              key={`tr-prog-${transitCycle.cycleKey}`}
                              className="cycle-progress-bar"
                              style={{ animationDuration: '5s' }}
                            />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRoute.id}
                    className="transit-detail-open"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="transit-dist-mono tabular-nums">{activeRoute.distance}</span>
                    <h3>{activeRoute.name}</h3>
                    <p>{activeRoute.detail}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="cnt-hub-right">
              <div className="cnt-map-frame">
                <iframe
                  title="Medanta – The Medicity, Sector 38, Gurugram Location Map"
                  src="https://maps.google.com/maps?q=Medanta%20The%20Medicity%20Sector%2038%20Gurugram&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. PRE-VISIT CHECKLIST & DUAL-VISUAL GLOBAL CARE PANEL ── */}
      <section className="section cnt-prep-stage" aria-label="Consultation Checklist">
        <SectionBackground variant="valve-harmonics" theme="light" />

        <div className="container cnt-z1">
          <div className="cnt-prep-grid">
            <div className="cnt-checklist-col">
              <div className="section-kicker">Patient Preparation</div>
              <SplitHeading as="h2" className="section-heading" text="Diagnostic Records Checklist" />
              <p className="section-lead" style={{ marginBottom: '1.25rem' }}>
                Reports to carry for your outpatient evaluation ({completedCount} / {PRE_VISIT_DOCS.length} ready).
              </p>

              <div className="cnt-checklist-rows">
                {PRE_VISIT_DOCS.map((doc) => {
                  const checked = !!checkedDocs[doc.id];
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      className={`cnt-check-row ${checked ? 'is-checked' : ''}`}
                      onClick={() => toggleDoc(doc.id)}
                      aria-pressed={checked}
                    >
                      <span className="cnt-checkbox-square" aria-hidden="true">
                        {checked ? '✓' : ''}
                      </span>
                      <span>{doc.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="cnt-intl-col">
              <div className="cnt-intl-visual-main">
                <ResponsiveImage
                  src="/images/medical/medanta-gurugram-facility.webp"
                  alt="Medanta – The Medicity Heart Institute Campus, Gurugram"
                  objectFit="cover"
                  objectPosition="center"
                  sizes="(max-width: 960px) 92vw, 520px"
                />
              </div>

              <div className="cnt-intl-body">
                <h3>Outstation &amp; International Patient Coordination</h3>
                <p>
                  Assistance with prior angiogram film review, visa letters, airport transfers from IGI Airport, and remote follow-up via Medanta eClinic.
                </p>
                <div className="cnt-intl-actions">
                  <AppointmentButton variant="primary" size="md" label="Schedule Evaluation" />
                  <a href={`mailto:${CONTACT_INFO.email}`} className="btn-clinical btn-clinical--secondary">
                    Email OPD Desk
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. 24/7 EMERGENCY BAND ── */}
      <section className="cnt-emergency-band" aria-label="24/7 Emergency Heart Line">
        <HeartAnimation variant="ecg" color="#f0c975" />
        <div className="container cnt-z1">
          <div className="cnt-emergency-flex">
            <div>
              <span className="cnt-emg-kicker">Acute Chest Pain or Suspected Heart Attack</span>
              <h2 className="tabular-nums">24/7 Medanta Emergency Helpline: Dial {CONTACT_INFO.emergencyLine}</h2>
              <p>Immediate catheter lab triage for Acute Myocardial Infarction &amp; Emergency Angioplasty.</p>
            </div>
            <a href={`tel:${CONTACT_INFO.emergencyLine}`} className="btn-clinical btn-clinical--light tabular-nums">
              Call Emergency {CONTACT_INFO.emergencyLine}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
