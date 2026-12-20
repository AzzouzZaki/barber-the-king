const SHOP_WHATSAPP = '213774370636';
const STORAGE_KEY = 'barber_the_king_bookings_v2';

const SERVICES = [
  {
    id: 'fade',
    price: 800,
    duration: 30,
    ar: {
      name: 'حلاقة وتدريج (Dégradé)',
      desc: 'قص وتدريج دقيق مع غسل وتصفيف الشعر',
    },
    fr: {
      name: 'Coupe & Dégradé',
      desc: 'Coupe précise, dégradé propre et coiffage',
    },
  },
  {
    id: 'beard',
    price: 400,
    duration: 20,
    ar: {
      name: 'تحديد اللحية والشارب',
      desc: 'تحديد نظيف بالشفرة مع فوطة ساخنة',
    },
    fr: {
      name: 'Taille & Traçage Barbe',
      desc: 'Contour net au rasoir et serviette chaude',
    },
  },
  {
    id: 'pack-king',
    price: 1200,
    duration: 45,
    ar: {
      name: 'باك الملك (شعر + لحية + عناية)',
      desc: 'حلاقة كاملة مع تحديد اللحية وقناع تنظيف الوجه',
    },
    fr: {
      name: 'Pack King (Coupe + Barbe + Soin)',
      desc: 'Coupe complète, barbe soignée et soin visage',
    },
  },
  {
    id: 'kids',
    price: 500,
    duration: 20,
    ar: {
      name: 'حلاقة أطفال',
      desc: 'قص مرتب وسريع للأطفال',
    },
    fr: {
      name: 'Coupe Enfant',
      desc: 'Coupe soignée et rapide pour enfant',
    },
  },
];

const TIME_SLOTS = [
  '10:00',
  '10:45',
  '11:30',
  '13:30',
  '14:15',
  '15:00',
  '15:45',
  '16:30',
  '17:15',
  '18:00',
  '19:00',
  '20:00',
];

