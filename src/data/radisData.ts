export interface NavLink {
  label: string;
  href: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'globe' | 'trending';
}

export interface StatItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  icon:
    | 'ship'
    | 'compass'
    | 'chart'
    | 'container'
    | 'target'
    | 'award'
    | 'graduation'
    | 'factory'
    | 'layers';
  inquirySubject: string;
}

export interface SubsidiaryItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  focusAreas: string[];
  corridors: string;
  inquirySubject: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const BRAND_IMAGES = {
  heroGlobe: '/src/assets/images/hero_gold_globe_1798117040461.jpg',
  heroPort: '/src/assets/images/hero_global_port_1798097607692.jpg',
  aboutBoardroom: '/src/assets/images/about_boardroom_1798097609229.jpg',
  subsidiaryCommodities: '/src/assets/images/subsidiary_commodities_1798097608323.jpg',
  subsidiaryDigital: '/src/assets/images/subsidiary_digital_1798097608127.jpg',
  subsidiaryLogistics: '/src/assets/images/subsidiary_logistics_1798097608884.jpg',
  subsidiaryInvestment: '/src/assets/images/subsidiary_investment_1798097611336.jpg',
};

export const OFFICIAL_CONTACT = {
  companyFullName: 'شرکت بازرگانی و توسعه کسب‌وکار رادیس',
  brandShortName: 'هلدینگ رادیس',
  slogan: 'شریک مطمئن کسب‌وکارهای بین‌المللی',
  phones: ['09923818394', '09101104812'],
  email: 'radistrading2020@gmail.com',
  address: 'ایران، قم، بلوار امام رضا، مجتمع تجاری فردوس، طبقه منهای یک، پلاک ۸',
  hours: 'شنبه تا چهارشنبه · ۹:۰۰ تا ۱۸:۰۰',
};

export interface SocialLink {
  id: 'whatsapp' | 'bale' | 'instagram' | 'linkedin';
  label: string;
  href: string;
}

/* لینک‌های شبکه‌های اجتماعی و پیام‌رسان‌ها — آدرس دقیق صفحات خود را در اینجا جایگزین کنید */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'whatsapp',
    label: 'واتساپ',
    href: 'https://wa.me/989101104812',
  },
  {
    id: 'bale',
    label: 'بله',
    href: 'https://ble.ir/sadeqkarimi',
  },
  {
    id: 'instagram',
    label: 'اینستاگرام',
    href: 'https://instagram.com/', // آیدی اینستاگرام خود را بعد از / قرار دهید
  },
  {
    id: 'linkedin',
    label: 'لینکدین',
    href: 'https://linkedin.com/', // آدرس صفحه لینکدین شرکت را قرار دهید
  },
];

export const NAV_LINKS: NavLink[] = [
  { label: 'خانه', href: '#home' },
  { label: 'درباره ما', href: '#about' },
  { label: 'حوزه‌های فعالیت', href: '#services' },
  { label: 'زیرمجموعه‌ها', href: '#subsidiaries' },
  { label: 'آمار و دستاوردها', href: '#stats' },
  { label: 'فرآیند همکاری', href: '#process' },
  { label: 'تماس با ما', href: '#contact' },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'transparency',
    title: 'شفافیت و اعتماد',
    description: 'پایبندی به استانداردهای حقوقی و شفافیت کامل مالی در تمامی مراحل قرارداد، تامین و تسویه.',
    icon: 'shield',
  },
  {
    id: 'global-network',
    title: 'شبکه جهانی',
    description: 'ارتباط مستقیم با تولیدکنندگان، خطوط کشتیرانی و کارگزاران معتبر در بازارهای کلیدی منطقه و جهان.',
    icon: 'globe',
  },
  {
    id: 'sustainable-growth',
    title: 'توسعه پایدار',
    description: 'خلق ارزش بلندمدت برای شرکای تجاری از طریق مدیریت ریسک، بهینه‌سازی زنجیره تامین و سرمایه‌گذاری هوشمند.',
    icon: 'trending',
  },
];

