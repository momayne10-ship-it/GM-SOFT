// ============================================================
// HEADER: SCROLL BEHAVIOR (Glassmorphism)
// ============================================================
const header = document.getElementById('gmHeader');

function handleScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
        });
        ticking = true;
    }
});

// ============================================================
// HEADER: MOBILE NAVIGATION
// ============================================================
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.gm-nav');

menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

document.querySelectorAll('.gm-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// ============================================================
// HERO SWIPER INITIALIZATION
// ============================================================
const heroSwiper = document.querySelector('.heroSwiper') ? new Swiper('.heroSwiper', {
    loop: true,
    autoplay: {
        delay: 6000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: false,
    },
    effect: 'fade',
    fadeEffect: {
        crossFade: true,
    },
    speed: 900,
    watchSlidesProgress: true,
}) : null;

console.log('GM SOFT — Header & Hero (Simple Backgrounds + Orbs) loaded.');

// ============================================================
// WHAT WE BUILD — SWIPER INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    if (typeof Swiper !== 'undefined') {
        document.querySelectorAll('.wwb-slider').forEach(function(sliderEl) {
            var nav = sliderEl.nextElementSibling;
            if (!nav || !nav.classList.contains('wwb-nav')) {
                nav = sliderEl.parentElement ? sliderEl.parentElement.querySelector('.wwb-nav') : null;
            }
            new Swiper(sliderEl, {
                slidesPerView: 1,
                spaceBetween: 20,
                loop: true,
                autoplay: {
                    delay: 4500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                },
                pagination: {
                    el: nav ? nav.querySelector('.wwb-pagination') : null,
                    clickable: true,
                },
                navigation: {
                    nextEl: nav ? nav.querySelector('.wwb-next') : null,
                    prevEl: nav ? nav.querySelector('.wwb-prev') : null,
                },
                breakpoints: {
                    768: { slidesPerView: 2, spaceBetween: 24 },
                    1024: { slidesPerView: 3, spaceBetween: 28 },
                },
            });
        });
    }
});
const pageLang = document.documentElement.lang || 'en';


// ============================================================
// FAQ — ACCORDION
// ============================================================
document.querySelectorAll('.faq-list').forEach(list => {
    list.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');
            list.querySelectorAll('.faq-item.open').forEach(o => o.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        });
    });
});

// ============================================================
// PRESENCE — INTERACTIVE ALGERIA MAP (footprint)
// ============================================================
const presenceMeta = {
    "01": { latin: "Adrar", ar: "أدرار" },
    "02": { latin: "Chlef", ar: "الشلف" },
    "03": { latin: "Laghouat", ar: "الأغواط" },
    "04": { latin: "Oum El Bouaghi", ar: "أم البواقي" },
    "05": { latin: "Batna", ar: "باتنة" },
    "06": { latin: "Béjaïa", ar: "بجاية" },
    "07": { latin: "Biskra", ar: "بسكرة" },
    "08": { latin: "Béchar", ar: "بشار" },
    "09": { latin: "Blida", ar: "البليدة" },
    "10": { latin: "Bouira", ar: "البويرة" },
    "11": { latin: "Tamanrasset", ar: "تمنراست" },
    "12": { latin: "Tébessa", ar: "تبسة" },
    "13": { latin: "Tlemcen", ar: "تلمسان" },
    "14": { latin: "Tiaret", ar: "تيارت" },
    "15": { latin: "Tizi Ouzou", ar: "تيزي وزو" },
    "16": { latin: "Algiers", ar: "الجزائر" },
    "17": { latin: "Djelfa", ar: "الجلفة" },
    "18": { latin: "Jijel", ar: "جيجل" },
    "19": { latin: "Sétif", ar: "سطيف" },
    "20": { latin: "Saïda", ar: "سعيدة" },
    "21": { latin: "Skikda", ar: "سكيكدة" },
    "22": { latin: "Sidi Bel Abbès", ar: "سيدي بلعباس" },
    "23": { latin: "Annaba", ar: "عنابة" },
    "24": { latin: "Guelma", ar: "قالمة" },
    "25": { latin: "Constantine", ar: "قسنطينة" },
    "26": { latin: "Médéa", ar: "المدية" },
    "27": { latin: "Mostaganem", ar: "مستغانم" },
    "28": { latin: "M'Sila", ar: "المسيلة" },
    "29": { latin: "Mascara", ar: "معسكر" },
    "30": { latin: "Ouargla", ar: "ورقلة" },
    "31": { latin: "Oran", ar: "وهران" },
    "32": { latin: "El Bayadh", ar: "البيض" },
    "33": { latin: "Illizi", ar: "إليزي" },
    "34": { latin: "Bordj Bou Arréridj", ar: "برج بوعريريج" },
    "35": { latin: "Boumerdès", ar: "بومرداس" },
    "36": { latin: "El Tarf", ar: "الطارف" },
    "37": { latin: "Tindouf", ar: "تندوف" },
    "38": { latin: "Tissemsilt", ar: "تيسمسيلت" },
    "39": { latin: "El Oued", ar: "الوادي" },
    "40": { latin: "Khenchela", ar: "خنشلة" },
    "41": { latin: "Souk Ahras", ar: "سوق أهراس" },
    "42": { latin: "Tipaza", ar: "تيبازة" },
    "43": { latin: "Mila", ar: "ميلة" },
    "44": { latin: "Aïn Defla", ar: "عين الدفلى" },
    "45": { latin: "Naâma", ar: "النعامة" },
    "46": { latin: "Aïn Témouchent", ar: "عين تموشنت" },
    "47": { latin: "Ghardaïa", ar: "غرداية" },
    "48": { latin: "Relizane", ar: "غليزان" },
    "49": { latin: "Timimoun", ar: "تيميمون" },
    "50": { latin: "Bordj Badji Mokhtar", ar: "برج باجي مختار" },
    "51": { latin: "Ouled Djellal", ar: "أولاد جلال" },
    "52": { latin: "Béni Abbès", ar: "بني عباس" },
    "53": { latin: "In Salah", ar: "عين صالح" },
    "54": { latin: "In Guezzam", ar: "عين قزام" },
    "55": { latin: "Touggourt", ar: "تقرت" },
    "56": { latin: "Djanet", ar: "جانت" },
    "57": { latin: "El M'Ghair", ar: "المغير" },
    "58": { latin: "El Meniaa", ar: "المنيعة" },
    "59": { latin: "Aflou", ar: "أفلو" },
    "60": { latin: "El Abiodh Sidi Cheikh", ar: "الأبيض سيدي الشيخ" },
    "61": { latin: "El Aricha", ar: "العريشة" },
    "62": { latin: "El Kantara", ar: "القنطرة" },
    "63": { latin: "Barika", ar: "بريكة" },
    "64": { latin: "Bou Saâda", ar: "بوسعادة" },
    "65": { latin: "Bir El Ater", ar: "بئر العاتر" },
    "66": { latin: "Ksar El Boukhari", ar: "قصر البخاري" },
    "67": { latin: "Ksar Chellala", ar: "قصر الشلالة" },
    "68": { latin: "Aïn Oussara", ar: "عين وسارة" },
    "69": { latin: "M'saâd", ar: "مسعد" }
};