const I18N = {
  ar: {
    pageTitle: 'Barber the king | حجز موعد حلاقة — المحمدية، الجزائر',
    demoBarText: 'نموذج تجريبي خاص بصالون Barber the king',
    demoBarBtn: 'شاهد كيف تصلك الحجوزات (خاص بالصالون)',
    brandCity: 'المحمدية، الجزائر',
    navBook: 'حجز موعد',
    navServices: 'الأسعار',
    navGallery: 'أعمالنا',
    navLocation: 'العنوان والأوقات',
    headerBookBtn: 'احجز الآن',
    ratingMeta: '12 تقييم على Google Maps',
    heroTitle: 'حلاقة نظيفة، موعدك مضبوط، وبلا انتظار في الصالون.',
    heroSubtitle:
      'اختر الخدمة والوقت المناسب لك في أقل من 30 ثانية. يصلك التأكيد على واتساب، وتدخل لكرسيك في وقتك بالضبط.',
    heroBookCta: 'احجز موعدك الآن',
    heroOpenStatus: 'مفتوح اليوم من 10:00 إلى 22:00',
    heroAddress: 'المحمدية، الجزائر العاصمة',
    nextSlotLabel: 'أقرب موعد متاح اليوم',
    heroQuickReserve: 'احجز الآن',
    bookingTitle: 'احجز موعدك',
    bookingSubtitle: 'اختر الخدمة، اليوم، والساعة المناسبة لك ثم أكّد موعدك مباشرة.',
    step1Title: 'اختر الخدمة',
    step2Title: 'اختر اليوم والساعة',
    step3Title: 'معلوماتك',
    legendFree: 'متاح',
    legendSelected: 'اختيارك',
    legendTaken: 'محجوز',
    labelName: 'الاسم',
    placeholderName: 'مثال: أمين بن علي',
    labelPhone: 'رقم الهاتف (واتساب)',
    submitBookingBtn: 'تأكيد الحجز الآن',
    ticketTitle: 'تم تسجيل موعدك بنجاح',
    ticketClient: 'الاسم',
    ticketService: 'الخدمة',
    ticketDate: 'التاريخ والساعة',
    ticketPrice: 'السعر',
    sendWhatsappBtn: 'تأكيد الموعد عبر واتساب',
    bookAnotherBtn: 'حجز موعد آخر',
    summaryCardTitle: 'ملخص موعدك',
    summaryLabelService: 'الخدمة',
    summaryLabelDuration: 'المدة',
    summaryLabelDay: 'اليوم',
    summaryLabelTime: 'الساعة',
    summaryLabelTotal: 'السعر',
    reassure1: 'الدفع في الصالون بعد الحلاقة',
    reassure2: 'تأكيد سريع ومباشر عبر واتساب',
    reassure3: 'المحمدية، الجزائر — بالقرب من الطريق الرئيسي',
    servicesTitle: 'الخدمات والأسعار',
    servicesSubtitle: 'أسعار واضحة لكل خدمة. اختر ما يناسبك واضغط للحجز مباشرة.',
    chooseServiceBtn: 'احجز',
    galleryTitle: 'من صالون Barber the king',
    gallerySubtitle: 'دقة في التدريج، نظافة في الأدوات، واهتمام بكل تفصيل.',
    galleryCap1: 'تدريج دقيق وتشطيب نظيف',
    galleryCap2: 'تحديد اللحية والعناية بالوجه',
    galleryCap3: 'أجواء مريحة وأدوات معقّمة',
    hoursHeading: 'أوقات العمل',
    hoursSatThu: 'السبت إلى الخميس',
    hoursFri: 'الجمعة',
    hoursNote: 'نستقبل الزبائن بالحجز المسبق لتفادي الانتظار.',
    locationHeading: 'موقع الصالون والتواصل',
    locationFull: 'Barber the king — المحمدية، الجزائر العاصمة (P5MG+68V)',
    mapsBtn: 'فتح الموقع في Google Maps',
    callBtn: 'اتصال',
    footerCity: ' — المحمدية، الجزائر',
    stickyBook: 'احجز موعدك',
    stickyCall: 'اتصال',
    ownerPrivateTag: 'خاص بصاحب الصالون فقط — لا يظهر للزبائن',
    ownerModalTitle: 'كيف تصلك الحجوزات على هاتفك',
    ownerRealNote:
      'هذا الموقع الذي رأيته هو بالضبط ما سيراه زبائنك. قبل تشغيله رسمياً، نضع صورك الحقيقية وأسعارك وأوقات عملك بالضبط.',
    ownerWaTitle: '1. الرسالة التي تصلك في واتساب',
    waMockSender: 'حجز جديد من الموقع',
    agendaTitle: '2. جدول مواعيدك الخاص لليوم',
    tryDemoFromModalBtn: 'جرّب حجز موعد تجريبي الآن',
    currency: 'دج',
    minutes: 'دقيقة',
    todayLabel: 'اليوم',
    tomorrowLabel: 'غداً',
    errNoSlot: 'من فضلك اختر ساعة متاحة أولاً.',
    errMissingFields: 'من فضلك أدخل الاسم ورقم الهاتف لتأكيد الموعد.',
    demoClientName: 'كريم بن صالح',
    demoClientPhone: '0554 21 88 90',
    sampleClientPlaceholder: 'أمين بن علي',
    waTemplate: ({ name, phone, service, day, time, price, code }) =>
      `السلام عليكم Barber the king\nحجز موعد جديد (${code})\nالزبون: ${name}\nالهاتف: ${phone}\nالخدمة: ${service}\nاليوم: ${day}\nالساعة: ${time}\nالسعر: ${price}`,
  },
  fr: {
    pageTitle: 'Barber the king | Réservation en ligne — Mohammadia, Alger',
    demoBarText: 'Maquette privée pour Barber the king',
    demoBarBtn: 'Voir ce que reçoit le salon (privé)',
    brandCity: 'Mohammadia, Alger',
    navBook: 'Réserver',
    navServices: 'Tarifs',
    navGallery: 'Galerie',
    navLocation: 'Adresse & Horaires',
    headerBookBtn: 'Réserver',
    ratingMeta: '12 avis sur Google Maps',
    heroTitle: 'Coupe nette, heure réservée, zéro attente au salon.',
    heroSubtitle:
      'Choisissez votre coupe et votre créneau en moins de 30 secondes. La confirmation arrive sur WhatsApp et votre place est réservée.',
    heroBookCta: 'Prendre rendez-vous',
    heroOpenStatus: 'Ouvert aujourd’hui de 10:00 à 22:00',
    heroAddress: 'Mohammadia, Alger',
    nextSlotLabel: 'Prochain créneau libre aujourd’hui',
    heroQuickReserve: 'Réserver',
    bookingTitle: 'Prendre rendez-vous',
    bookingSubtitle: 'Choisissez la prestation, le jour et l’heure qui vous conviennent.',
    step1Title: 'Choisissez la prestation',
    step2Title: 'Choisissez le jour et l’heure',
    step3Title: 'Vos coordonnées',
    legendFree: 'Disponible',
    legendSelected: 'Votre choix',
    legendTaken: 'Réservé',
    labelName: 'Nom',
    placeholderName: 'Ex : Amine Benali',
    labelPhone: 'Numéro WhatsApp',
    submitBookingBtn: 'Confirmer le rendez-vous',
    ticketTitle: 'Rendez-vous enregistré',
    ticketClient: 'Nom',
    ticketService: 'Prestation',
    ticketDate: 'Jour et heure',
    ticketPrice: 'Tarif',
    sendWhatsappBtn: 'Confirmer via WhatsApp',
    bookAnotherBtn: 'Faire une autre réservation',
    summaryCardTitle: 'Résumé de votre rendez-vous',
    summaryLabelService: 'Prestation',
    summaryLabelDuration: 'Durée',
    summaryLabelDay: 'Jour',
    summaryLabelTime: 'Heure',
    summaryLabelTotal: 'Tarif',
    reassure1: 'Paiement sur place au salon',
    reassure2: 'Confirmation rapide sur WhatsApp',
    reassure3: 'Mohammadia, Alger — accès facile',
    servicesTitle: 'Prestations et tarifs',
    servicesSubtitle: 'Des prix clairs. Cliquez sur une prestation pour réserver.',
    chooseServiceBtn: 'Choisir',
    galleryTitle: 'L’esprit Barber the king',
    gallerySubtitle: 'Dégradés précis, matériel propre et soin du détail.',
    galleryCap1: 'Dégradé propre et finitions nettes',
    galleryCap2: 'Traçage barbe et soin au rasoir',
    galleryCap3: 'Salon propre et matériel stérilisé',
    hoursHeading: 'Horaires d’ouverture',
    hoursSatThu: 'Samedi au Jeudi',
    hoursFri: 'Vendredi',
    hoursNote: 'Réservation conseillée pour passer sans attendre.',
    locationHeading: 'Adresse et contact',
    locationFull: 'Barber the king — Mohammadia, Alger (P5MG+68V)',
    mapsBtn: 'Ouvrir dans Google Maps',
    callBtn: 'Appeler',
    footerCity: ' — Mohammadia, Alger',
    stickyBook: 'Réserver',
    stickyCall: 'Appeler',
    ownerPrivateTag: 'Réservé au propriétaire — invisible pour les clients',
    ownerModalTitle: 'Ce que vous recevez sur votre téléphone',
    ownerRealNote:
      'Le site derrière cette fenêtre est exactement ce que verront vos clients. Avant la mise en ligne, nous remplaçons les photos, tarifs et horaires par les vôtres.',
    ownerWaTitle: '1. Message reçu sur votre WhatsApp',
    waMockSender: 'Nouveau RDV du site',
    agendaTitle: '2. Votre agenda privé du jour',
    tryDemoFromModalBtn: 'Tester une réservation exemple',
    currency: 'DA',
    minutes: 'min',
    todayLabel: 'Aujourd’hui',
    tomorrowLabel: 'Demain',
    errNoSlot: 'Veuillez sélectionner une heure disponible.',
    errMissingFields: 'Veuillez entrer votre nom et numéro de téléphone.',
    demoClientName: 'Karim Bensalah',
    demoClientPhone: '0554 21 88 90',
    sampleClientPlaceholder: 'Amine Benali',
    waTemplate: ({ name, phone, service, day, time, price, code }) =>
      `Bonjour Barber the king,\nNouveau rendez-vous (${code})\nClient : ${name}\nTéléphone : ${phone}\nPrestation : ${service}\nJour : ${day}\nHeure : ${time}\nTarif : ${price}`,
  },
};

