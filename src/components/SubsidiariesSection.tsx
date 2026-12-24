import { useEffect, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { SUBSIDIARIES, SubsidiaryItem } from '../data/radisData';
import { SafeImage } from './SafeImage';

interface SubsidiariesSectionProps {
  onSelectInquiry: (subject: string) => void;
}

export function SubsidiariesSection({ onSelectInquiry }: SubsidiariesSectionProps) {
  const [activeSubsidiary, setActiveSubsidiary] = useState<SubsidiaryItem | null>(null);

  useEffect(() => {
    if (!activeSubsidiary) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSubsidiary(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSubsidiary]);

  return (
    <section
      id="subsidiaries"
      className="relative bg-luxury-cream text-[#1E293B] py-20 lg:py-28 overflow-hidden"
    >
      <div className="absolute inset-0 subtle-cream-grid opacity-75 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 trade-arrows-light opacity-85 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 h-px gold-hairline-subtle" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-14 reveal-item">
          <div className="max-w-2xl">
            <p className="section-kicker text-[13px] font-semibold text-[#8E6C1F] mb-3 tracking-wide">
              ساختار و زیرمجموعه‌های هلدینگ
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.45rem)] font-bold text-[#0B1622] leading-[1.35]">
              هم‌افزایی تخصصی در{' '}
              <span className="text-gold-gradient-dark">چهار صنعت کلیدی</span>
            </h2>
            <div className="w-24 h-[2px] gold-divider-start mt-4" aria-hidden="true" />
          </div>
          <p className="text-[14.5px] text-[#3F4E63] max-w-md leading-[1.85]">
            هر واحد زیرمجموعه رادیس با تمرکز مستقل و پشتیبانی مشترک هلدینگ، زنجیره کامل تجارت تا
            سرمایه‌گذاری را پوشش می‌دهد.
          </p>
        </div>

        {/* Refined light-mode horizontal editorial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {SUBSIDIARIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSubsidiary(item)}
              className="reveal-item luxury-card-light sheen-hover group relative flex flex-col sm:flex-row items-stretch text-right cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59D47]"
            >
              {/* Image Half */}
              <div className="relative w-full sm:w-[42%] min-h-[200px] sm:min-h-[235px] overflow-hidden shrink-0 bg-[#0B1622]">
                {/* تصویر اختصاصی بخش {item.title} */}
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/78 via-[#0B1622]/22 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-4 right-4 text-[12px] font-semibold text-[#E0B85A] font-persian-num tracking-wide">
                  {item.code}
                </span>
              </div>

              {/* Content Half */}
              <div className="relative z-10 flex flex-col justify-between p-6 sm:p-7 flex-1">
                <div>
                  <h3 className="text-[19px] font-bold text-[#0B1622] mb-2 group-hover:text-[#8E6C1F] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-[#435267] leading-[1.8] mb-5">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C59D47]/25 flex items-center justify-between gap-3">
                  <span className="text-[12px] font-medium text-[#8E6C1F] truncate">
                    {item.corridors}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0B1622] group-hover:text-[#8E6C1F] whitespace-nowrap shrink-0">
                    <span>جزئیات</span>
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Subsidiary Detail Modal */}
      {activeSubsidiary && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/78 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="subsidiary-modal-title"
          onClick={() => setActiveSubsidiary(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#0B1622] border border-[#C59D47]/45 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 shrink-0 bg-[#070F18]">
              <SafeImage
                src={activeSubsidiary.image}
                alt={activeSubsidiary.imageAlt}
                fallbackTitle={activeSubsidiary.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B1622] via-[#0B1622]/40 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setActiveSubsidiary(null)}
                aria-label="بستن پنجره"
                className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center bg-[#0B1622]/80 border border-white/20 text-[#F8F6F1] hover:border-[#E0B85A] hover:text-[#E0B85A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 right-6 left-6">
                <p className="text-[12px] font-medium text-[#E0B85A] mb-1 font-persian-num">
                  واحد {activeSubsidiary.code} · {activeSubsidiary.corridors}
                </p>
                <h3
                  id="subsidiary-modal-title"
                  className="text-2xl font-bold text-[#F8F6F1]"
                >
                  {activeSubsidiary.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <p className="text-[15px] text-[#F1F5F9]/85 leading-[1.9] mb-6">
                {activeSubsidiary.description}
              </p>

              <div className="pt-5 border-t border-white/10 mb-7">
                <h4 className="text-[13px] font-semibold text-[#E0B85A] mb-3">
                  محورهای تمرکز تخصصی
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeSubsidiary.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="text-[13px] text-[#F1F5F9]/85 py-2.5 px-3.5 bg-[#070F18]/75 border border-white/10"
                    >
                      {area}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const subject = activeSubsidiary.inquirySubject;
                    setActiveSubsidiary(null);
                    onSelectInquiry(subject);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-semibold text-[#0B1622] bg-gold-gradient hover:brightness-110 transition-all rounded-[3px] cursor-pointer"
                >
                  <span>درخواست همکاری با این بخش</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSubsidiary(null)}
                  className="inline-flex items-center justify-center px-6 py-3 text-[14px] font-medium text-[#F1F5F9]/85 border border-white/20 hover:border-[#C59D47]/50 transition-colors rounded-[3px] cursor-pointer"
                >
                  بستن
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