const presenceEN = {
    ui: {
        hqBadge: 'Our Team',
        coveredBadge: 'Projects delivered',
        startupBadge: 'Startup support',
        tipStartup: 'We help startup founders here',
        tipHq: 'Our team is based here',
        tipCovered: 'projects delivered',
        tipAvailable: 'Available nationwide — remote delivery',
        totalSuffix: '+',
        serviceLabels: ['Web', 'Mobile', 'AI', 'Desktop', 'UI/UX', 'Maintenance', 'Startups', 'Web Systems']
    },
    '28': { status: 'hq', projects: 8, types: [0, 7, 6], note: 'The GM SOFT team works from M’Sila — 8 projects delivered here: professional websites, web systems and startup products.' },
    '16': { status: 'startup', projects: null, types: [0, 2, 4, 6], note: 'Web platforms and AI solutions for clients in the capital — and support for startup founders.' },
    '31': { status: 'startup', projects: null, types: [0, 1, 6], note: 'Web and mobile projects for businesses in the west — and help for startup founders.' },
    '34': { status: 'startup', projects: null, types: [0, 3, 6], note: 'Web portals and desktop tools for local businesses — plus hands-on help for startup founders.' },
    '64': { status: 'covered', projects: 2, types: [0, 7], note: 'A professional website and a professional web system delivered in Bou Saâda.' },
    '10': { status: 'startup', projects: null, types: [6, 0], note: 'We help startup founders in Bouira turn ideas into real products.' },
    '14': { status: 'startup', projects: null, types: [6, 0], note: 'We help startup founders in Tiaret turn ideas into real products.' }
};

const presenceFR = {
    ui: {
        hqBadge: 'Notre équipe',
        coveredBadge: 'Projets livrés',
        startupBadge: 'Soutien aux startups',
        tipStartup: 'Nous accompagnons les porteurs de projets startup ici',
        tipHq: 'Notre équipe est basée ici',
        tipCovered: 'projets livrés',
        tipAvailable: 'Disponible partout — livraison à distance',
        totalSuffix: '+',
        serviceLabels: ['Web', 'Mobile', 'IA', 'Desktop', 'UI/UX', 'Maintenance', 'Startups', 'Systèmes web']
    },
    '28': { status: 'hq', projects: 8, types: [0, 7, 6], note: 'L’équipe GM SOFT travaille depuis M’Sila — 8 projets livrés ici : sites web professionnels, systèmes web et produits de startups.' },
    '16': { status: 'startup', projects: null, types: [0, 2, 4, 6], note: 'Plateformes web et solutions IA pour la capitale — et soutien aux porteurs de projets startup.' },
    '31': { status: 'startup', projects: null, types: [0, 1, 6], note: 'Projets web et mobiles pour les entreprises de l’ouest — et aide aux porteurs de projets startup.' },
    '34': { status: 'startup', projects: null, types: [0, 3, 6], note: 'Portails web et outils desktop pour les entreprises locales — et accompagnement des porteurs de projets startup.' },
    '64': { status: 'covered', projects: 2, types: [0, 7], note: 'Un site web professionnel et un système web professionnel livrés à Bou Saâda.' },
    '10': { status: 'startup', projects: null, types: [6, 0], note: 'Nous aidons les porteurs de projets startup de Bouira à transformer leurs idées en produits.' },
    '14': { status: 'startup', projects: null, types: [6, 0], note: 'Nous aidons les porteurs de projets startup de Tiaret à transformer leurs idées en produits.' }
};

