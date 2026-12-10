/* app.js — Saaras Coffee House Google presence preview
   Single CONFIG block holds all facts. Everything else is example content. */
(function () {
  'use strict';

  /* ---------- CONFIG (single source of facts) ---------- */
  const CONFIG = {
    brand: { name: 'Saaras Coffee House', short: 'Saaras' },
    address: '58, T Nagar, Ramanathapuram, Coimbatore 641045',
    hours: 'Daily 6:15 AM – 9:30 PM',
    angle: ['Filter kaapi', 'Bun maska', 'Badham milk'],
    today: { rating: 4.0, reviews: 5, photos: 23, phone: null, website: null },
    contact: {
      phone: 'PLACEHOLDER', phoneTel: 'PLACEHOLDER',
      whatsapp: 'PLACEHOLDER', instagram: 'PLACEHOLDER',
      directionsUrl: 'PLACEHOLDER', mapsEmbed: 'PLACEHOLDER'
    },
    menu: [
      { name: 'Filter Kaapi', detail: '250 ml', price: '₹90*' },
      { name: 'Filter Kaapi', detail: '500 ml flask', price: '₹150*' },
      { name: 'Maska Bun', detail: '', price: '₹60*' },
      { name: 'Badham Milk', detail: '', price: '₹70*' },
      { name: 'Masala Maggi', detail: '', price: '₹100*' },
      { name: 'Paneer Sandwich', detail: '', price: '₹100*' }
    ],
    posts: [
      { tag: 'Offer', text: '"Morning regular? Bun maska + filter kaapi before 9 AM. Ask at the counter."', cta: 'Call now' },
      { tag: 'Signature', text: '"Filter kaapi, done the slow way — strong decoction, patient pour, every day 6:15 AM – 9:30 PM."', cta: 'Learn more' },
      { tag: 'Story', text: '"Why T Nagar\'s coffee stop? First kaapi at 6:15, last bun at 9:30 — this is where the neighbourhood starts its day."', cta: 'Visit us' },
      { tag: 'Behind counter', text: '"How we make badham milk: chilled milk, gentle sweetness, no shortcuts. Pairs perfectly with a warm bun maska."', cta: 'Call now' },
      { tag: 'Crowd', text: '"Quick bites for the Trichy Road crowd — Maggi, sandwiches, chai. In and out, no waiting."', cta: 'Directions' },
      { tag: 'Seasonal', text: '"[Festival] hours: 7 AM – 2 PM. Special chai and bun maska all day."', cta: 'Call now' }
    ],
    qa: [
      { q: 'Is the food vegetarian?', a: 'Yes — everything on our menu is vegetarian. [Confirm with owner]' },
      { q: 'Is there parking?', a: 'Street parking in front of the shop; two-wheeler parking available. [Confirm]' },
      { q: 'Do you have Wi-Fi?', a: 'Yes, free Wi-Fi for dine-in customers. [Confirm]' },
      { q: 'Is takeaway available?', a: 'Yes — takeaway and dine-in both. Call ahead to skip the wait.' },
      { q: 'Are you open on Sundays?', a: 'Yes, open every day 6:15 AM – 9:30 PM, including Sundays.' },
      { q: 'How much is a filter kaapi?', a: 'Filter kaapi from ₹90 (example price — counter price to confirm).' },
      { q: 'Do you accept UPI?', a: 'Yes — UPI, cards and cash accepted. [Confirm]' },
      { q: 'Is there seating for groups?', a: 'Small groups of 4–6 are comfortable. For larger groups, call ahead.' }
    ],
    reviewReply: {
      reviewer: 'Vicky S', stars: 1, when: '2 weeks ago',
      text: 'Service: 1',
      draft: 'We are truly sorry your experience fell short — that is not the standard we want. Please reach us at [phone] so we can understand what happened and make it right. Every review helps us improve.'
    },
    photos: ['Storefront', 'Kaapi pour', 'Interior', 'Bun maska', 'Badham milk', 'Counter']
  };

  /* ---------- I18N ---------- */
  const I18N = {
    en: {
      heroSub: 'Today your listing is missing a phone number and a website. Here is the same listing — and your future website — once every field, photo and post is in place.',
      sKicker: 'Step 1 · Search',
      sTitle: 'When someone searches "coffee shop Ramanathapuram"',
      mKicker: 'Step 2 · Maps',
      mTitle: 'Your full listing page, filled in',
      mSub: 'Tap the tabs — same structure as the real Maps panel.',
      aKicker: 'The 3-second test',
      aTitle: 'What a customer judges before they tap "Directions"',
      aSub: 'Ten factors, in the order they matter. Today vs after setup — profile completeness only, no invented stats.',
      aNote: "The lane nobody else owns: everyday neighbourhood filter-kaapi — bun maska — badham milk. Bistro & Co wins on polish, Velan Kaappi on review volume; Saras wins on being T Nagar's coffee stop.",
      oKicker: 'Step 3 · Behind the scenes',
      oTitle: 'What we manage every week — about 10 minutes of your time',
      oSub: 'No dashboards to learn, no fake numbers — we show you real insights monthly and you approve everything before it goes live.',
      cKicker: 'Step 4 · Content engine',
      cTitle: 'Ready-to-publish posts, answers & replies',
      postsH: '6 posts ready — week 1 calendar',
      qaH: '8 questions customers actually ask — answered',
      repH: 'The reply waiting to happen',
      wKicker: 'Step 5 · Your website',
      wTitle: 'Already built — same brand, same motion',
      wSub: 'Live preview of the real site: scroll-driven hero, signature chapters, menu, day timeline, gallery and map.',
      ofKicker: 'The offer',
      ofTitle: 'Free setup. Then we run it.',
      of1: 'Claim & verify your listing — we prepare, you click',
      of2: 'Every field, photo plan, menu, posts & Q&A filled',
      of3: 'Website already live — just needs your phone number',
      of4: 'Weekly posts + review replies, ~10 min of your time',
      ofPrice: '/ month management · placeholder',
      ofNote: 'No lock-in. Cancel anytime.',
      apKicker: 'Step 7 · Applied',
      apTitle: 'The GBP checklist, applied to this listing',
      apSub: 'Every item from the one-page checklist, ticked off against the preview above. Real listing untouched.',
      apNote: 'Phone, website, prices and photos are placeholders until the owner fills CONFIG. Verification is the only step the owner must do themselves.'
    },
    ta: {
      heroSub: 'இன்று உங்கள் பட்டியலில் தொலைபேசி எண் மற்றும் இணையதளம் இல்லை. ஒவ்வொரு புலம், புகைப்படம், இடுகையும் நிரப்பப்பட்ட பின் அதே பட்டியல் இப்படி இருக்கும்.',
      sKicker: 'படி 1 · தேடல்',
      sTitle: '"காபி கடை ராமநாதபுரம்" என்று யாராவது தேடும்போது',
      mKicker: 'படி 2 · வரைபடம்',
      mTitle: 'நிரப்பப்பட்ட உங்கள் முழு பட்டியல் பக்கம்',
      mSub: 'தாவல்களைத் தட்டுங்கள் — உண்மையான Maps பேனலைப் போலவே.',
      aKicker: '3-வினாடி சோதனை',
      aTitle: '"Directions"-ஐத் தட்டுவதற்கு முன் வாடிக்கையாளர் பார்ப்பது',
      aSub: 'முக்கியமான வரிசையில் பத்து காரணிகள். இன்று vs அமைப்புக்குப் பின் — சுயவிவர முழுமை மட்டுமே, போலி எண்கள் இல்லை.',
      aNote: 'Yaarum assume pannadha angle: daily filter kaapi, bun maska, badham milk — “T Nagar-oda coffee stop”. Bistro & Co polish-la, Velan Kaappi reviews-la best; Saras-ku idhu than spot.',
      oKicker: 'படி 3 · பின்னணி',
      oTitle: 'ஒவ்வொரு வாரமும் நாங்கள் நிர்வகிப்பது — உங்கள் 10 நிமிடம்',
      oSub: 'கற்றுக்கொள்ள டாஷ்போர்டுகள் இல்லை, போலியான எண்கள் இல்லை — உண்மையான பார்வைகளை மாதம் தோறும் காட்டுகிறோம், நீங்கள் ஒப்புதல் தருவீர்கள்.',
      cKicker: 'படி 4 · உள்ளடக்க இயந்திரம்',
      cTitle: 'வெளியிட தயாரான இடுகைகள், பதில்கள்',
      postsH: '6 இடுகைகள் தயார் — 1-ஆம் வார அட்டவணை',
      qaH: 'வாடிக்கையாளர்கள் கேட்கும் 8 கேள்விகள் — பதில்கள்',
      repH: 'ஏற்கனவே காத்திருக்கும் பதில்',
      wKicker: 'படி 5 · உங்கள் இணையதளம்',
      wTitle: 'ஏற்கனவே கட்டப்பட்டது — அதே பிராண்ட், அதே அசைவு',
      wSub: 'உண்மையான தளத்தின் நேரடி முன்னோட்டம்: ஸ்க்ரோல் ஹீரோ, கையொப்ப அத்தியாயங்கள், மெனு, நாள் காலவரிசை, கேலரி, வரைபடம்.',
      ofKicker: 'சலுகை',
      ofTitle: 'இலவச அமைப்பு. பின் நாங்கள் இயக்குகிறோம்.',
      of1: 'உங்கள் பட்டியலைக் கோரி சரிபார்க்கிறோம் — நாங்கள் தயாரிக்கிறோம், நீங்கள் கிளிக் செய்கிறீர்கள்',
      of2: 'ஒவ்வொரு புலம், புகைப்பட திட்டம், மெனு, இடுகைகள், கே&ஏ நிரப்பப்படும்',
      of3: 'இணையதளம் ஏற்கனவே நேரலையில் — உங்கள் தொலைபேசி எண் மட்டும் தேவை',
      of4: 'வாராந்திர இடுகைகள் + மதிப்பாய்வு பதில்கள், ~10 நிமிடம்',
      ofPrice: '/ மாத நிர்வாகம் · மாதிரி விலை',
      ofNote: 'பூட்டு இல்லை. எப்போது வேண்டுமானாலும் ரத்து செய்யலாம்.',
      apKicker: 'படி 7 · பயன்படுத்தப்பட்டது',
      apTitle: 'இந்த பட்டியலுக்கு GBP சரிபார்ப்பு பயன்படுத்தப்பட்டது',
      apSub: 'ஒரு பக்க சரிபார்ப்பு பட்டியலில் உள்ள ஒவ்வொரு உருப்படியும் மேலே உள்ள முன்னோட்டத்துடன் ஒப்பிடப்பட்டது. உண்மையான பட்டியல் தொடப்படவில்லை.',
      apNote: 'CONFIG ஐ உரிமையாளர் நிரப்பும் வரை தொலைபேசி, இணையதளம், விலைகள், புகைப்படங்கள் மாதிரிகளாக இருக்கும். சரிபார்ப்பு மட்டுமே உரிமையாளர் செய்ய வேண்டிய படி.'
    }
  };

  let lang = 'en';

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }

  function applyLang() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    const btn = document.getElementById('langBtn');
    if (btn) btn.textContent = lang === 'en' ? 'தமிழ்' : 'English';
  }

  /* ---------- Maps tabs ---------- */
  function initTabs() {
    const tabs = document.querySelectorAll('.mtab');
    const panes = document.querySelectorAll('.mpane');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const name = tab.getAttribute('data-tab');
        tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
        panes.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-pane') === name); });
      });
    });
  }

  /* ---------- Q&A render ---------- */
  function renderQA() {
    const list = document.getElementById('qaList');
    if (!list) return;
    list.innerHTML = '';
    CONFIG.qa.forEach(function (item) {
      const details = document.createElement('details');
      details.className = 'qa-item';
      const summary = document.createElement('summary');
      summary.textContent = item.q;
      const p = document.createElement('p');
      p.textContent = item.a;
      details.appendChild(summary);
      details.appendChild(p);
      list.appendChild(details);
    });
  }

  /* ---------- QR placeholder ---------- */
  function renderQR() {
    const box = document.getElementById('qrBox');
    if (!box) return;
    // Decorative QR-like grid (placeholder). Replace with real review-link QR.
    const cells = 11 * 11;
    let html = '';
    // deterministic pattern
    for (let i = 0; i < cells; i++) {
      const r = Math.floor(i / 11), c = i % 11;
      const on = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3) ||
        ((r * 7 + c * 13) % 5 === 0);
      html += '<i' + (on ? ' class="on"' : '') + '></i>';
    }
    box.innerHTML = html;
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const els = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Lang toggle ---------- */
  function initLang() {
    const btn = document.getElementById('langBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      lang = lang === 'en' ? 'ta' : 'en';
      document.documentElement.lang = lang === 'en' ? 'en' : 'ta';
      applyLang();
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    applyLang();
    initTabs();
    renderQA();
    renderQR();
    initReveal();
    initLang();
  });
})();
