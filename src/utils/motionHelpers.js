// motionHelpers.js – Clean GSAP helpers for numeric counters and timelines
import { gsap } from 'gsap';

/**
 * Animates numeric values on elements containing a number (e.g. "30+", "15,000+", "100%").
 * Keeps exact prefix/suffix/comma formatting untouched.
 */
export function animateNumericCounters(elements, scrollTrigger) {
  const list = gsap.utils.toArray(elements);
  list.forEach((el, idx) => {
    const raw = (el.dataset.targetText || el.textContent || '').trim();
    el.dataset.targetText = raw;

    const match = raw.match(/^(.*?)(\d[\d,]*)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr.replace(/,/g, ''), 10);
    if (!Number.isFinite(target) || target <= 1 || /^(st|nd|rd|th)\b/i.test(suffix)) return;

    const useCommas = numStr.includes(',');
    const counter = { value: 0 };

    gsap.to(counter, {
      value: target,
      duration: 0.9,
      delay: idx * 0.06,
      ease: 'power2.out',
      scrollTrigger,
      onUpdate: () => {
        const rounded = Math.round(counter.value);
        const formatted = useCommas ? rounded.toLocaleString('en-US') : String(rounded);
        el.textContent = `${prefix}${formatted}${suffix}`;
      },
      onComplete: () => {
        el.textContent = raw;
      },
    });
  });
}
