import { FormEvent, useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import {
  INQUIRY_SUBJECTS,
  NAV_LINKS,
  OFFICIAL_CONTACT,
  toPersianDigits,
} from '../data/radisData';
import { RadisLogo } from './RadisLogo';
import { SocialIconsRow } from './SocialIcons';

interface ContactFooterSectionProps {
  selectedSubject: string;
  onSubjectChange: (subject: string) => void;
}

interface FormState {
  fullName: string;
  phone: string;
  subject: string;
  message: string;
}

const FORM_RECIPIENT_EMAIL = 'radistrading2020@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORM_RECIPIENT_EMAIL}`;

interface FormErrors {
  fullName?: string;
  phone?: string;
  message?: string;
}

export function ContactFooterSection({
  selectedSubject,
  onSubjectChange,
}: ContactFooterSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    subject: selectedSubject || INQUIRY_SUBJECTS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (selectedSubject) {
      setForm((prev) => ({ ...prev, subject: selectedSubject }));
    }
  }, [selectedSubject]);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard API may be restricted in some preview contexts
    }
  };

  const normalizeDigits = (val: string) =>
    val.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[\s-]/g, '');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 3) {
      next.fullName = 'لطفاً نام و نام خانوادگی خود را کامل وارد کنید.';
    }
    const cleanPhone = normalizeDigits(form.phone);
    if (!/^(09\d{9}|\+989\d{9}|0\d{10})$/.test(cleanPhone)) {
      next.phone = 'لطفاً یک شماره تماس معتبر وارد کنید (مثال: 09123456789).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'لطفاً حداقل ۱۰ کاراکتر درباره درخواست خود بنویسید.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;

    // Silent anti-spam guard
    if (honeypot.trim() !== '') {
      return;
    }

    const code = `RDS-${Math.floor(10000 + Math.random() * 89999)}`;
    setSubmitting(true);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          'نام و نام خانوادگی': form.fullName.trim(),
          'شماره تماس': form.phone.trim(),
          'موضوع درخواست': form.subject,
          'شرح پیام': form.message.trim(),
          'کد پیگیری': code,
          _subject: `درخواست مشاوره جدید از وب‌سایت رادیس — ${form.subject}`,
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
        }),
      });

      const data = await response.json().catch(() => null);
      const isOk =
        response.ok && data && data.success !== false && data.success !== 'false';

      if (!isOk) {
        throw new Error('send_failed');
      }

      setReferenceCode(code);
    } catch {
      setSubmitError(
        `ارسال پیام در حال حاضر با خطا مواجه شد. لطفاً مجدداً تلاش کنید یا مستقیماً به ایمیل ${FORM_RECIPIENT_EMAIL} پیام دهید.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setReferenceCode(null);
    setSubmitError(null);
    setHoneypot('');
    setForm({
      fullName: '',
      phone: '',
      subject: INQUIRY_SUBJECTS[0],
      message: '',
    });
    setErrors({});
  };

  return (
    <div id="contact" className="relative bg-luxury-dark text-[#F1F5F9] overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px gold-divider-center opacity-65" aria-hidden="true" />
      <div className="absolute inset-0 trade-grid-dark opacity-45 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -bottom-24 right-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(197,157,71,0.08)_0%,rgba(197,157,71,0)_70%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Contact Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-start">
          {/* Right Column: Official Corporate Contact Information */}
          <div className="lg:col-span-6 xl:col-span-5 reveal-item">
            <p className="section-kicker text-[13px] font-medium text-[#E0B85A] mb-3 tracking-wide">
              تماس با ما
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#F8F6F1] leading-[1.35] mb-5">
              آماده آغاز همکاری با{' '}
              <span className="text-gold-gradient">کسب‌وکار شما</span> هستیم
            </h2>
            <div className="w-24 h-[2px] gold-divider-start mb-7" aria-hidden="true" />
            <p className="text-[15px] text-[#F1F5F9]/82 leading-[1.88] mb-10">
              برای دریافت مشاوره تخصصی واردات، صادرات، امور گمرکی یا بررسی فرصت‌های سرمایه‌گذاری،
              از طریق راه‌های ارتباطی زیر یا تکمیل فرم با کارشناسان هلدینگ رادیس در تماس باشید.
            </p>

            <div className="space-y-6 border-t border-[#C59D47]/20 pt-8">
              {/* Phones */}
              <div className="flex items-start gap-4">
                <div className="luxury-icon-tile w-11 h-11 flex items-center justify-center rounded-[3px] shrink-0">
                  <Phone className="w-5 h-5 text-[#E0B85A] stroke-[1.6]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] text-[#D4AF37] mb-2">شماره‌های تماس مستقیم</p>
                  <div className="flex flex-col gap-2">
                    {OFFICIAL_CONTACT.phones.map((phone) => (
                      <div key={phone} className="flex items-center gap-3">
                        <a
                          href={`tel:${phone}`}
                          dir="ltr"
                          className="text-[16px] font-semibold text-[#F8F6F1] hover:text-[#E0B85A] transition-colors tracking-wider font-persian-num"
                        >
                          {phone}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(phone, phone)}
                          aria-label={`کپی شماره ${phone}`}
                          className="inline-flex items-center gap-1 text-[11.5px] text-[#F1F5F9]/60 hover:text-[#E0B85A] transition-colors cursor-pointer"
                        >
                          {copiedKey === phone ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#E0B85A]" />
                              <span className="text-[#E0B85A]">کپی شد</span>
                            </>
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 pt-5 border-t border-white/8">
                <div className="luxury-icon-tile w-11 h-11 flex items-center justify-center rounded-[3px] shrink-0">
                  <Mail className="w-5 h-5 text-[#E0B85A] stroke-[1.6]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] text-[#D4AF37] mb-1.5">پست الکترونیک</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${OFFICIAL_CONTACT.email}`}
                      dir="ltr"
                      className="text-[15.5px] font-medium text-[#F8F6F1] hover:text-[#E0B85A] transition-colors break-all"
                    >
                      {OFFICIAL_CONTACT.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(OFFICIAL_CONTACT.email, 'email')}
                      aria-label="کپی ایمیل"
                      className="inline-flex items-center gap-1 text-[11.5px] text-[#F1F5F9]/60 hover:text-[#E0B85A] transition-colors cursor-pointer"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#E0B85A]" />
                          <span className="text-[#E0B85A]">کپی شد</span>
                        </>
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 pt-5 border-t border-white/8">
                <div className="luxury-icon-tile w-11 h-11 flex items-center justify-center rounded-[3px] shrink-0">
                  <MapPin className="w-5 h-5 text-[#E0B85A] stroke-[1.6]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] text-[#D4AF37] mb-1.5">نشانی دفتر مرکزی</p>
                  <p className="text-[13.5px] sm:text-[14px] lg:text-[12.5px] xl:text-[13px] lg:whitespace-nowrap text-[#F1F5F9]/90 leading-[1.85]">
                    {OFFICIAL_CONTACT.address.replace('پلاک ۸', 'پلاک\u00A0۸')}
                  </p>
                  <p className="text-[12.5px] text-[#F1F5F9]/58 mt-2">
                    ساعات پاسخگویی: {OFFICIAL_CONTACT.hours}
                  </p>
                </div>
              </div>

              {/* Official Social & Messenger Links */}
              <SocialIconsRow />
            </div>
          </div>

          {/* Left Column: Consultation Form */}
          <div className="lg:col-span-6 xl:col-span-7 reveal-item">
            <div className="luxury-panel-dark p-6 sm:p-9 lg:p-10 rounded-[3px]">
              {referenceCode ? (
                <div className="py-10 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-[#C59D47]/15 border border-[#C59D47]/60 text-[#E0B85A]">
                    <CheckCircle2 className="w-8 h-8 stroke-[1.6]" />
                  </div>
                  <h3 className="text-[22px] font-bold text-[#F8F6F1] mb-3">
                    درخواست شما با موفقیت ثبت شد
                  </h3>
                  <p className="text-[15px] text-[#F1F5F9]/80 max-w-md mx-auto leading-[1.85] mb-6">
                    {form.fullName} گرامی، پیام شما در موضوع «{form.subject}» دریافت گردید.
                    کارشناسان ما در کوتاه‌ترین زمان با شماره{' '}
                    <span dir="ltr" className="text-[#E0B85A] font-medium">
                      {form.phone}
                    </span>{' '}
                    تماس خواهند گرفت.
                  </p>
                  <p className="text-[13px] text-[#D4AF37] mb-8 font-persian-num">
                    کد پیگیری: <span dir="ltr">{referenceCode}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-3 text-[13.5px] font-medium text-[#F8F6F1] border border-[#C59D47]/55 hover:border-[#E0B85A] hover:bg-[#C59D47]/12 transition-colors rounded-[3px] cursor-pointer"
                  >
                    ثبت درخواست جدید
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field for spam bots */}
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div className="mb-2">
                    <h3 className="text-[20px] font-bold text-[#F8F6F1] mb-1.5">
                      فرم درخواست مشاوره و استعلام
                    </h3>
                    <p className="text-[13.5px] text-[#F1F5F9]/68">
                      لطفاً مشخصات خود را وارد کنید تا کارشناس مربوطه با شما تماس بگیرد.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-medium text-[#F1F5F9]/90 mb-2"
                      >
                        نام و نام خانوادگی
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="مثال: علی رضایی"
                        className="w-full px-4 py-3 text-[14px] text-[#F8F6F1] placeholder:text-[#F1F5F9]/35 bg-[#0B1622] border border-white/15 focus:border-[#E0B85A] focus:outline-none transition-colors rounded-[3px]"
                        aria-invalid={Boolean(errors.fullName)}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] text-[#F5B041]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[13px] font-medium text-[#F1F5F9]/90 mb-2"
                      >
                        شماره تماس
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="09123456789"
                        className="w-full px-4 py-3 text-[14px] text-right text-[#F8F6F1] placeholder:text-[#F1F5F9]/35 bg-[#0B1622] border border-white/15 focus:border-[#E0B85A] focus:outline-none transition-colors rounded-[3px] font-persian-num"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12px] text-[#F5B041]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[13px] font-medium text-[#F1F5F9]/90 mb-2"
                    >
                      موضوع درخواست
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, subject: e.target.value }));
                        onSubjectChange(e.target.value);
                      }}
                      className="w-full px-4 py-3 text-[14px] text-[#F8F6F1] bg-[#0B1622] border border-white/15 focus:border-[#E0B85A] focus:outline-none transition-colors rounded-[3px] cursor-pointer"
                    >
                      {INQUIRY_SUBJECTS.map((subject) => (
                        <option key={subject} value={subject} className="bg-[#0B1622] text-[#F8F6F1]">
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-medium text-[#F1F5F9]/90 mb-2"
                    >
                      شرح پیام یا نیاز تجاری
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="نوع کالا، کشور مبدا یا مقصد و توضیحات مورد نظر خود را بنویسید..."
                      className="w-full px-4 py-3 text-[14px] text-[#F8F6F1] placeholder:text-[#F1F5F9]/35 bg-[#0B1622] border border-white/15 focus:border-[#E0B85A] focus:outline-none transition-colors rounded-[3px] resize-y"
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-[12px] text-[#F5B041]">{errors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="px-4 py-3 text-[13px] leading-[1.8] text-[#FCD385] bg-[#C59D47]/12 border border-[#C59D47]/40 rounded-[3px]"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-[14.5px] font-semibold text-[#0B1622] bg-gold-gradient hover:brightness-110 disabled:opacity-65 transition-all rounded-[3px] cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4 -scale-x-100" />
                      <span>{submitting ? 'در حال ارسال درخواست...' : 'ارسال درخواست مشاوره'}</span>
                    </button>

                    <span className="text-[12px] text-[#F1F5F9]/55">
                      پاسخگویی ظرف {toPersianDigits(24)} ساعت کاری
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Luxury Footer */}
      <footer className="relative z-10 bg-luxury-obsidian border-t border-[#C59D47]/25">
        <div className="absolute top-0 inset-x-0 h-px gold-divider-center opacity-55" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/8">
            <div className="flex items-center gap-3.5">
              <RadisLogo className="w-12 h-12 shrink-0" />
              <div>
                <p className="text-[15px] font-bold text-[#F8F6F1]">
                  {OFFICIAL_CONTACT.companyFullName}
                </p>
                <p className="text-[12.5px] text-[#D4AF37]/85 mt-0.5">
                  {OFFICIAL_CONTACT.slogan}
                </p>
              </div>
            </div>

            <nav aria-label="لینک‌های پاورقی" className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13px] text-[#F1F5F9]/75 hover:text-[#E0B85A] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#F1F5F9]/60">
            <p>© ۱۴۰۵ تمامی حقوق برای شرکت بازرگانی و توسعه کسب‌وکار رادیس محفوظ است.</p>
            <p className="text-[#D4AF37]/75">واردات · صادرات · توسعه کسب‌وکار و سرمایه‌گذاری</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