const presenceAR = {
    ui: {
        hqBadge: 'فريقنا',
        coveredBadge: 'مشاريع منجزة',
        startupBadge: 'دعم الشركات الناشئة',
        tipStartup: 'نساعد هنا أصحاب المشاريع الناشئة',
        tipHq: 'هنا يقع فريقنا',
        tipCovered: 'مشاريع منجزة',
        tipAvailable: 'متاحة في كامل الجزائر — خدمة عن بُعد',
        totalSuffix: '+',
        serviceLabels: ['مواقع ويب', 'تطبيقات', 'ذكاء اصطناعي', 'برامج مكتبية', 'واجهات UI/UX', 'صيانة', 'شركات ناشئة', 'أنظمة ويب']
    },
    '28': { status: 'hq', projects: 8, types: [0, 7, 6], note: 'فريق GM SOFT يعمل من المسيلة — 8 مشاريع منجزة هنا: مواقع احترافية وأنظمة ويب ومنتجات لشركات ناشئة.' },
    '16': { status: 'startup', projects: null, types: [0, 2, 4, 6], note: 'منصات ويب وحلول ذكاء اصطناعي بالعاصمة — ودعم لأصحاب المشاريع الناشئة.' },
    '31': { status: 'startup', projects: null, types: [0, 1, 6], note: 'مشاريع ويب وتطبيقات لمؤسسات الغرب — ومساعدة لأصحاب المشاريع الناشئة.' },
    '34': { status: 'startup', projects: null, types: [0, 3, 6], note: 'بوابات وأدوات مكتبية للمؤسسات المحلية — ودعم لأصحاب المشاريع الناشئة.' },
    '64': { status: 'covered', projects: 2, types: [0, 7], note: 'موقع ويب احترافي ونظام ويب احترافي منجزان في بوسعادة.' },
    '10': { status: 'startup', projects: null, types: [6, 0], note: 'نساعد أصحاب المشاريع الناشئة في البويرة على تحويل أفكارهم إلى منتجات حقيقية.' },
    '14': { status: 'startup', projects: null, types: [6, 0], note: 'نساعد أصحاب المشاريع الناشئة في تيارت على تحويل أفكارهم إلى منتجات حقيقية.' }
};

(function () {
    const svg = document.querySelector('.wilaya-svg');
    if (!svg) return;

    const data = pageLang === 'fr' ? presenceFR : pageLang === 'ar' ? presenceAR : presenceEN;
    const ui = data.ui;
    const isAr = pageLang === 'ar';
    const svgWrap = svg.closest('.map-flex-svg');
    const tooltip = document.getElementById('mapTooltip');
    const tipCity = document.getElementById('tipCity');
    const tipDetail = document.getElementById('tipDetail');
    const sideEmpty = document.getElementById('sideEmpty');
    const sideDetail = document.getElementById('sideDetail');
    const sideBadge = document.getElementById('sideBadge');
    const sideName = document.getElementById('sideName');
    const sideCount = document.getElementById('sideCount');
    const sideServices = document.getElementById('sideServices');
    const sideNote = document.getElementById('sideNote');
    const directoryMini = document.getElementById('directoryMini');

    let totalProjects = 0;
    Object.keys(data).forEach(function (k) {
        if (k !== 'ui' && data[k].status === 'covered') totalProjects += data[k].projects;
    });

    let tipTimer = null;
    let rippleEl = null;

    function showTooltip(e, title, detail) {
        tipCity.textContent = title;
        tipDetail.textContent = detail;
        let left = e.clientX - 110;
        let top = e.clientY - 90;
        if (left < 10) left = 10;
        if (top < 10) top = 10;
        if (left + 220 > window.innerWidth) left = window.innerWidth - 230;
        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
        tooltip.classList.add('visible');
        clearTimeout(tipTimer);
    }
    function hideTooltip() {
        tipTimer = setTimeout(function () { tooltip.classList.remove('visible'); }, 150);
    }

    function placeRipple(e) {
        if (rippleEl) rippleEl.remove();
        const wrapRect = svgWrap.getBoundingClientRect();
        rippleEl = document.createElement('div');
        rippleEl.className = 'ripple-dot';
        rippleEl.style.left = (e.clientX - wrapRect.left) + 'px';
        rippleEl.style.top = (e.clientY - wrapRect.top) + 'px';
        svgWrap.appendChild(rippleEl);
    }

    function selectWilaya(code, e) {
        const info = data[code];
        if (!info) return;

        document.querySelectorAll('.wilaya-svg path').forEach(function (p) {
            p.classList.toggle('st-active', p.id === code);
        });
        document.querySelectorAll('.directory-mini button').forEach(function (b) {
            b.classList.toggle('active', b.dataset.code === code);
        });

        if (e) placeRipple(e);

        sideEmpty.style.display = 'none';
        sideDetail.classList.add('show');

        const meta = presenceMeta[code] || {};
        const isHQ = info.status === 'hq';
        const isStartup = info.status === 'startup';
        sideBadge.className = 'side-status-badge ' + (isHQ ? 'hq' : isStartup ? 'startup' : 'covered');
        sideBadge.textContent = isHQ ? ui.hqBadge : isStartup ? ui.startupBadge : ui.coveredBadge;
        sideName.textContent = isAr ? meta.ar : meta.latin;
        const statRow = document.getElementById('sideStatRow');
        if (statRow) statRow.style.display = info.projects == null ? 'none' : '';
        sideCount.textContent = String(info.projects);
        sideServices.innerHTML = info.types.map(function (t) {
            return '<span class="service-chip">' + ui.serviceLabels[t] + '</span>';
        }).join('');
        sideNote.textContent = info.note;
    }

    document.querySelectorAll('.wilaya-svg path').forEach(function (path) {
        const code = path.id;
        const meta = presenceMeta[code];
        if (!meta) return;
        const info = data[code];
        const name = isAr ? meta.ar : meta.latin;

        path.addEventListener('mousemove', function (e) {
            if (!info) showTooltip(e, name, ui.tipAvailable);
            else if (info.status === 'hq') showTooltip(e, name, info.projects + ' ' + ui.tipCovered + ' · ' + ui.tipHq);
            else if (info.status === 'startup') showTooltip(e, name, (info.projects != null ? info.projects + ' ' + ui.tipCovered + ' · ' : '') + ui.tipStartup);
            else showTooltip(e, name, info.projects + ' ' + ui.tipCovered);
        });
        path.addEventListener('mouseleave', hideTooltip);
        if (info) path.addEventListener('click', function (e) { selectWilaya(code, e); });
    });

    document.addEventListener('scroll', function () { tooltip.classList.remove('visible'); });

    Object.keys(data)
        .filter(function (k) { return k !== 'ui'; })
        .sort(function (a, b) {
            const aHQ = data[a].status === 'hq' ? 0 : 1;
            const bHQ = data[b].status === 'hq' ? 0 : 1;
            if (aHQ !== bHQ) return aHQ - bHQ;
            return (data[b].projects || 0) - (data[a].projects || 0);
        })
        .forEach(function (code) {
            const meta = presenceMeta[code] || {};
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.dataset.code = code;
            btn.textContent = isAr ? meta.ar : meta.latin;
            btn.addEventListener('click', function (e) { selectWilaya(code, e); });
            directoryMini.appendChild(btn);
        });
})();