function getUpcomingDays() {
  const days = [];
  const now = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    days.push({ iso, date: d, offset: i });
  }
  return days;
}

const DAYS = getUpcomingDays();

function getDefaultBookings() {
  const d0 = DAYS[0].iso;
  const d1 = DAYS[1].iso;
  return [
    { day: d0, time: '10:45', client: 'يوسف م.', serviceId: 'fade', code: '#BK-101' },
    { day: d0, time: '14:15', client: 'وليد ب.', serviceId: 'pack-king', code: '#BK-102' },
    { day: d0, time: '15:45', client: 'سفيان ر.', serviceId: 'beard', code: '#BK-103' },
    { day: d1, time: '11:30', client: 'رضا ك.', serviceId: 'fade', code: '#BK-104' },
    { day: d1, time: '17:15', client: 'مهدي ع.', serviceId: 'pack-king', code: '#BK-105' },
  ];
}

function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultBookings();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : getDefaultBookings();
  } catch {
    return getDefaultBookings();
  }
}

function saveBookings(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage restrictions
  }
}

const state = {
  lang: 'ar',
  serviceId: 'pack-king',
  dayIso: DAYS[0].iso,
  slot: null,
  bookings: loadBookings(),
  lastBooking: null,
};

function formatPrice(amount) {
  return `${amount.toLocaleString('fr-FR')} ${I18N[state.lang].currency}`;
}

