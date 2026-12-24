import { ArrowLeft } from 'lucide-react';
import { BRAND_IMAGES } from '../data/radisData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigateContact: () => void;
}

export function HeroSection({ onNavigateContact }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-start lg:items-center bg-luxury-dark overflow-hidden pt-[72px]"
    >
      {/* تصویر اصلی پس‌زمینه هیرو: کره زمین نقطه‌ای با خطوط و نقاط طلایی (در دسکتاپ سمت چپ و در موبایل زیر متن‌ها) */}
      <div
        className="absolute inset-x-0 bottom-0 h-[48%] min-h-[300px] sm:h-[56%] lg:inset-0 lg:h-full lg:min-h-0 parallax-layer"
        style={{ ['--parallax-factor' as string]: '0.12' }}
        aria-hidden="true"
      >
        <SafeImage
          src={BRAND_IMAGES.heroGlobe}
          alt="تصویر کره زمین نقطه‌ای با خطوط و نقاط طلایی نماد شبکه تجارت بین‌المللی رادیس"
          loading="eager"
          className="w-full h-full object-cover object-left opacity-90 lg:opacity-95 lg:scale-[1.03]"
        />
        {/* Feathered top edge mask on mobile/tablet to blend the globe smoothly into deep navy behind the text */}
        <div
          className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#09131E] via-[#09131E]/60 to-transparent lg:hidden"
          aria-hidden="true"
        />
        {/* Right-edge feather on mobile so the empty right side melts seamlessly */}
        <div
          className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#09131E] to-transparent lg:hidden"
          aria-hidden="true"
        />
      </div>

      {/* Desktop directional scrim: keeps the gold globe vivid on the left while ensuring WCAG AA contrast behind right-aligned RTL text */}
      <div
        className="hidden lg:block absolute inset-0 bg-gradient-to-b from-[#070F18]/45 via-transparent to-[#09131E]/88"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute inset-0 bg-gradient-to-l from-[#070F18]/92 via-[#0B1622]/42 via-[46%] to-transparent"
        aria-hidden="true"
      />

      {/* Mobile subtle bottom fade to anchor the hero seamlessly into the next section */}
      <div
        className="lg:hidden absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#09131E]/75 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Ambient subtle antique-gold corner glow */}
      <div
        className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(197,157,71,0.1)_0%,rgba(197,157,71,0)_70%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-12 pb-[270px] sm:pt-16 sm:pb-[340px] lg:py-28">
        <div className="max-w-xl xl:max-w-2xl">
          {/* Quiet unboxed core focus metadata */}
          <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-[#E0B85A] mb-6 tracking-wide">
            <span className="section-kicker">واردات</span>
            <span className="text-[#C59D47]/55" aria-hidden="true">|</span>
            <span>صادرات</span>
            <span className="text-[#C59D47]/55" aria-hidden="true">|</span>
            <span>توسعه کسب‌وکار و سرمایه‌گذاری</span>
          </div>

          <h1 className="text-[clamp(2.15rem,4.4vw,3.65rem)] font-extrabold text-[#F8F6F1] leading-[1.28] mb-6 tracking-[-0.01em]">
            شرکت بازرگانی و توسعه کسب‌وکار{' '}
            <span className="text-gold-gradient">رادیس</span>
          </h1>

          <div className="w-28 h-[2px] gold-divider-start mb-7" aria-hidden="true" />

          <p className="text-[17px] sm:text-[19px] text-[#F1F5F9]/88 font-normal leading-[1.88] max-w-2xl mb-10">
            شریک مطمئن کسب‌وکارهای بین‌المللی در مسیر واردات، صادرات و رشد پایدار؛
            اتصال هوشمند ظرفیت‌های تولید و تجارت به شبکه‌های معتبر جهانی.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#services"
              className="sheen-hover inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[14.5px] font-semibold text-[#0B1622] bg-gold-gradient hover:brightness-105 transition-all duration-200 rounded-[3px] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B85A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1622]"
            >
              <span className="relative z-10">خدمات و حوزه‌های فعالیت</span>
              <ArrowLeft className="w-4 h-4 relative z-10" />
            </a>

            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center justify-center px-7 py-3.5 text-[14.5px] font-medium text-[#F8F6F1] border border-[#D4AF37]/50 bg-[#0B1622]/35 hover:border-[#E0B85A] hover:bg-[#C59D47]/14 shadow-[inset_0_1px_0_rgba(240,211,130,0.12)] transition-all duration-200 rounded-[3px] whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B85A]"
            >
              ارتباط با ما
            </button>
          </div>
        </div>
      </div>

      {/* Bottom delicate gold hairline rule */}
      <div className="absolute bottom-0 inset-x-0 h-px gold-divider-center opacity-60" aria-hidden="true" />
    </section>
  );
}