// ============================================================
// CONTACT FORM — SUBMIT HANDLER (Formspree + per-field validation + SweetAlert2)
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const note = document.getElementById('contactFormNote');
    if (!form) return;

    const lang = (document.documentElement.lang || 'en').toLowerCase();
    const T = lang.startsWith('ar') ? {
        required: 'هذا الحقل مطلوب',
        invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح',
        sending: '⏳ جارٍ الإرسال...',
        successTitle: 'تم إرسال رسالتك بنجاح!',
        successText: 'سنعود إليك قريباً.',
        errorTitle: 'حدث خطأ ما',
        errorText: 'يرجى المحاولة مرة أخرى.',
        networkTitle: 'خطأ في الاتصال',
        networkText: 'تحقق من اتصالك بالإنترنت.'
    } : lang.startsWith('fr') ? {
        required: 'Ce champ est obligatoire',
        invalidEmail: 'Veuillez entrer un e-mail valide',
        sending: '⏳ Envoi en cours...',
        successTitle: 'Message envoyé avec succès !',
        successText: 'Nous vous répondrons bientôt.',
        errorTitle: 'Une erreur est survenue',
        errorText: 'Veuillez réessayer.',
        networkTitle: 'Erreur réseau',
        networkText: 'Vérifiez votre connexion.'
    } : {
        required: 'This field is required',
        invalidEmail: 'Please enter a valid email address',
        sending: '⏳ Sending...',
        successTitle: 'Message sent successfully!',
        successText: "We'll get back to you soon.",
        errorTitle: 'Something went wrong',
        errorText: 'Please try again.',
        networkTitle: 'Network error',
        networkText: 'Please check your connection.'
    };

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function getFieldErrorEl(input) {
        return input.parentElement.querySelector('.field-error');
    }

    function showFieldError(input, msg) {
        input.closest('.contact-field').classList.add('has-error');
        let err = getFieldErrorEl(input);
        if (!err) {
            err = document.createElement('span');
            err.className = 'field-error';
            input.parentElement.appendChild(err);
        }
        err.textContent = msg;
    }

    function clearFieldError(input) {
        input.closest('.contact-field').classList.remove('has-error');
        const err = getFieldErrorEl(input);
        if (err) err.remove();
    }

    const nameInput = document.getElementById('cf-name');
    const emailInput = document.getElementById('cf-email');
    const subjectInput = document.getElementById('cf-subject');
    const messageInput = document.getElementById('cf-message');

    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        if (!input) return;
        input.addEventListener('input', () => clearFieldError(input));
    });

    function validate() {
        let ok = true;
        [nameInput, emailInput, subjectInput, messageInput].forEach(clearFieldError);

        if (!nameInput.value.trim()) {
            showFieldError(nameInput, T.required);
            ok = false;
        }
        if (!emailInput.value.trim()) {
            showFieldError(emailInput, T.required);
            ok = false;
        } else if (!EMAIL_RE.test(emailInput.value.trim())) {
            showFieldError(emailInput, T.invalidEmail);
            ok = false;
        }
        if (subjectInput && !subjectInput.value.trim()) {
            showFieldError(subjectInput, T.required);
            ok = false;
        }
        if (!messageInput.value.trim()) {
            showFieldError(messageInput, T.required);
            ok = false;
        }
        return ok;
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        if (!validate()) {
            const firstErr = form.querySelector('.contact-field.has-error input, .contact-field.has-error textarea');
            if (firstErr) firstErr.focus();
            return;
        }

        note.textContent = T.sending;
        note.style.color = '#f59e0b';

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });

            if (res.ok) {
                note.textContent = '';
                form.reset();
                Swal.fire({
                    icon: 'success',
                    title: T.successTitle,
                    text: T.successText,
                    confirmButtonText: 'OK',
                    confirmButtonColor: '#10b981'
                });
            } else {
                note.textContent = '';
                Swal.fire({
                    icon: 'error',
                    title: T.errorTitle,
                    text: T.errorText,
                    confirmButtonText: 'OK',
                    confirmButtonColor: '#ef4444'
                });
            }
        } catch {
            note.textContent = '';
            Swal.fire({
                icon: 'error',
                title: T.networkTitle,
                text: T.networkText,
                confirmButtonText: 'OK',
                confirmButtonColor: '#ef4444'
            });
        }
    });
});



