import {
  ArrowLeft,
  Award,
  BriefcaseBusiness,
  Compass,
  Container,
  Factory,
  GraduationCap,
  Layers,
  Ship,
  Target,
} from 'lucide-react';
import { CORE_SERVICES, ServiceItem } from '../data/radisData';

interface ServicesSectionProps {
  onSelectService: (subject: string) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-6 h-6 text-[#E0B85A] stroke-[1.6]';
  switch (icon) {
    case 'ship':
      return <Ship className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'chart':
      return <BriefcaseBusiness className={cls} />;
    case 'container':
      return <Container className={cls} />;
    case 'target':
      return <Target className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'graduation':
      return <GraduationCap className={cls} />;
    case 'factory':
      return <Factory className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-luxury-dark text-[#F1F5F9] py-20 lg:py-28 overflow-hidden"
    >
      <div className="absolute inset-0 trade-grid-dark opacity-45 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-1/3 -left-32 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(197,157,71,0.08)_0%,rgba(197,157,71,0)_70%)] pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute top-0 inset-x-0 h-px gold-divider-center opacity-55" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 h-px gold-divider-center opacity-55" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14 reveal-item">
          <p className="section-kicker text-[13px] font-medium text-[#E0B85A] mb-3 tracking-wide">
            حوزه‌های فعالیت
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#F8F6F1] leading-[1.35] mb-4">
            خدمات تخصصی بازرگانی و{' '}
            <span className="text-gold-gradient">توسعه کسب‌وکار</span>
          </h2>
          <div className="w-24 h-[2px] gold-divider-start mb-5" aria-hidden="true" />
          <p className="text-[15.5px] text-[#F1F5F9]/82 leading-[1.88]">
            از واردات و صادرات تا کوچینگ، برندینگ، آموزش تخصصی، راه‌اندازی صنعتی و تأمین مواد اولیه؛
            هر ۹ محور تخصصی رادیس با استاندارد واحد کیفیت و پاسخگویی اجرا می‌شوند.
          </p>
        </div>

        {/* Balanced 3x3 Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="reveal-item luxury-card-dark sheen-hover group relative flex flex-col p-7"
            >
              <div className="relative z-10 flex items-center justify-between mb-6">
                <div className="luxury-icon-tile w-12 h-12 flex items-center justify-center rounded-[3px] transition-transform duration-300 group-hover:scale-105">
                  <ServiceIcon icon={service.icon} />
                </div>
                <span className="text-[13px] font-semibold text-[#E0B85A] font-persian-num tracking-wide">
                  {service.number}
                </span>
              </div>

              <h3 className="relative z-10 text-[18px] font-bold text-[#F8F6F1] mb-3 leading-[1.45]">
                {service.title}
              </h3>

              <p className="relative z-10 text-[14px] text-[#F1F5F9]/80 leading-[1.82] mb-6">
                {service.summary}
              </p>

              {/* Quiet unboxed capability list separated by hairlines */}
              <ul className="relative z-10 mt-auto space-y-2.5 pt-5 border-t border-[#C59D47]/16 mb-6">
                {service.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-[13px] text-[#F1F5F9]/85"
                  >
                    <span
                      className="w-1.5 h-1.5 mt-2 rotate-45 bg-[#C59D47] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectService(service.inquirySubject)}
                className="relative z-10 inline-flex items-center gap-2 text-[13px] font-semibold text-[#E0B85A] group-hover:text-[#F8F6F1] transition-colors cursor-pointer self-start focus:outline-none focus-visible:underline"
              >
                <span>درخواست مشاوره این حوزه</span>
                <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
