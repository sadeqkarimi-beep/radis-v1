import { useEffect, useRef, useState } from 'react';
import { STATS_ITEMS, toPersianDigits } from '../data/radisData';

function CounterNumber({
  target,
  prefix = '',
  suffix = '',
  active,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const duration = 1500;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="font-persian-num inline-flex items-baseline gap-0.5 dir-ltr" dir="ltr">
      <span>{prefix}</span>
      <span>{toPersianDigits(display)}</span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

export function StatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative bg-luxury-dark-alt text-[#F1F5F9] py-20 lg:py-24 overflow-hidden"
    >
      {/* Subtle trade-grid overlay & radial divider rules */}
      <div className="absolute inset-0 trade-grid-dark opacity-45 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-0 inset-x-0 h-px gold-divider-center opacity-60" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 h-px gold-divider-center opacity-60" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 pb-6 border-b border-[#C59D47]/20">
          <div>
            <p className="section-kicker text-[13px] font-medium text-[#E0B85A] mb-2.5 tracking-wide">
              آمار و دستاوردها
            </p>
            <h2 className="text-[clamp(1.5rem,2.5vw,2.1rem)] font-bold text-[#F8F6F1]">
              اعتبار رادیس در <span className="text-gold-gradient">آینه اعداد</span>
            </h2>
          </div>
          <p className="text-[14px] text-[#F1F5F9]/76 max-w-md leading-relaxed">
            نتیجه یک دهه تمرکز بر انضباط تجاری، انتخاب شرکای معتبر و اجرای دقیق تعهدات فرامرزی.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {STATS_ITEMS.map((item) => (
            <div
              key={item.id}
              className="luxury-stat-card sheen-hover flex flex-col items-start p-6 sm:p-7 rounded-[3px]"
            >
              <div className="relative z-10 text-[clamp(2.2rem,3.6vw,3.15rem)] font-extrabold text-gold-gradient leading-none mb-3">
                <CounterNumber
                  target={item.value}
                  prefix={item.prefix}
                  suffix={item.suffix}
                  active={isVisible}
                />
              </div>
              <div className="relative z-10 w-10 h-px bg-[#C59D47]/45 mb-3" aria-hidden="true" />
              <h3 className="relative z-10 text-[16px] font-bold text-[#F8F6F1] mb-1.5">{item.label}</h3>
              <p className="relative z-10 text-[13px] text-[#F1F5F9]/74 leading-[1.7]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