export const STATS_ITEMS: StatItem[] = [
  {
    id: 'experience',
    value: 10,
    prefix: '+',
    label: 'سال تجربه',
    detail: 'سابقه مستمر در تجارت فرامرزی و مشاوره کسب‌وکار',
  },
  {
    id: 'countries',
    value: 45,
    prefix: '+',
    label: 'کشور طرف تجاری',
    detail: 'شبکه تامین و فروش فعال در آسیا، اروپا و خاورمیانه',
  },
  {
    id: 'projects',
    value: 200,
    prefix: '+',
    label: 'پروژه موفق',
    detail: 'اجرای قراردادهای واردات، صادرات و توسعه بازار',
  },
  {
    id: 'satisfaction',
    value: 98,
    prefix: '٪',
    label: 'رضایت شرکای تجاری',
    detail: 'تداوم همکاری با صنایع و هلدینگ‌های معتبر',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'import',
    number: '۰۱',
    title: 'واردات تخصصی',
    summary: 'تامین کالا، مواد اولیه و تجهیزات از بازارهای جهانی با بهترین شرایط تجاری و تضمین اصالت.',
    highlights: ['منبع‌یابی مستقیم از کارخانه', 'بازرسی فنی پیش از حمل', 'مدیریت ارز و قراردادهای بین‌المللی'],
    icon: 'ship',
    inquirySubject: 'واردات تخصصی',
  },
  {
    id: 'export',
    number: '۰۲',
    title: 'صادرات و بازاریابی بین‌المللی',
    summary: 'توسعه بازار محصولات ایرانی و معرفی هدفمند آن‌ها به شبکه‌های توزیع و خریداران عمده خارجی.',
    highlights: ['مطالعه بازارهای هدف', 'برندسازی و بسته‌بندی صادراتی', 'عقد قرارداد با توزیع‌کنندگان منطقه‌ای'],
    icon: 'compass',
    inquirySubject: 'صادرات و بازاریابی بین‌المللی',
  },
  {
    id: 'development',
    number: '۰۳',
    title: 'توسعه کسب‌وکار و سرمایه‌گذاری',
    summary: 'مشاوره استراتژیک، مشارکت در پروژه‌های سودآور و جذب سرمایه برای مقیاس‌پذیری پایدار.',
    highlights: ['امکان‌سنجی و تدوین طرح تجاری', 'ساختارسازی مشارکت‌های مشترک', 'هدایت سرمایه در زنجیره ارزش'],
    icon: 'chart',
    inquirySubject: 'توسعه کسب‌وکار و سرمایه‌گذاری',
  },
  {
    id: 'logistics',
    number: '۰۴',
    title: 'لجستیک و امور گمرکی',
    summary: 'حمل‌ونقل بین‌المللی چندوجهی، ترخیص تخصصی کالا و مدیریت یکپارچه زنجیره تامین تا مقصد.',
    highlights: ['حمل دریایی، هوایی و زمینی', 'ثبت سفارش و ترخیص گمرکی', 'بیمه و رهگیری لحظه‌ای محموله‌ها'],
    icon: 'container',
    inquirySubject: 'لجستیک و امور گمرکی',
  },
  {
    id: 'coaching',
    number: '۰۵',
    title: 'کوچ و مشاوره کسب‌وکار',
    summary: 'همراهی تخصصی با مدیران و بنیان‌گذاران برای عارضه‌یابی، تصمیم‌گیری استراتژیک و رشد هدفمند سازمان.',
    highlights: ['عارضه‌یابی و تحلیل وضعیت سازمان', 'کوچینگ مدیران ارشد و تیم‌های کلیدی', 'تدوین نقشه راه رشد و بهره‌وری'],
    icon: 'target',
    inquirySubject: 'کوچ و مشاوره کسب‌وکار',
  },
  {
    id: 'branding',
    number: '۰۶',
    title: 'برندینگ و مارکتینگ',
    summary: 'طراحی هویت برند، استراتژی بازاریابی و اجرای کمپین‌های هدفمند برای افزایش سهم بازار و دیده شدن حرفه‌ای.',
    highlights: ['طراحی هویت بصری و جایگاه‌یابی برند', 'تدوین استراتژی بازاریابی یکپارچه', 'اجرای کمپین‌های فروش و توسعه سهم بازار'],
    icon: 'award',
    inquirySubject: 'برندینگ و مارکتینگ',
  },
  {
    id: 'training',
    number: '۰۷',
    title: 'آموزش تخصصی',
    summary:
      'برگزاری دوره‌ها و کارگاه‌های کاربردی در حوزه‌های بازاریابی و فروش، مارکتینگ، مدیریت منابع انسانی، مدیریت کسب‌وکار و صادرات و واردات.',
    highlights: ['بازاریابی، فروش و مارکتینگ کاربردی', 'مدیریت منابع انسانی و کسب‌وکار', 'اصول عملیاتی صادرات و واردات'],
    icon: 'graduation',
    inquirySubject: 'آموزش تخصصی',
  },
  {
    id: 'turnkey-industrial',
    number: '۰۸',
    title: 'طراحی و راه‌اندازی کسب‌وکارهای صنعتی و صنفی از صفر تا صد',
    summary:
      'برنامه‌ریزی، امکان‌سنجی، تجهیز و اجرای کامل پروژه‌های راه‌اندازی کسب‌وکارهای صنعتی و صنفی تا مرحله بهره‌برداری.',
    highlights: ['مطالعات امکان‌سنجی و طرح توجیهی', 'طراحی فرآیند و تامین تجهیزات تخصصی', 'اجرا و راه‌اندازی تا بهره‌برداری نهایی'],
    icon: 'factory',
    inquirySubject: 'طراحی و راه‌اندازی کسب‌وکارهای صنعتی و صنفی از صفر تا صد',
  },
  {
    id: 'raw-materials',
    number: '۰۹',
    title: 'تأمین مواد اولیه بخش‌های صنعتی، فولاد و ساختمان',
    summary:
      'تأمین پایدار، باکیفیت و رقابتی مواد اولیه و نهاده‌های مورد نیاز صنایع، پروژه‌های فولادی و صنعت ساختمان.',
    highlights: ['نهاده‌ها و مواد اولیه صنایع تولیدی', 'مقاطع و ملزومات پروژه‌های فولادی', 'تأمین عمده مصالح صنعت ساختمان'],
    icon: 'layers',
    inquirySubject: 'تأمین مواد اولیه بخش‌های صنعتی، فولاد و ساختمان',
  },
];

