import { Globe2, ShieldCheck, TrendingUp } from 'lucide-react';
import { BRAND_IMAGES, CORE_VALUES } from '../data/radisData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const renderIcon = (icon: 'shield' | 'globe' | 'trending') => {
    switch (icon) {
      case 'shield':
        return <ShieldCheck className="w-5 h-5 text-[#C59D47] stroke-[1.7]" />;
      case 'globe':
        return <Globe2 className="w-5 h-5 text-[#C59D47] stroke-[1.7]" />;
      case 'trending':
        return <TrendingUp className="w-5 h-5 text-[#C59D47] stroke-[1.7]" />;
    }
  };

  return (
    <section id="about" className="relative bg-luxury-cream text-[#1E293B] py-20 lg:py-28 overflow-hidden">
      {/* Subtle geometric cream grid & faint trade-arrow accent layer */}
      <div className="absolute inset-0 subtle-cream-grid opacity-80 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 trade-arrows-light opacity-90 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 h-px gold-hairline-subtle" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Right Column: Editorial Holding Overview */}
          <div className="lg:col-span-7 flex flex-col justify-center reveal-item">
            <p className="section-kicker text-[13px] font-semibold text-[#8E6C1F] mb-3 tracking-wide">
              درباره هلدینگ رادیس
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#0B1622] leading-[1.35] mb-5">
              پل استراتژیک میان تجارت منطقه‌ای و{' '}
              <span className="text-gold-gradient-dark">بازارهای بین‌المللی</span>
            </h2>
            <div className="w-24 h-[2px] gold-divider-start mb-7" aria-hidden="true" />

            <p className="text-[16px] text-[#283548] leading-[1.9] mb-5">
              شرکت بازرگانی و توسعه کسب‌وکار رادیس با رویکردی نظام‌مند و مبتنی بر شناخت عمیق زنجیره تامین جهانی،
              به‌عنوان شریک راهبردی بنگاه‌های اقتصادی، تولیدکنندگان و سرمایه‌گذاران فعالیت می‌کند. ما پیچیدگی‌های
              منبع‌یابی فرامرزی، نقل‌وانتقالات بین‌المللی، تشریفات گمرکی و ورود به بازارهای صادراتی را به فرآیندهایی
              شفاف، امن و قابل پیش‌بینی تبدیل می‌کنیم.
            </p>
            <p className="text-[15.5px] text-[#3F4E63] leading-[1.9] mb-10">
              هم‌افزایی میان واحدهای تخصصی بازرگانی، لجستیک، فناوری و سرمایه‌گذاری در ساختار هلدینگ رادیس،
              امکان مدیریت یکپارچه پروژه‌ها و مقیاس‌پذیری پایدار کسب‌وکارها را فراهم می‌آورد.
            </p>

            {/* 3 Core Values separated cleanly with delicate hairline dividers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 pt-8 border-t border-[#C59D47]/30">
              {CORE_VALUES.map((item) => (
                <div key={item.id} className="flex flex-col gap-2.5 group">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 flex items-center justify-center rounded-[3px] bg-white/85 border border-[#C59D47]/32 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_-6px_rgba(11,22,34,0.18)] shrink-0 transition-colors duration-200 group-hover:border-[#C59D47]/70">
                      {renderIcon(item.icon)}
                    </span>
                    <h3 className="text-[15.5px] font-bold text-[#0B1622]">{item.title}</h3>
                  </div>
                  <p className="text-[13.5px] text-[#435267] leading-[1.78]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Left Column: Framed Corporate Image with subtle gold accent border */}
          <div className="lg:col-span-5 flex items-center reveal-item">
            <div className="relative w-full h-full min-h-[340px] lg:min-h-[460px]">
              {/* Subtle offset geometric gold hairline frame */}
              <div
                className="absolute -bottom-4 -left-4 w-full h-full border border-[#C59D47]/50 pointer-events-none hidden sm:block"
                aria-hidden="true"
              />
              <div className="sheen-hover relative w-full h-full overflow-hidden border border-[#C59D47]/40 bg-[#0B1622] shadow-[0_24px_48px_-20px_rgba(11,22,34,0.3)]">
                {/* تصویر اتاق جلسات هیئت‌مدیره و فضای سازمانی لوکس رادیس */}
                <SafeImage
                  src={BRAND_IMAGES.aboutBoardroom}
                  alt="اتاق جلسات مدیریتی هلدینگ بازرگانی رادیس با چشم‌انداز شهری در گرگ‌ومیش"
                  fallbackTitle="دفتر مرکزی و اتاق راهبردی رادیس"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070F18]/70 via-[#0B1622]/10 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 inset-x-0 px-6 py-5 border-t border-white/10 flex items-center justify-between text-[#F8F6F1]">
                  <span className="text-[13px] font-medium">مدیریت یکپارچه تجارت و سرمایه‌گذاری</span>
                  <span className="text-[12px] text-[#E0B85A] font-persian-num">تأسیس · ۱۳۹۸</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