function formatDayShort(dayObj) {
  const t = I18N[state.lang];
  if (dayObj.offset === 0) return t.todayLabel;
  if (dayObj.offset === 1) return t.tomorrowLabel;
  const locale = state.lang === 'ar' ? 'ar-DZ' : 'fr-FR';
  return dayObj.date.toLocaleDateString(locale, { weekday: 'short' });
}

function formatDayFull(dayIso) {
  const dayObj = DAYS.find((d) => d.iso === dayIso) || DAYS[0];
  const locale = state.lang === 'ar' ? 'ar-DZ' : 'fr-FR';
  const formatted = dayObj.date.toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  if (dayObj.offset === 0) return `${I18N[state.lang].todayLabel} (${formatted})`;
  if (dayObj.offset === 1) return `${I18N[state.lang].tomorrowLabel} (${formatted})`;
  return formatted;
}

function getService(id) {
  return SERVICES.find((s) => s.id === id) || SERVICES[0];
}

function getTakenSlots(dayIso) {
  return new Set(state.bookings.filter((b) => b.day === dayIso).map((b) => b.time));
}

function ensureValidSlot() {
  const taken = getTakenSlots(state.dayIso);
  if (!state.slot || taken.has(state.slot)) {
    state.slot = TIME_SLOTS.find((slot) => !taken.has(slot)) || null;
  }
}

function applyTranslations() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (typeof t[key] === 'string') {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (typeof t[key] === 'string') {
      el.setAttribute('placeholder', t[key]);
    }
  });

  document.querySelectorAll('.lang-option').forEach((opt) => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === state.lang);
  });
}

function renderServicePicker() {
  const container = document.getElementById('servicePicker');
  const minLabel = I18N[state.lang].minutes;
  container.innerHTML = SERVICES.map((svc) => {
    const copy = svc[state.lang];
    const selected = svc.id === state.serviceId;
    return `
      <button
        type="button"
        class="service-tile ${selected ? 'selected' : ''}"
        role="radio"
        aria-checked="${selected}"
        data-service-id="${svc.id}"
      >
        <div>
          <div class="service-tile-name">${copy.name}</div>
          <div class="service-tile-meta">${svc.duration} ${minLabel}</div>
        </div>
        <div class="service-tile-price">${formatPrice(svc.price)}</div>
      </button>
    `;
  }).join('');

  container.querySelectorAll('[data-service-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.serviceId = btn.getAttribute('data-service-id');
      renderAll();
    });
  });
}