export const SUBSIDIARIES: SubsidiaryItem[] = [
  {
    id: 'commodities',
    code: '۰۱',
    title: 'بازرگانی کالا',
    subtitle: 'تامین و تجارت مواد اولیه، کالاهای اساسی و تجهیزات صنعتی',
    description:
      'این بخش با تکیه بر شبکه تامین‌کنندگان دست‌اول در بازارهای بین‌المللی، فرآیند خرید، کنترل کیفیت و انتقال امن کالاهای راهبردی و تجهیزات مورد نیاز صنایع داخلی و شرکای منطقه‌ای را مدیریت می‌کند.',
    image: BRAND_IMAGES.subsidiaryCommodities,
    imageAlt: 'کشتی کانتینربر در حال حرکت در آب‌های بین‌المللی هنگام غروب طلایی',
    focusAreas: ['مواد اولیه صنعتی و پتروشیمی', 'تجهیزات و ماشین‌آلات تخصصی', 'تجارت کالاهای اساسی'],
    corridors: 'آسیای شرقی، خلیج فارس، اوراسیا',
    inquirySubject: 'واردات تخصصی',
  },
  {
    id: 'digital-trade',
    code: '۰۲',
    title: 'فناوری و تجارت دیجیتال',
    subtitle: 'توسعه زیرساخت‌های فروش فرامرزی و هوشمندسازی زنجیره تامین',
    description:
      'اتصال ظرفیت‌های تجاری سنتی به فناوری‌های نوین فروش B2B، تحلیل داده‌های بازارهای صادراتی و طراحی کانال‌های دیجیتال بین‌المللی برای تسریع دسترسی برندهای ایرانی به خریداران جهانی.',
    image: BRAND_IMAGES.subsidiaryDigital,
    imageAlt: 'آتریوم مدرن تجاری با نورپردازی طلایی و کف سنگ مرمر تیره',
    focusAreas: ['پلتفرم‌های تجارت B2B', 'هوش تجاری و تحلیل بازار', 'اتوماسیون فرآیندهای فروش'],
    corridors: 'خاورمیانه، اروپا، قفقاز',
    inquirySubject: 'توسعه کسب‌وکار و سرمایه‌گذاری',
  },
  {
    id: 'logistics-division',
    code: '۰۳',
    title: 'لجستیک و حمل‌ونقل',
    subtitle: 'کریدورهای ترکیبی دریایی، هوایی، ریلی و ترخیص گمرکی',
    description:
      'مدیریت کامل جریان فیزیکی کالا از درب کارخانه مبدا تا انبار مقصد؛ شامل برنامه‌ریزی حمل ترکیبی، انبارداری استاندارد در بنادر استراتژیک، تشریفات گمرکی و بیمه بین‌المللی محموله‌ها.',
    image: BRAND_IMAGES.subsidiaryLogistics,
    imageAlt: 'نمای هوایی از پایانه مدرن لجستیک چندوجهی در نور طلایی غروب',
    focusAreas: ['حمل ترکیبی و کانتینری', 'ترخیص تخصصی در گمرکات کشور', 'انبارداری و مدیریت توزیع'],
    corridors: 'بنادر جنوبی، ترکیه، چین، امارات',
    inquirySubject: 'لجستیک و امور گمرکی',
  },
  {
    id: 'investment',
    code: '۰۴',
    title: 'سرمایه‌گذاری',
    subtitle: 'مشارکت استراتژیک در طرح‌های توسعه‌ای و پروژه‌های صادرات‌محور',
    description:
      'شناسایی فرصت‌های کم‌ریسک و پربازده در حوزه‌های بازرگانی، تولید صادرات‌محور و زیرساخت‌های زنجیره تامین، و همراهی فعال مدیریتی و مالی با کارآفرینان و هلدینگ‌های هم‌سو.',
    image: BRAND_IMAGES.subsidiaryInvestment,
    imageAlt: 'آسمان‌خراش‌های شیشه‌ای منطقه مالی با بازتاب غروب طلایی',
    focusAreas: ['مشارکت در طرح‌های صادرات‌محور', 'سرمایه‌گذاری مشترک (Joint Venture)', 'مدیریت پرتفوی دارایی‌های تجاری'],
    corridors: 'ایران و بازارهای منطقه‌ای',
    inquirySubject: 'توسعه کسب‌وکار و سرمایه‌گذاری',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '۱',
    title: 'تحلیل نیاز و مشاوره',
    description: 'بررسی دقیق هدف تجاری، برآورد هزینه‌ها، ارزیابی ریسک و تدوین نقشه راه متناسب با کسب‌وکار شما.',
  },
  {
    number: '۲',
    title: 'منبع‌یابی و عقد قرارداد',
    description: 'انتخاب معتبرترین تامین‌کنندگان یا خریداران هدف، مذاکره شرایط مالی و تنظیم قراردادهای شفاف بین‌المللی.',
  },
  {
    number: '۳',
    title: 'حمل و ترخیص تخصصی',
    description: 'اجرای حمل‌ونقل بهینه چندوجهی، کنترل کیفی محموله، انجام تشریفات گمرکی و بیمه کامل تا مرز و گمرک مقصد.',
  },
  {
    number: '۴',
    title: 'تحویل نهایی و پشتیبانی',
    description: 'تحویل دقیق کالا یا تکمیل فرآیند توسعه بازار همراه با پشتیبانی پس از قرارداد و پایش مستمر همکاری.',
  },
];

export const INQUIRY_SUBJECTS = [
  'واردات تخصصی',
  'صادرات و بازاریابی بین‌المللی',
  'توسعه کسب‌وکار و سرمایه‌گذاری',
  'لجستیک و امور گمرکی',
  'کوچ و مشاوره کسب‌وکار',
  'برندینگ و مارکتینگ',
  'آموزش تخصصی',
  'طراحی و راه‌اندازی کسب‌وکارهای صنعتی و صنفی از صفر تا صد',
  'تأمین مواد اولیه بخش‌های صنعتی، فولاد و ساختمان',
  'مشارکت و همکاری با هلدینگ',
  'سایر درخواست‌ها',
];

export function toPersianDigits(input: string | number): string {
  const persianMap = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (digit) => persianMap[Number(digit)]);
}
