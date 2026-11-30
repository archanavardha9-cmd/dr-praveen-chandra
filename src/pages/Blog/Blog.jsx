// Blog.jsx – Warm-Stone Broadsheet Masthead Hero, Vascular-Flow Monograph Spread & Staggered Knowledge Grid
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from '../../components/motion/SplitHeading';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { BLOG_POSTS } from '../../data/blogData';
import { CONTACT_INFO } from '../../data/doctorData';
import './Blog.css';

gsap.registerPlugin(ScrollTrigger);

const POSTS_PER_PAGE = 9;

export default function Blog() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const pageRef = useRef(null);

  const categories = ['All', ...new Set(BLOG_POSTS.map((p) => p.category).filter(Boolean))];

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const currentPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const hasLeadFeature = currentPosts.length > 1;
  const leadPost = hasLeadFeature ? currentPosts[0] : null;
  const gridPosts = hasLeadFeature ? currentPosts.slice(1) : currentPosts;

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // ── 1. WARM-STONE BROADSHEET MASTHEAD HERO — Staggered column reveal + curtain plate ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.blog-mast-kicker', { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45 }, 0.04)
          .fromTo(
            '.blog-hero-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.56, stagger: 0.04 },
            0.08
          )
          .fromTo('.blog-hero-lead', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.44 }, 0.2)
          .fromTo(
            '.blog-mast-plate',
            { clipPath: 'inset(0 0 0 100% round 18px)', scale: 1.04, opacity: 0 },
            { clipPath: 'inset(0 0 0 0% round 18px)', scale: 1, opacity: 1, duration: 0.72 },
            0.08
          )
          .fromTo('.blog-stat-box', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.24);

        gsap.to('.blog-mast-plate', {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '.blog-hero-monument',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        // ── Filter bar clean horizontal glide ──
        gsap.fromTo(
          '.blog-filter-bar',
          { x: -36 },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.blog-listing-stage',
              start: 'top 92%',
              end: 'top 58%',
              scrub: 0.6,
            },
          }
        );

        // ── 3. CONSULTATION CTA RIBBON ──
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

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Lead editorial spread + staggered grid cards
  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (document.querySelector('.blog-lead-spread')) {
          gsap.fromTo(
            '.blog-lead-spread',
            { scale: 0.93, y: 28, clipPath: 'inset(4% 3% 4% 3% round 22px)' },
            {
              scale: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0% round 22px)',
              ease: 'none',
              scrollTrigger: {
                trigger: '.blog-lead-spread',
                start: 'top 92%',
                end: 'top 52%',
                scrub: 0.65,
              },
            }
          );
        }

        const cards = gsap.utils.toArray('.blog-compact-card');
        cards.forEach((card, i) => {
          const rot = i % 3 === 0 ? -1.4 : i % 3 === 2 ? 1.4 : 0;
          const cardTl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top 94%',
              end: 'bottom 8%',
              scrub: 0.65,
            },
          });

          cardTl
            .fromTo(
              card,
              { scale: 0.92, y: 34, rotate: rot },
              { scale: 1, y: 0, rotate: 0, duration: 0.36, ease: 'power2.out' },
              0
            )
            .to(card, { scale: 1, y: 0, rotate: 0, duration: 0.36 }, 0.36)
            .to(card, { scale: 0.95, y: -16, duration: 0.28, ease: 'power2.in' }, 0.72);
        });
      }, scopeEl);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [currentPage, selectedCategory]);

  return (
    <div ref={pageRef} className="blog-page-root">
      {/* ── 1. LUMINOUS WARM-STONE BROADSHEET MASTHEAD HERO ── */}
      <section className="blog-hero-monument" aria-label="Cardiology Insights & Articles">
        <SectionBackground variant="cardiac-particles" theme="light" focalX={0.78} focalY={0.48} />

        <div className="container blog-z1">
          <div className="blog-hero-split-grid">
            <div className="blog-mast-copy">
              <div className="blog-mast-kicker">
                Clinical Monograph &amp; Editorial Archive
              </div>
              <SplitHeading as="h1" className="blog-hero-title" text="Comprehensive Cardiology Knowledge Base" />
              <p className="blog-hero-lead">
                Over 50 clinical articles and procedure guides authored by Padma Shri Dr. Praveen Chandra — covering TAVI aortic valves, MitraClip repair, Intravascular Lithotripsy (IVL), and acute cardiac care at Medanta – The Medicity.
              </p>
            </div>

            <div className="blog-mast-ledger-col">
              <div className="blog-mast-plate">
                <ResponsiveImage
                  src="/images/publications/tavi-multidisciplinary-planning.webp"
                  alt="TAVI and Structural Heart Clinical Publication"
                  priority
                  objectFit="cover"
                  objectPosition="center"
                  sizes="(max-width: 960px) 92vw, 480px"
                />
              </div>

              <div className="blog-hero-stats">
                <div className="blog-stat-box">
                  <span className="blog-stat-num tabular-nums">{BLOG_POSTS.length}+</span>
                  <span className="blog-stat-lbl">Full Articles</span>
                </div>
                <div className="blog-stat-box">
                  <span className="blog-stat-num tabular-nums">30+ Yrs</span>
                  <span className="blog-stat-lbl">Clinical Insight</span>
                </div>
                <div className="blog-stat-box">
                  <span className="blog-stat-num tabular-nums">100%</span>
                  <span className="blog-stat-lbl">Original Text</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. EDITORIAL LEAD SPREAD + STAGGERED ARTICLE GRID ── */}
      <section className="section blog-listing-stage" aria-label="All Blog Articles">
        <SectionBackground variant="vascular-flow" theme="light" />

        <div className="container blog-z1">
          <div className="blog-filter-bar" role="tablist" aria-label="Filter articles by category">
            {categories.slice(0, 8).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`blog-filter-tab ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {leadPost && (
            <article className="blog-lead-spread">
              <div className="blog-lead-media">
                <ResponsiveImage
                  src={leadPost.image}
                  fallbackSrc="/images/publications/tavi-multidisciplinary-planning.webp"
                  alt={leadPost.title}
                  objectFit="contain"
                  sizes="(max-width: 960px) 92vw, 520px"
                />
              </div>
              <div className="blog-lead-body">
                <div className="blog-compact-meta">
                  <span className="blog-lead-tag">Featured Clinical Guide</span>
                  <span aria-hidden="true">·</span>
                  {leadPost.category && (
                    <>
                      <span className="blog-compact-cat-text">{leadPost.category}</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span>{leadPost.date}</span>
                </div>
                <h2 className="blog-lead-title">
                  <Link to={`/blog/${leadPost.slug}`}>{leadPost.title}</Link>
                </h2>
                <Link to={`/blog/${leadPost.slug}`} className="btn-clinical btn-clinical--primary">
                  Read Full Monograph →
                </Link>
              </div>
            </article>
          )}

          <div className="blog-compact-grid">
            {gridPosts.map((post) => (
              <article key={post.id} className="blog-compact-card">
                <div className="blog-compact-thumb">
                  <ResponsiveImage
                    src={post.image}
                    fallbackSrc="/images/illustrations/coronary-stent-ivl.webp"
                    alt={post.title}
                    objectFit="contain"
                    sizes="(max-width: 768px) 92vw, 360px"
                  />
                </div>

                <div className="blog-compact-body">
                  <div className="blog-compact-meta">
                    {post.category && (
                      <>
                        <span className="blog-compact-cat-text">{post.category}</span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>{post.date}</span>
                  </div>
                  <h2 className="blog-compact-title">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <div className="blog-compact-action">
                    <Link to={`/blog/${post.slug}`} className="btn-read-full">
                      Read Full Article <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="blog-pagination" aria-label="Blog Pagination">
              <button
                type="button"
                className="pagination-btn"
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                disabled={currentPage === 1}
              >
                ← Previous
              </button>

              <div className="pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`pagination-num ${currentPage === num ? 'is-active' : ''}`}
                    onClick={() => {
                      setCurrentPage(num);
                      window.scrollTo({ top: 400, behavior: 'smooth' });
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="pagination-btn"
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                disabled={currentPage === totalPages}
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── 3. CONSULTATION CALLOUT ── */}
      <section className="blog-cta-ribbon" aria-label="Schedule Consultation">
        <HeartAnimation variant="ecg" color="#7dd3fc" />
        <div className="container blog-z1">
          <div className="blog-cta-inner">
            <div>
              <h2>Have Questions About a Complex Cardiac Condition?</h2>
              <p>Schedule an outpatient evaluation with Padma Shri Dr. Praveen Chandra at Medanta – The Medicity.</p>
            </div>
            <a
              href={CONTACT_INFO.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-clinical btn-clinical--light"
            >
              Book Consultation at Medanta ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