function renderServicesMenu() {
  const container = document.getElementById('servicesMenu');
  const t = I18N[state.lang];
  container.innerHTML = SERVICES.map((svc) => {
    const copy = svc[state.lang];
    return `
      <div class="menu-row">
        <div>
          <h3 class="menu-name">${copy.name}</h3>
          <p class="menu-desc">${copy.desc} · ${svc.duration} ${t.minutes}</p>
        </div>
        <div class="menu-right">
          <span class="menu-price">${formatPrice(svc.price)}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-pick-service="${svc.id}">
            ${t.chooseServiceBtn}
          </button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-pick-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.serviceId = btn.getAttribute('data-pick-service');
      renderAll();
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function renderDayStrip() {
  const container = document.getElementById('dayStrip');
  container.innerHTML = DAYS.map((dayObj) => {
    const selected = dayObj.iso === state.dayIso;
    const dayNum = dayObj.date.getDate();
    return `
      <button
        type="button"
        class="day-btn ${selected ? 'selected' : ''}"
        role="tab"
        aria-selected="${selected}"
        data-day-iso="${dayObj.iso}"
      >
        <span class="day-name">${formatDayShort(dayObj)}</span>
        <span class="day-num">${dayNum}</span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('[data-day-iso]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dayIso = btn.getAttribute('data-day-iso');
      state.slot = null;
      ensureValidSlot();
      renderAll();
    });
  });
}

function renderSlots() {
  ensureValidSlot();
  const taken = getTakenSlots(state.dayIso);
  const container = document.getElementById('slotsGrid');

  container.innerHTML = TIME_SLOTS.map((slot) => {
    const isTaken = taken.has(slot);
    const isSelected = !isTaken && state.slot === slot;
    return `
      <button
        type="button"
        class="slot-btn ${isSelected ? 'selected' : ''}"
        data-slot="${slot}"
        ${isTaken ? 'disabled' : ''}
      >
        ${slot}
      </button>
    `;
  }).join('');

  container.querySelectorAll('[data-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lastBooking = null;
      state.slot = btn.getAttribute('data-slot');
      renderAll();
    });
  });

  const todayTaken = getTakenSlots(DAYS[0].iso);
  const nextToday = TIME_SLOTS.find((s) => !todayTaken.has(s)) || '10:00';
  document.getElementById('heroNextSlot').textContent = nextToday;
}

function buildWhatsAppMessage({ name, phone, serviceId, dayIso, time, code }) {
  const svc = getService(serviceId);
  const t = I18N[state.lang];
  return t.waTemplate({
    name: name || t.sampleClientPlaceholder,
    phone: phone || '0550 12 34 56',
    service: svc[state.lang].name,
    day: formatDayFull(dayIso),
    time: time || '—',
    price: formatPrice(svc.price),
    code: code || '#BK-204',
  });
}

function renderSummaryAndPreview() {
  const svc = getService(state.serviceId);
  const t = I18N[state.lang];
  const nameInput = document.getElementById('clientName').value.trim();
  const phoneInput = document.getElementById('clientPhone').value.trim();

  document.getElementById('summaryService').textContent = svc[state.lang].name;
  document.getElementById('summaryDuration').textContent = `${svc.duration} ${t.minutes}`;
  document.getElementById('summaryDay').textContent = formatDayFull(state.dayIso);
  document.getElementById('summaryTime').textContent = state.slot || '—';
  document.getElementById('summaryPrice').textContent = formatPrice(svc.price);

  const previewSource = state.lastBooking
    ? {
        name: state.lastBooking.client,
        phone: state.lastBooking.phone,
        serviceId: state.lastBooking.serviceId,
        dayIso: state.lastBooking.day,
        time: state.lastBooking.time,
        code: state.lastBooking.code,
      }
    : {
        name: nameInput,
        phone: phoneInput,
        serviceId: state.serviceId,
        dayIso: state.dayIso,
        time: state.slot,
        code: '#BK-204',
      };

  document.getElementById('waLivePreview').textContent = buildWhatsAppMessage(previewSource);
}