// ============================================================
// FOOTER — UPDATE COPYRIGHT YEAR
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const yearSpan = document.getElementById('footerYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// ============================================================
// CLEAN URLS - hide index.html and #section from the address bar
// ============================================================
(function () {
    var STORE_KEY = 'gm-soft-scroll-target';

    function headerOffset() {
        var header = document.querySelector('.gm-header');
        return header ? header.offsetHeight + 8 : 0;
    }

    function scrollToSection(id, smooth) {
        if (!id) return false;
        var el = document.getElementById(id);
        if (!el) return false;
        var top = el.getBoundingClientRect().top + window.pageYOffset - headerOffset();
        if ('scrollBehavior' in document.documentElement.style) {
            window.scrollTo({ top: top, behavior: smooth ? 'smooth' : 'auto' });
        } else {
            window.scrollTo(0, top);
        }
        return true;
    }

    function stripHash() {
        if (!location.hash) return;
        try {
            history.replaceState(null, '', location.pathname + location.search);
        } catch (err) {}
    }

    function stripIndexName() {
        if (!/\/index\.html$/.test(location.pathname)) return;
        try {
            history.replaceState(null, '', location.pathname.replace(/index\.html$/, '') + location.search);
        } catch (err) {}
    }

    stripIndexName();

    function handleInitialHash() {
        if (location.hash && location.hash.length > 1) {
            var id = decodeURIComponent(location.hash.slice(1));
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    scrollToSection(id, false);
                    stripHash();
                });
            });
        } else {
            stripHash();
        }
    }

    document.addEventListener('click', function (event) {
        var anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
        if (!anchor) return;

        var href = anchor.getAttribute('href');
        if (!href) return;
        if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0 ||
            href.indexOf('javascript:') === 0) return;

        if (href === '#') {
            event.preventDefault();
            if ('scrollBehavior' in document.documentElement.style) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                window.scrollTo(0, 0);
            }
            stripHash();
            return;
        }

        if (href.charAt(0) === '#') {
            event.preventDefault();
            scrollToSection(href.slice(1), true);
            stripHash();
            return;
        }

        if (/^([a-z]+:)?\/\//i.test(href)) return;

        var hashIndex = href.indexOf('#');
        if (hashIndex === -1) return;

        var targetId = href.slice(hashIndex + 1);
        var destination = href.slice(0, hashIndex) || location.pathname;
        try {
            sessionStorage.setItem(STORE_KEY, targetId);
        } catch (err) {}
        event.preventDefault();
        window.location.href = destination;
    });

    function restoreSection() {
        var targetId = null;
        try {
            targetId = sessionStorage.getItem(STORE_KEY);
        } catch (err) {}
        if (targetId) {
            try {
                sessionStorage.removeItem(STORE_KEY);
            } catch (err) {}
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    scrollToSection(targetId, false);
                    stripHash();
                });
            });
            return;
        }
        handleInitialHash();
    }

    if (document.readyState === 'complete') {
        restoreSection();
    } else {
        window.addEventListener('load', restoreSection);
    }
})();

// ============================================================
// MEETING BOOKING DIALOG (English page — optional element)
// ============================================================
(function () {
    const dialog = document.getElementById('meetingDialog');
    const openBtn = document.getElementById('bookMeetingBtn');
    if (!dialog) return;

    const map = dialog.querySelector('iframe[data-src]');
    let isOpen = false;
    let lastTrigger = openBtn || document.querySelector('[data-meeting-trigger]');

    function finishClose() {
        if (!isOpen) return;
        isOpen = false;
        document.body.classList.remove('meeting-dialog-open');
        if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    }

    function openMeetingDialog(trigger) {
        if (trigger) lastTrigger = trigger;
        // Load the map only when the dialog is actually opened.
        if (map && !map.getAttribute('src')) {
            map.setAttribute('src', map.getAttribute('data-src'));
        }
        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
        isOpen = true;
        document.body.classList.add('meeting-dialog-open');
    }

    function closeMeetingDialog() {
        if (typeof dialog.close === 'function') {
            dialog.close();
        } else {
            dialog.removeAttribute('open');
        }
        finishClose();
    }

    // Delegated so all triggers work (including those inside the workbench).
    document.addEventListener('click', function (event) {
        const target = event.target;
        const trigger = target && target.closest ? target.closest('[data-meeting-trigger]') : null;
        if (!trigger || dialog.open) return;
        openMeetingDialog(trigger);
    });
    dialog.querySelector('.meeting-dialog__close').addEventListener('click', closeMeetingDialog);

    // Clicking the backdrop (outside the dialog) closes it
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) closeMeetingDialog();
    });

    // Native close (Escape, form method=dialog, etc.)
    dialog.addEventListener('close', finishClose);

    // Explicit Escape handling (works even when the native cancel is not delivered,
    // e.g. focus sits on the scrollable dialog body).
    document.addEventListener('keydown', function (event) {
        if (!isOpen) return;
        if (event.key === 'Escape' || event.key === 'Esc') {
            event.preventDefault();
            closeMeetingDialog();
        }
    });

    // Safety net: some browsers may not deliver the native `close` event.
    // Watching the `open` attribute keeps the scroll lock and focus in sync.
    if (typeof MutationObserver === 'function') {
        new MutationObserver(function () {
            if (!dialog.open) finishClose();
        }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
    }
})();
// ============================================================
// GM SOFT WORKBENCH (English page — optional section)
// ============================================================
(function () {
    const section = document.querySelector('.workbench-section');
    if (!section) return;

    const tabs = Array.prototype.slice.call(section.querySelectorAll('[data-wb-tab]'));
    const panels = Array.prototype.slice.call(section.querySelectorAll('[data-wb-panel]'));
    const stages = Array.prototype.slice.call(section.querySelectorAll('[data-wb-stage]'));
    if (tabs.length === 0) return;

    function activate(name, focusTab) {
        tabs.forEach(function (tab) {
            const selected = tab.getAttribute('data-wb-tab') === name;
            tab.setAttribute('aria-selected', selected ? 'true' : 'false');
            tab.tabIndex = selected ? 0 : -1;
            if (selected && focusTab) tab.focus();
        });
        panels.forEach(function (panel) {
            panel.hidden = panel.getAttribute('data-wb-panel') !== name;
        });
        stages.forEach(function (stage) {
            stage.classList.toggle('is-active', stage.getAttribute('data-wb-stage') === name);
        });
    }

    const initial = tabs.filter(function (tab) {
        return tab.getAttribute('aria-selected') === 'true';
    })[0] || tabs[0];
    activate(initial.getAttribute('data-wb-tab'), false);

    tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
            activate(tab.getAttribute('data-wb-tab'), false);
        });
        tab.addEventListener('keydown', function (event) {
            const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
            if (keys.indexOf(event.key) === -1) return;
            event.preventDefault();
            let next = index;
            if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = tabs.length - 1;
            activate(tabs[next].getAttribute('data-wb-tab'), true);
        });
    });
})();

