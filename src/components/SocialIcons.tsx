import { SOCIAL_LINKS, SocialLink } from '../data/radisData';

function BrandIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
          <path
            fill="#25D366"
            d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.79 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.12.1-1.81-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37Z"
          />
        </svg>
      );
    case 'bale':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
          <path
            fill="#00B58E"
            d="M12 2.2C6.58 2.2 2.2 6.42 2.2 11.63c0 2.02.66 3.88 1.78 5.41l-.96 4.18a.6.6 0 0 0 .74.72l4.26-1.1c1.24.52 2.6.8 3.98.8 5.42 0 9.8-4.22 9.8-9.43 0-5.21-4.38-10.01-9.8-10.01Z"
          />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7.8 11.9l2.7 2.7 5.7-5.7"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
          <defs>
            <linearGradient id="igBrandGradReact" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="35%" stopColor="#DD2A7B" />
              <stop offset="70%" stopColor="#8134AF" />
              <stop offset="100%" stopColor="#515BD4" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" fill="url(#igBrandGradReact)" />
          <circle cx="12" cy="12" r="4.3" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
          <circle cx="17.2" cy="6.9" r="1.25" fill="#FFFFFF" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#0A66C2" />
          <path
            fill="#FFFFFF"
            d="M7.65 9.85h2.15v6.85H7.65V9.85Zm1.07-3.4a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM11.2 9.85h2.06v.94h.03c.29-.54.99-1.12 2.04-1.12 2.18 0 2.59 1.44 2.59 3.3v3.73h-2.15v-3.31c0-.79-.01-1.8-1.1-1.8-1.1 0-1.27.86-1.27 1.74v3.37H11.2V9.85Z"
          />
        </svg>
      );
  }
}

export function SocialIconsRow() {
  return (
    <div className="pt-5 border-t border-white/8">
      <p className="text-[12.5px] text-[#D4AF37] mb-3.5">شبکه‌های اجتماعی و پیام‌رسان‌ها</p>
      <div className="flex flex-wrap items-center gap-3">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className="group inline-flex items-center gap-2.5 h-11 px-3.5 bg-[#070F18] border border-white/14 hover:border-[#C59D47]/65 hover:-translate-y-0.5 transition-all duration-200 rounded-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B85A]"
          >
            <BrandIcon id={item.id} />
            <span className="text-[12.5px] font-medium text-[#F1F5F9]/88 group-hover:text-[#F8F6F1] whitespace-nowrap">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