function renderAgenda() {
  const listEl = document.getElementById('agendaList');
  const dayBookings = state.bookings
    .filter((b) => b.day === state.dayIso)
    .sort((a, b) => a.time.localeCompare(b.time));

  document.getElementById('agendaDayLabel').textContent = formatDayFull(state.dayIso);
  document.getElementById('agendaCount').textContent = String(dayBookings.length);

  listEl.innerHTML = dayBookings
    .map((b) => {
      const svc = getService(b.serviceId);
      const isNew = state.lastBooking && state.lastBooking.code === b.code;
      return `
        <li class="agenda-item ${isNew ? 'is-new' : ''}">
          <span class="agenda-time" dir="ltr">${b.time}</span>
          <div class="agenda-info">
            <div class="agenda-client">${escapeHtml(b.client)}</div>
            <div class="agenda-service">${svc[state.lang].name}</div>
          </div>
          <span dir="ltr">${formatPrice(svc.price)}</span>
        </li>
      `;
    })
    .join('');
}

function renderTicket() {
  const card = document.getElementById('ticketCard');
  const summaryCard = document.getElementById('clientSummaryCard');
  if (!state.lastBooking) {
    card.hidden = true;
    summaryCard.hidden = false;
    return;
  }
  const b = state.lastBooking;
  const svc = getService(b.serviceId);
  card.hidden = false;
  summaryCard.hidden = true;
  document.getElementById('ticketCode').textContent = b.code;
  document.getElementById('ticketClient').textContent = b.client;
  document.getElementById('ticketService').textContent = svc[state.lang].name;
  document.getElementById('ticketDate').textContent = `${formatDayFull(b.day)} · ${b.time}`;
  document.getElementById('ticketPrice').textContent = formatPrice(svc.price);

  const waText = buildWhatsAppMessage({
    name: b.client,
    phone: b.phone,
    serviceId: b.serviceId,
    dayIso: b.day,
    time: b.time,
    code: b.code,
  });
  document.getElementById('whatsappConfirmLink').href =
    `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(waText)}`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderAll() {
  applyTranslations();
  renderServicePicker();
  renderServicesMenu();
  renderDayStrip();
  renderSlots();
  renderSummaryAndPreview();
  renderAgenda();
  renderTicket();
}

// Modal Controls
const ownerModal = document.getElementById('ownerModal');
function openOwnerModal() {
  renderSummaryAndPreview();
  renderAgenda();
  ownerModal.hidden = false;
}
function closeOwnerModal() {
  ownerModal.hidden = true;
}

document.getElementById('openOwnerModalBtn').addEventListener('click', openOwnerModal);
document.getElementById('closeOwnerModalBtn').addEventListener('click', closeOwnerModal);
ownerModal.addEventListener('click', (e) => {
  if (e.target === ownerModal) closeOwnerModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !ownerModal.hidden) closeOwnerModal();
});

document.getElementById('tryDemoFromModalBtn').addEventListener('click', () => {
  const t = I18N[state.lang];
  closeOwnerModal();
  document.getElementById('clientName').value = t.demoClientName;
  document.getElementById('clientPhone').value = t.demoClientPhone;
  document.getElementById('formError').hidden = true;
  renderSummaryAndPreview();
  document.getElementById('bookingForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Core Listeners
document.getElementById('langToggle').addEventListener('click', () => {
  state.lang = state.lang === 'ar' ? 'fr' : 'ar';
  renderAll();
});

document.getElementById('clientName').addEventListener('input', renderSummaryAndPreview);
document.getElementById('clientPhone').addEventListener('input', renderSummaryAndPreview);

document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = I18N[state.lang];
  const errEl = document.getElementById('formError');
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();

  if (!state.slot) {
    errEl.textContent = t.errNoSlot;
    errEl.hidden = false;
    return;
  }
  if (!name || !phone) {
    errEl.textContent = t.errMissingFields;
    errEl.hidden = false;
    return;
  }

  errEl.hidden = true;
  const code = `#BK-${200 + state.bookings.length + 1}`;
  const booking = {
    day: state.dayIso,
    time: state.slot,
    client: name,
    phone,
    serviceId: state.serviceId,
    code,
  };

  state.bookings.push(booking);
  saveBookings(state.bookings);
  state.lastBooking = booking;
  state.slot = null;

  renderAll();
  document.getElementById('ticketCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.getElementById('bookAnotherBtn').addEventListener('click', () => {
  state.lastBooking = null;
  document.getElementById('clientName').value = '';
  document.getElementById('clientPhone').value = '';
  renderAll();
  document.getElementById('bookingPanel').scrollIntoView({ behavior: 'smooth' });
});

renderAll();