/* ============================================================
   CLIENT MESSAGES (auto-playing inbox like the reference)
   ============================================================ */
(function () {
  const list = document.getElementById('gm-msg-list');
  const body = document.getElementById('gm-thread-body');
  const avatar = document.getElementById('gm-thread-avatar');
  const nameEl = document.getElementById('gm-thread-name');
  const subEl = document.getElementById('gm-thread-sub');
  const input = document.getElementById('gm-msg-input');
  const sendBtn = document.getElementById('gm-msg-send');
  const badge = document.getElementById('gm-live-badge');
  const clockEl = document.getElementById('gm-msg-clock');
  if (!list || !body || !avatar || !nameEl || !subEl) return;

  const lang = (document.documentElement.lang || '').toLowerCase();
  const isFr = lang.startsWith('fr');
  const isAr = lang.startsWith('ar');

  const T = isAr ? {
    auto: 'تشغيل تلقائي',
    manual: 'يدوي — اضغط للاستئناف',
    via: 'عبر ',
    replies: ['شكرًا لك! سنراجع التفاصيل ونتواصل معك قريبًا.', 'ممتاز، يسعدنا سماع ذلك!', 'تم الاستلام، سنعود إليك قريبًا.']
  } : isFr ? {
    auto: 'Lecture automatique',
    manual: 'Manuel — cliquer pour reprendre',
    via: 'via ',
    replies: ["Merci ! Nous allons vérifier les détails et revenir vers vous.", "Parfait, ravi de l'entendre !", "Bien reçu, on revient vers vous rapidement."]
  } : {
    auto: 'Auto-playing',
    manual: 'Manual — click to resume',
    via: 'via ',
    replies: ["Thanks! We'll review the details and get back to you soon.", "Great to hear that!", "Received, we'll get back to you shortly."]
  };

  const conversations = isAr ? [
    { name: 'Karim B.', initial: 'K', color: '#2f5c46', via: 'WhatsApp', messages: [
      { who: 'them', text: 'مرحبًا GM SOFT، الموقع طلع أفضل مما توقعنا 🤩' },
      { who: 'me', text: 'شكرًا لك! سعيد أنه نال إعجابك 🙌' },
      { who: 'them', text: 'نظيف وسريع وبالضبط كما نحتاج ⚡' },
      { who: 'me', text: 'اهتممنا بالأداء وبكل تفصيلة صغيرة ✨' },
      { who: 'them', text: 'التواصل كان واضحًا طوال فترة العمل. شكرًا لكم! 🙏' }
    ]},
    { name: 'Sarah M.', initial: 'S', color: '#5c2f4a', via: 'Instagram DM', messages: [
      { who: 'them', text: 'أعجبني التواصل والنتيجة النهائية ❤️' },
      { who: 'me', text: 'هذا يعني لنا الكثير، شكرًا! 😊' },
      { who: 'them', text: 'تم التسليم في الوقت المحدد والتصميم يبدو احترافيًا 👌' },
      { who: 'me', text: 'دائمًا نهدف للجودة والتسليم في الوقت ⏱️' },
      { who: 'them', text: 'عمل رائع! سأنصح بكم 🔥' }
    ]},
    { name: 'Yacine D.', initial: 'Y', color: '#2b4f7a', via: 'Telegram', messages: [
      { who: 'them', text: 'عمل احترافي من البداية إلى النهاية 👏' },
      { who: 'me', text: 'شكرًا ياسين! كان من دواعي سرورنا 🤝' },
      { who: 'them', text: 'لوحة التحكم سهلة جدًا في الاستخدام 🖥️' },
      { who: 'me', text: 'بنيناها لتكبر مع عملك 📈' },
      { who: 'them', text: 'والأداء ممتاز أيضًا ⚡' }
    ]},
    { name: 'Lina A.', initial: 'L', color: '#3a3a68', via: 'Email', messages: [
      { who: 'them', text: 'تجربة رائعة مع GM SOFT ✨' },
      { who: 'me', text: 'شكرًا لينا! 🙏' },
      { who: 'them', text: 'الفريق فهم احتياجاتنا تمامًا 🎯' },
      { who: 'me', text: 'هذا أول ما نحاول فعله دائمًا 💡' },
      { who: 'them', text: 'قدمتم منتجًا قويًا. أنصح بكم بشدة 🌟' }
    ]}
  ] : isFr ? [
    { name: 'Karim B.', initial: 'K', color: '#2f5c46', via: 'WhatsApp', messages: [
      { who: 'them', text: "Bonjour GM SOFT, le site est encore mieux que ce qu'on imaginait 🤩" },
      { who: 'me', text: 'Merci ! Ravi que ça vous plaise 🙌' },
      { who: 'them', text: "Propre, rapide et exactement ce qu'il nous fallait ⚡" },
      { who: 'me', text: 'Nous avons soigné la performance et chaque petit détail ✨' },
      { who: 'them', text: 'La communication était claire tout au long du projet. Merci ! 🙏' }
    ]},
    { name: 'Sarah M.', initial: 'S', color: '#5c2f4a', via: 'Instagram DM', messages: [
      { who: 'them', text: "J'ai adoré la communication et le résultat final ❤️" },
      { who: 'me', text: 'Ça me touche beaucoup, merci ! 😊' },
      { who: 'them', text: 'Tout a été livré à temps et le design est vraiment premium 👌' },
      { who: 'me', text: 'Nous visons toujours la qualité et la ponctualité ⏱️' },
      { who: 'them', text: 'Bravo ! Je vous recommanderai 🔥' }
    ]},
    { name: 'Yacine D.', initial: 'Y', color: '#2b4f7a', via: 'Telegram', messages: [
      { who: 'them', text: 'Un travail professionnel du début à la fin 👏' },
      { who: 'me', text: 'Merci Yacine ! Ce fut un plaisir 🤝' },
      { who: 'them', text: 'Le tableau de bord est très simple à utiliser 🖥️' },
      { who: 'me', text: 'Nous l’avons conçu pour évoluer avec votre activité 📈' },
      { who: 'them', text: 'Les performances sont excellentes aussi ⚡' }
    ]},
    { name: 'Lina A.', initial: 'L', color: '#3a3a68', via: 'Email', messages: [
      { who: 'them', text: 'Excellente expérience avec GM SOFT ✨' },
      { who: 'me', text: 'Merci Lina ! 🙏' },
      { who: 'them', text: "L'équipe a parfaitement compris nos besoins 🎯" },
      { who: 'me', text: "C'est toujours la première chose que nous faisons 💡" },
      { who: 'them', text: 'Un produit solide. Je recommande vivement 🌟' }
    ]}
  ] : [
    { name: 'Karim B.', initial: 'K', color: '#2f5c46', via: 'WhatsApp', messages: [
      { who: 'them', text: 'Hi GM SOFT, the website turned out better than we expected 🤩' },
      { who: 'me', text: 'Thank you! Glad it worked out for you 🙌' },
      { who: 'them', text: 'Clean, fast, and exactly what we needed ⚡' },
      { who: 'me', text: 'We focused on performance and every small detail ✨' },
      { who: 'them', text: 'Communication was clear during the whole process. Thank you! 🙏' }
    ]},
    { name: 'Sarah M.', initial: 'S', color: '#5c2f4a', via: 'Instagram DM', messages: [
      { who: 'them', text: 'I loved the communication and the final result ❤️' },
      { who: 'me', text: 'That means a lot, thank you! 😊' },
      { who: 'them', text: 'Everything was delivered on time and the design looks premium 👌' },
      { who: 'me', text: 'We always aim for quality and on-time delivery ⏱️' },
      { who: 'them', text: "Great job! I'll recommend you 🔥" }
    ]},
    { name: 'Yacine D.', initial: 'Y', color: '#2b4f7a', via: 'Telegram', messages: [
      { who: 'them', text: 'Professional work from start to finish 👏' },
      { who: 'me', text: 'Thanks Yacine! It was a pleasure 🤝' },
      { who: 'them', text: 'The dashboard is super easy to use 🖥️' },
      { who: 'me', text: 'We built it to scale with your business 📈' },
      { who: 'them', text: 'The performance is excellent too ⚡' }
    ]},
    { name: 'Lina A.', initial: 'L', color: '#3a3a68', via: 'Email', messages: [
      { who: 'them', text: 'Great experience working with GM SOFT ✨' },
      { who: 'me', text: 'Thank you Lina! 🙏' },
      { who: 'them', text: 'The team understood our needs perfectly 🎯' },
      { who: 'me', text: "That's what we always try to do first 💡" },
      { who: 'them', text: 'Delivered a solid product. Highly recommended 🌟' }
    ]}
  ];

  const platformColors = {
    'WhatsApp': '#3fce6a',
    'Instagram DM': '#e05a86',
    'Telegram': '#3ea8e0',
    'Email': '#8b7bf0'
  };

  /* Mobile avatar chips strip, built from the same conversations data */
  const chips = document.createElement('div');
  chips.className = 'gm-msg-chips';
  chips.setAttribute('role', 'group');
  conversations.forEach(function (c, i) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'gm-msg-chip' + (i === 0 ? ' active' : '');
    chip.setAttribute('data-msg', i);
    chip.setAttribute('aria-label', c.name);
    chip.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');

    const wrap = document.createElement('span');
    wrap.className = 'gm-msg-chip-avatar-wrap';
    wrap.setAttribute('aria-hidden', 'true');

    const ring = document.createElement('span');
    ring.className = 'gm-msg-chip-ring';

    const av = document.createElement('span');
    av.className = 'gm-msg-chip-avatar';
    av.style.background = c.color;
    av.textContent = c.initial;

    const dot = document.createElement('span');
    dot.className = 'gm-msg-chip-dot';
    dot.style.background = platformColors[c.via] || '#10b981';

    wrap.appendChild(ring);
    wrap.appendChild(av);
    wrap.appendChild(dot);

    const nm = document.createElement('span');
    nm.className = 'gm-msg-chip-name';
    nm.textContent = c.name;

    chip.appendChild(wrap);
    chip.appendChild(nm);
    chips.appendChild(chip);
  });

  const threadEl = document.querySelector('.gm-msg-thread');
  if (threadEl && threadEl.parentNode) threadEl.parentNode.insertBefore(chips, threadEl);

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let autoplayOn = true;
  let gen = 0;
  let current = 0;

  function setHead(c) {
    avatar.textContent = c.initial;
    avatar.style.background = c.color;
    nameEl.textContent = c.name;
    subEl.textContent = T.via + c.via;
  }

  function highlight(idx) {
    list.querySelectorAll('.gm-msg-item').forEach((el, i) => el.classList.toggle('active', i === idx));
    const chipEls = chips.querySelectorAll('.gm-msg-chip');
    chipEls.forEach((el, i) => {
      el.classList.toggle('active', i === idx);
      el.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
    });
    centerChip(chipEls[idx]);
  }

  function centerChip(chip) {
    if (!chip || chips.scrollWidth <= chips.clientWidth) return;
    const stripRect = chips.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const delta = (chipRect.left + chipRect.width / 2) - (stripRect.left + stripRect.width / 2);
    if (Math.abs(delta) > 4) chips.scrollBy({ left: delta, behavior: 'smooth' });
  }

  function updateBadge() {
    if (!badge) return;
    if (autoplayOn) {
      badge.innerHTML = '<span class="gm-msg-live-dot"></span> ' + T.auto;
      badge.classList.remove('manual');
    } else {
      badge.innerHTML = '<i class="fa-solid fa-hand-pointer"></i> ' + T.manual;
      badge.classList.add('manual');
    }
  }

  async function sendBubble(who, text, g) {
    if (g !== gen) return false;
    if (who === 'me') {
      input.value = '';
      input.classList.add('typing-sim');
      for (const ch of text) {
        if (g !== gen) { input.value = ''; input.classList.remove('typing-sim'); return false; }
        input.value += ch;
        await sleep(16 + Math.random() * 26);
      }
      await sleep(380);
      if (g !== gen) { input.value = ''; input.classList.remove('typing-sim'); return false; }
      sendBtn.classList.add('sending');
      await sleep(170);
      input.value = '';
      input.classList.remove('typing-sim');
      sendBtn.classList.remove('sending');
    } else {
      const typing = document.createElement('div');
      typing.className = 'gm-typing';
      typing.innerHTML = '<span></span><span></span><span></span>';
      body.appendChild(typing);
      body.scrollTop = body.scrollHeight;
      await sleep(800 + Math.random() * 400);
      if (g !== gen) { typing.remove(); return false; }
      typing.remove();
    }
    if (g !== gen) return false;
    const b = document.createElement('div');
    b.className = 'gm-msg-bubble ' + who;
    b.textContent = text;
    b.style.opacity = '0';
    b.style.transition = 'opacity .25s ease';
    body.appendChild(b);
    body.scrollTop = body.scrollHeight;
    requestAnimationFrame(() => { b.style.opacity = '1'; });
    return true;
  }

  async function play(idx, g) {
    if (g !== gen) return;
    current = idx;
    const c = conversations[idx];
    highlight(idx);
    setHead(c);
    body.innerHTML = '';
    input.value = '';
    for (const m of c.messages) {
      if (g !== gen) return;
      const ok = await sendBubble(m.who, m.text, g);
      if (!ok) return;
      await sleep(700);
    }
    if (g !== gen) return;
    await sleep(2800);
    if (g !== gen || !autoplayOn) return;
    play((idx + 1) % conversations.length, g);
  }

  function start(from) {
    autoplayOn = true;
    gen++;
    updateBadge();
    play(from, gen);
  }

  list.addEventListener('click', function (e) {
    const item = e.target.closest('.gm-msg-item');
    if (!item) return;
    const idx = Number(item.getAttribute('data-msg'));
    if (Number.isNaN(idx)) return;
    start(idx);
  });

  chips.addEventListener('click', function (e) {
    const chip = e.target.closest('.gm-msg-chip');
    if (!chip) return;
    const idx = Number(chip.getAttribute('data-msg'));
    if (Number.isNaN(idx)) return;
    start(idx);
  });

  function manualSend() {
    const text = input.value.trim();
    if (!text) return;
    autoplayOn = false;
    gen++;
    updateBadge();
    const b = document.createElement('div');
    b.className = 'gm-msg-bubble me';
    b.textContent = text;
    body.appendChild(b);
    input.value = '';
    body.scrollTop = body.scrollHeight;
    const typing = document.createElement('div');
    typing.className = 'gm-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
    setTimeout(function () {
      typing.remove();
      const reply = document.createElement('div');
      reply.className = 'gm-msg-bubble them';
      reply.textContent = T.replies[Math.floor(Math.random() * T.replies.length)];
      body.appendChild(reply);
      body.scrollTop = body.scrollHeight;
    }, 1200);
  }

  if (sendBtn) sendBtn.addEventListener('click', manualSend);
  if (input) {
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        manualSend();
      }
    });
  }

  if (badge) {
    badge.addEventListener('click', function () {
      if (!autoplayOn) start(current);
    });
  }

  function updateClock() {
    if (!clockEl) return;
    const d = new Date();
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12; if (h === 0) h = 12;
    clockEl.textContent = h + ':' + m + ' ' + ampm;
  }
  updateClock();
  setInterval(updateClock, 15000);

  start(0);
})();
