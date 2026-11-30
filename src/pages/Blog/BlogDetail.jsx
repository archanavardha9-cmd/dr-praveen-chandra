// BlogDetail.jsx – Architectural Sapphire-Slate Reading Header, Preserved Original Prose & ECG CTA Ribbon
import { useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from '../../components/motion/SplitHeading';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { BLOG_POSTS } from '../../data/blogData';
import { DOCTOR, CONTACT_INFO } from '../../data/doctorData';
import './Blog.css';

gsap.registerPlugin(ScrollTrigger);

export default function BlogDetail() {
  const { slug } = useParams();
  const pageRef = useRef(null);

  const post = BLOG_POSTS.find((p) => p.slug === slug || p.id === slug);
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug && p.id !== slug).slice(0, 4);

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const headerMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        headerMount
          .fromTo('.blog-breadcrumbs', { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42 }, 0.04)
          .fromTo('.blog-detail-kicker', { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42 }, 0.08)
          .fromTo(
            '.blog-detail-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.56, stagger: 0.04 },
            0.12
          )
          .fromTo('.blog-detail-meta-bar', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.44 }, 0.24)
          .fromTo(
            '.blog-detail-specimen-card',
            { clipPath: 'inset(0 0 0 100% round 20px)', scale: 1.04, opacity: 0 },
            { clipPath: 'inset(0 0 0 0% round 20px)', scale: 1, opacity: 1, duration: 0.68 },
            0.1
          );

        gsap.to('.blog-detail-specimen-card', {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '.blog-detail-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.fromTo(
          '.blog-sidebar',
          { x: 36 },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.blog-detail-stage',
              start: 'top 90%',
              end: 'top 45%',
              scrub: 0.65,
            },
          }
        );

        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.blog-cta-ribbon',
            start: 'top 92%',
            end: 'bottom 15%',
            scrub: 0.65,
          },
        });
        ctaTl
          .fromTo('.blog-cta-inner > div:first-child', { x: -55 }, { x: 0, duration: 0.4 }, 0)
          .fromTo('.blog-cta-inner .btn-clinical', { x: 55 }, { x: 0, duration: 0.4 }, 0)
          .to('.blog-cta-inner', { scale: 1, y: 0, duration: 0.35 }, 0.4)
          .to('.blog-cta-inner', { scale: 0.96, y: -14, duration: 0.25 }, 0.75);
      }, scopeEl);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [slug]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div ref={pageRef} className="blog-detail-root">
      {/* ── 1. ARCHITECTURAL SAPPHIRE-SLATE READING HEADER ── */}
      <section className="blog-detail-hero" aria-label={post.title}>
        <SectionBackground variant="vascular-flow" theme="dark" focalX={0.8} focalY={0.5} />

        <div className="container blog-z1">
          <div className="blog-detail-hero-grid">
            <div className="blog-detail-hero-copy">
              <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to="/blog">Blog</Link>
                <span>/</span>
                <span>{post.category || 'Article'}</span>
              </nav>

              <div className="blog-detail-kicker">
                {post.category || 'Cardiology Clinical Monograph'}
              </div>
              <SplitHeading as="h1" className="blog-detail-title" text={post.title} />

              <div className="blog-detail-meta-bar">
                <div className="blog-author-chip">
                  <img
                    src={DOCTOR.images.profile}
                    alt={DOCTOR.name}
                    className="blog-author-avatar"
                  />
                  <div>
                    <div className="blog-author-name">{DOCTOR.name}</div>
                    <div className="blog-author-role">{DOCTOR.title}</div>
                  </div>
                </div>

                <div className="blog-detail-pub-meta">
                  <span>Published: {post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>Medanta – The Medicity, Gurugram</span>
                </div>
              </div>
            </div>

            <div className="blog-detail-specimen-card">
              <ResponsiveImage
                src={post.image || '/images/illustrations/coronary-stent-ivl.webp'}
                fallbackSrc="/images/illustrations/coronary-stent-ivl.webp"
                alt={post.title}
                priority
                objectFit="contain"
                sizes="(max-width: 960px) 92vw, 440px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. EXACT ORIGINAL ARTICLE CONTENT + SIDEBAR ── */}
      <section className="section blog-detail-stage">
        <div className="container blog-z1">
          <div className="blog-detail-layout">
            <article className="blog-article-body">
              <div
                className="blog-exact-content"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
            </article>

            <aside className="blog-sidebar">
              <div className="blog-sidebar-card">
                <h3>About Dr. Praveen Chandra</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-body)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {DOCTOR.bio}
                </p>
                <a
                  href={CONTACT_INFO.appointmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-clinical btn-clinical--primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Book Consultation ↗
                </a>
              </div>

              <div className="blog-sidebar-card">
                <h3>Related Articles</h3>
                <div className="blog-recent-list">
                  {otherPosts.map((op) => (
                    <Link key={op.id} to={`/blog/${op.slug}`} className="blog-recent-item">
                      <h4>{op.title}</h4>
                      <span className="blog-recent-date">{op.date} · {op.category}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── 3. BOTTOM CTA ── */}
      <section className="blog-cta-ribbon" aria-label="Book Consultation">
        <HeartAnimation variant="ecg" color="#7dd3fc" />
        <div className="container blog-z1">
          <div className="blog-cta-inner">
            <div>
              <h2>Consult with Padma Shri Dr. Praveen Chandra</h2>
              <p>Specialist outpatient evaluations &amp; angiogram second opinions at Medanta – The Medicity.</p>
            </div>
            <a
              href={CONTACT_INFO.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-clinical btn-clinical--light"
            >
              Schedule Consultation ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
