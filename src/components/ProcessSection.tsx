import { PROCESS_STEPS } from '../data/radisData';

export function ProcessSection() {
  return (
    <section id="process" className="relative bg-luxury-cream text-[#1E293B] py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 subtle-cream-grid opacity-75 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 trade-arrows-light opacity-85 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-16 reveal-item">
          <div className="max-w-2xl">
            <p className="section-kicker text-[13px] font-semibold text-[#8E6C1F] mb-3 tracking-wide">
              فرآیند همکاری با رادیس
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.45rem)] font-bold text-[#0B1622] leading-[1.35]">
              چهار گام شفاف از ایده تا{' '}
              <span className="text-gold-gradient-dark">تحویل نهایی</span>
            </h2>
            <div className="w-24 h-[2px] gold-divider-start mt-4" aria-hidden="true" />
          </div>
          <p className="text-[14.5px] text-[#3F4E63] max-w-md leading-[1.8]">
            در تمام مراحل اجرا، یک تیم متخصص متعهد به زمان‌بندی، مستندسازی دقیق و گزارش‌دهی مستمر
            همراه شما خواهد بود.
          </p>
        </div>

        {/* Horizontal 4-Step Timeline */}
        <div className="relative">
          {/* Desktop horizontal antique-gold hairline connector */}
          <div
            className="hidden lg:block absolute top-7 right-12 left-12 h-px bg-gradient-to-l from-[#C59D47] via-[#E0B85A] to-[#C59D47]/30"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="reveal-item group relative flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="luxury-step-badge relative z-10 w-14 h-14 flex items-center justify-center text-[#E0B85A] text-[20px] font-bold font-persian-num shrink-0 rounded-[3px]">
                    {step.number}
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-l from-[#C59D47]/45 to-transparent lg:hidden" aria-hidden="true" />
                </div>

                <div className="luxury-card-light sheen-hover flex-1 p-6 rounded-[3px]">
                  <h3 className="relative z-10 text-[17px] font-bold text-[#0B1622] mb-2.5 leading-[1.45]">
                    {step.title}
                  </h3>
                  <p className="relative z-10 text-[13.8px] text-[#435267] leading-[1.85]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
