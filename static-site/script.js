/* ==========================================================================
   Radis Holding — Vanilla JavaScript Interactivity
   Handles: Navbar scroll, Mobile menu, Reveal observer, Counters,
            Subsidiary modal, Clipboard copy, Validated contact form.
   ========================================================================== */

(function () {
  'use strict';

  const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  function toPersianDigits(input) {
    return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
  }

  function normalizeDigits(val) {
    return val
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[\s-]/g, '');
  }

  /* 1. Sticky Navbar background transition */
  const header = document.getElementById('site-header');
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 36) {
      header.classList.add('bg-[#0B1622]/96', 'border-[#C59D47]/25', 'shadow-lg', 'shadow-black/20');
      header.classList.remove('bg-[#0B1622]/55', 'border-white/10');
    } else {
      header.classList.remove('bg-[#0B1622]/96', 'border-[#C59D47]/25', 'shadow-lg', 'shadow-black/20');
      header.classList.add('bg-[#0B1622]/55', 'border-white/10');
    }
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* 1b. Subtle GPU-accelerated scroll parallax offset */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    let parallaxRaf = 0;
    const updateParallax = () => {
      parallaxRaf = 0;
      const offset = Math.min(window.scrollY || 0, 1200);
      document.documentElement.style.setProperty('--parallax-offset', `${offset}px`);
    };
    updateParallax();
    window.addEventListener(
      'scroll',
      () => {
        if (!parallaxRaf) {
          parallaxRaf = window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
  }

  /* 2. Mobile Navigation Drawer */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  function setMenuOpen(open) {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuIconOpen?.classList.toggle('hidden', open);
    menuIconClose?.classList.toggle('hidden', !open);
  }

  menuBtn?.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    setMenuOpen(isHidden);
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  /* 3. Smooth jump to contact with optional pre-selected subject */
  const subjectSelect = document.getElementById('contact-subject');
  window.radisGoToContact = function (subject) {
    setMenuOpen(false);
    if (subject && subjectSelect) {
      subjectSelect.value = subject;
    }
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* 4. IntersectionObserver Scroll Reveal Animations */
  const revealItems = document.querySelectorAll('.reveal-item');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* 5. Scroll-Triggered Animated Persian Counters */
  const statsSection = document.getElementById('stats');
  const counterElements = document.querySelectorAll('[data-counter]');
  let countersStarted = false;

  function runCounters() {
    if (countersStarted) return;
    countersStarted = true;

    counterElements.forEach((el) => {
      const target = Number(el.getAttribute('data-counter') || '0');
      const prefix = el.getAttribute('data-prefix') || '';

      if (prefersReduced) {
        el.textContent = prefix + toPersianDigits(target);
        return;
      }

      const duration = 1500;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + toPersianDigits(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    });
  }

  if (statsSection && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runCounters();
          statsObserver.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    statsObserver.observe(statsSection);
  } else {
    runCounters();
  }

  /* 6. Subsidiary Detail Modal */
  const subsidiaryData = {
    commodities: {
      code: '۰۱',
      title: 'بازرگانی کالا',
      corridors: 'آسیای شرقی، خلیج فارس، اوراسیا',
      image: './assets/subsidiary_commodities.jpg',
      description:
        'این بخش با تکیه بر شبکه تامین‌کنندگان دست‌اول در بازارهای بین‌المللی، فرآیند خرید، کنترل کیفیت و انتقال امن کالاهای راهبردی و تجهیزات مورد نیاز صنایع داخلی و شرکای منطقه‌ای را مدیریت می‌کند.',
      areas: ['مواد اولیه صنعتی و پتروشیمی', 'تجهیزات و ماشین‌آلات تخصصی', 'تجارت کالاهای اساسی'],
      subject: 'واردات تخصصی',
    },
    digital: {
      code: '۰۲',
      title: 'فناوری و تجارت دیجیتال',
      corridors: 'خاورمیانه، اروپا، قفقاز',
      image: './assets/subsidiary_digital.jpg',
      description:
        'اتصال ظرفیت‌های تجاری سنتی به فناوری‌های نوین فروش B2B، تحلیل داده‌های بازارهای صادراتی و طراحی کانال‌های دیجیتال بین‌المللی برای تسریع دسترسی برندهای ایرانی به خریداران جهانی.',
      areas: ['پلتفرم‌های تجارت B2B', 'هوش تجاری و تحلیل بازار', 'اتوماسیون فرآیندهای فروش'],
      subject: 'توسعه کسب‌وکار و سرمایه‌گذاری',
    },
    logistics: {
      code: '۰۳',
      title: 'لجستیک و حمل‌ونقل',
      corridors: 'بنادر جنوبی، ترکیه، چین، امارات',
      image: './assets/subsidiary_logistics.jpg',
      description:
        'مدیریت کامل جریان فیزیکی کالا از درب کارخانه مبدا تا انبار مقصد؛ شامل برنامه‌ریزی حمل ترکیبی، انبارداری استاندارد در بنادر استراتژیک، تشریفات گمرکی و بیمه بین‌المللی محموله‌ها.',
      areas: ['حمل ترکیبی و کانتینری', 'ترخیص تخصصی در گمرکات کشور', 'انبارداری و مدیریت توزیع'],
      subject: 'لجستیک و امور گمرکی',
    },
    investment: {
      code: '۰۴',
      title: 'سرمایه‌گذاری',
      corridors: 'ایران و بازارهای منطقه‌ای',
      image: './assets/subsidiary_investment.jpg',
      description:
        'شناسایی فرصت‌های کم‌ریسک و پربازده در حوزه‌های بازرگانی، تولید صادرات‌محور و زیرساخت‌های زنجیره تامین، و همراهی فعال مدیریتی و مالی با کارآفرینان و هلدینگ‌های هم‌سو.',
      areas: ['مشارکت در طرح‌های صادرات‌محور', 'سرمایه‌گذاری مشترک (Joint Venture)', 'مدیریت پرتفوی دارایی‌های تجاری'],
      subject: 'توسعه کسب‌وکار و سرمایه‌گذاری',
    },
  };

  const modal = document.getElementById('subsidiary-modal');
  const modalImg = document.getElementById('modal-img');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalAreas = document.getElementById('modal-areas');
  const modalCta = document.getElementById('modal-cta');
  let activeModalSubject = 'واردات تخصصی';

  window.openSubsidiaryModal = function (id) {
    const item = subsidiaryData[id];
    if (!item || !modal) return;
    activeModalSubject = item.subject;
    modalImg.src = item.image;
    modalImg.alt = item.title;
    modalMeta.textContent = `واحد ${item.code} · ${item.corridors}`;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.description;
    modalAreas.innerHTML = '';
    item.areas.forEach((area) => {
      const div = document.createElement('div');
      div.className = 'text-[13px] text-[#F1F5F9]/85 py-2.5 px-3.5 bg-[#070F18]/75 border border-white/10';
      div.textContent = area;
      modalAreas.appendChild(div);
    });
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  window.closeSubsidiaryModal = function () {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  modalCta?.addEventListener('click', () => {
    window.closeSubsidiaryModal();
    window.radisGoToContact(activeModalSubject);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeSubsidiaryModal();
      setMenuOpen(false);
    }
  });

  /* 7. Click-to-Copy Contact Info */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.innerHTML;
        btn.textContent = 'کپی شد';
        btn.classList.add('text-[#E0B85A]');
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.classList.remove('text-[#E0B85A]');
        }, 2200);
      } catch (_) {}
    });
  });

  /* 8. Validated Contact Form -> Direct Email Delivery via FormSubmit */
  const FORM_RECIPIENT_EMAIL = 'radistrading2020@gmail.com';
  const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORM_RECIPIENT_EMAIL}`;

  const form = document.getElementById('contact-form');
  const formContainer = document.getElementById('form-container');
  const successContainer = document.getElementById('form-success');
  const successDetail = document.getElementById('success-detail');
  const successRef = document.getElementById('success-ref');
  const submitBtn = document.getElementById('form-submit-btn');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('contact-name');
    const phoneInput = document.getElementById('contact-phone');
    const messageInput = document.getElementById('contact-message');
    const honeyInput = document.getElementById('contact-honey');

    const errName = document.getElementById('err-name');
    const errPhone = document.getElementById('err-phone');
    const errMessage = document.getElementById('err-message');
    const errSubmit = document.getElementById('err-submit');

    errName.textContent = '';
    errPhone.textContent = '';
    errMessage.textContent = '';
    if (errSubmit) {
      errSubmit.textContent = '';
      errSubmit.classList.add('hidden');
    }

    let valid = true;
    const fullName = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const message = messageInput.value.trim();
    const subject = subjectSelect.value;
    const honey = honeyInput ? honeyInput.value.trim() : '';

    if (fullName.length < 3) {
      errName.textContent = 'لطفاً نام و نام خانوادگی خود را کامل وارد کنید.';
      valid = false;
    }
    const cleanPhone = normalizeDigits(phone);
    if (!/^(09\d{9}|\+989\d{9}|0\d{10})$/.test(cleanPhone)) {
      errPhone.textContent = 'لطفاً یک شماره تماس معتبر وارد کنید (مثال: 09123456789).';
      valid = false;
    }
    if (message.length < 10) {
      errMessage.textContent = 'لطفاً حداقل ۱۰ کاراکتر درباره درخواست خود بنویسید.';
      valid = false;
    }

    if (!valid || honey !== '') return;

    const code = `RDS-${Math.floor(10000 + Math.random() * 89999)}`;
    submitBtn.disabled = true;
    submitBtn.textContent = 'در حال ارسال درخواست...';

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          'نام و نام خانوادگی': fullName,
          'شماره تماس': phone,
          'موضوع درخواست': subject,
          'شرح پیام': message,
          'کد پیگیری': code,
          _subject: `درخواست مشاوره جدید از وب‌سایت رادیس — ${subject}`,
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      });

      const data = await response.json().catch(() => null);
      const isOk =
        response.ok && data && data.success !== false && data.success !== 'false';

      if (!isOk) {
        throw new Error('send_failed');
      }

      successDetail.textContent = `${fullName} گرامی، پیام شما در موضوع «${subject}» دریافت گردید. کارشناسان ما در کوتاه‌ترین زمان با شماره ${phone} تماس خواهند گرفت.`;
      successRef.textContent = `کد پیگیری: ${code}`;
      formContainer.classList.add('hidden');
      successContainer.classList.remove('hidden');
    } catch (_) {
      if (errSubmit) {
        errSubmit.textContent = `ارسال پیام در حال حاضر با خطا مواجه شد. لطفاً مجدداً تلاش کنید یا مستقیماً به ایمیل ${FORM_RECIPIENT_EMAIL} پیام دهید.`;
        errSubmit.classList.remove('hidden');
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'ارسال درخواست مشاوره';
    }
  });

  window.resetContactForm = function () {
    form?.reset();
    const errSubmit = document.getElementById('err-submit');
    if (errSubmit) {
      errSubmit.textContent = '';
      errSubmit.classList.add('hidden');
    }
    formContainer?.classList.remove('hidden');
    successContainer?.classList.add('hidden');
  };
})();
