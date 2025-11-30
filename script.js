// translations (same structure as before, kept concise here)
const translations = {
  en: {
    pageTitle: "Axicweb - Innovate. Connect. Lead.",
    home: "Home",
    services: "Services",
    about: "About Us",
    contact: "Contact",
    switchLang: "العربية",
    contactBtn: "Contact",
    heroTitle: "Innovate. Connect. Lead.",
    heroSubtitle: "94% of businesses are desperately looking for AI help but have no idea where to start… AND… this is exactly how you can leverage the power of AI to cash in before this window closes…",
    learnMore: "Learn More",
    servicesTitle: "Our Services",
    service1: "AI Automation",
    service1Desc: "Streamline your processes with intelligent automation.",
    service2: "AI Agents",
    service2Desc: "Deploy smart AI agents for enhanced productivity.",
    service3: "Web Design",
    service3Desc: "Create stunning, modern websites tailored to your needs.",
    formTitle: "Tell Us About Your Business",
    question1: "What is your position?",
    question2: "What is your business type?",
    question3: "Do you have a background about AI?",
    question4: "What is the most time-consuming part of your daily operations?",
    question5: "What do you want to improve?",
    next: "Next",
    prev: "Previous",
    submit: "Submit",
    aboutTitle: "About Us",
    aboutText: "Axicweb is your smart gateway to a fully connected digital world. We transform your vision into reality with sleek modern web designs, innovative AI solutions, and automation tools that make your business smoother, faster, and more efficient. We create websites, systems, and digital experiences that blend clarity with high performance — all crafted just for you!",
    portfolioTitle: "Our Portfolio",
    portfolioText: "Check out our latest projects and success stories.",
    contactTitle: "Contact Us",
    email: "Email: axicweb@gmail.com",
    phone: "Phone: +968 9644 0298",
    whatsapp: "WhatsApp: +968 9644 0298",
    footer: "©️ 2025 Axicweb. All rights reserved.",
    placeholder_q2: "Enter your business type"
  },
  ar: {
    pageTitle: "أكسس ويب - ابتكر. اتصل. قد.",
    home: "الرئيسية",
    services: "الخدمات",
    about: "من نحن",
    contact: "اتصل بنا",
    switchLang: "English",
    contactBtn: "اتصال",
    heroTitle: "ابتكر. تواصل. قد.",
    heroSubtitle: "94٪ من الشركات تبحث يائسة عن مساعدة الذكاء الاصطناعي ولكن ليس لديها فكرة من أين تبدأ ... وهذا بالضبط كيف يمكنك الاستفادة من قوة الذكاء الاصطناعي لتحقيق الربح قبل إغلاق هذه النافذة ...",
    learnMore: "تعرّف أكثر",
    servicesTitle: "خدماتنا",
    service1: "أتمتة الذكاء الاصطناعي",
    service1Desc: "تبسيط عملياتك باستخدام الأتمتة الذكية.",
    service2: "وكلاء الذكاء الاصطناعي",
    service2Desc: "نشر وكلاء ذكاء اصطناعي أذكى لتعزيز الإنتاجية.",
    service3: "تصميم المواقع",
    service3Desc: "إنشاء مواقع ويب حديثة ومذهلة مصممة خصيصًا لاحتياجاتك.",
    formTitle: "أخبرنا عن عملك",
    question1: "ما هو منصبك؟",
    question2: "ما هو نوع عملك؟",
    question3: "هل لديك خلفية عن الذكاء الاصطناعي؟",
    question4: "ما هو الجزء الذي يستغرق وقتاً أطول في عملياتك اليومية؟",
    question5: "ماذا تريد أن تحسن؟",
    next: "التالي",
    prev: "السابق",
    submit: "إرسال",
    aboutTitle: "من نحن",
    aboutText: "أكسس ويب هي بوابتك الذكية إلى عالم رقمي متصل بالكامل. نحن نحول رؤيتك إلى واقع بتصاميم ويب حديثة وأنيقة، وحلول ذكاء اصطناعي مبتكرة، وأدوات أتمتة تجعل عملك أكثر سلاسة وسرعة وكفاءة. نحن ننشئ مواقع ويب وأنظمة وتجارب رقمية تمزج بين الوضوح والأداء العالي - كلها مصممة خصيصًا لك!",
    portfolioTitle: "أعمالنا",
    portfolioText: "شاهد أحدث مشاريعنا وقصص نجاحنا.",
    contactTitle: "اتصل بنا",
    email: "البريد الإلكتروني: axicweb@gmail.com",
    phone: "الهاتف: +968 9644 0298",
    whatsapp: "واتساب: +968 9644 0298",
    footer: "©️ 2025 أكسس ويب. جميع الحقوق محفوظة.",
    placeholder_q2: "أدخل نوع عملك"
  }
};

// language
let currentLang = localStorage.getItem('lang') || 'en';
function applyTranslations(lang) {
  const texts = translations[lang];
  if (!texts) return;
  document.querySelectorAll('[data-text]').forEach(el => {
    const key = el.getAttribute('data-text');
    if (texts[key]) el.textContent = texts[key];
  });
  document.querySelectorAll('[data-text-placeholder]').forEach(el => {
    const key = el.getAttribute('data-text-placeholder');
    if (texts[key]) el.placeholder = texts[key];
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  const tbtn = document.getElementById('lang-toggle');
  if (tbtn) tbtn.textContent = translations[lang].switchLang;
}
function toggleLanguage() {
  currentLang = (currentLang === 'en') ? 'ar' : 'en';
  localStorage.setItem('lang', currentLang);
  applyTranslations(currentLang);
}

// navigation & mobile
function setupNav() {
  const links = document.querySelectorAll('.nav-link');
  links.forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href');
      document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
      links.forEach(l => l.classList.remove('active'));
      a.classList.add('active');
      closeMobileMenu();
    });
  });

  window.addEventListener('scroll', () => {
    const fromTop = window.scrollY + 100;
    links.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (!section) return;
      if (section.offsetTop <= fromTop && (section.offsetTop + section.offsetHeight) > fromTop) {
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });
}

function setupHamburger() {
  const hb = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hb || !navLinks) return;
  hb.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hb.classList.toggle('open');
  });
}
function closeMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  const hb = document.getElementById('hamburger');
  if (navLinks.classList.contains('open')) navLinks.classList.remove('open');
  if (hb.classList.contains('open')) hb.classList.remove('open');
}

// form steps
function setupForm() {
  const steps = [...document.querySelectorAll('.form-step')];
  const nextBtns = [...document.querySelectorAll('.next-step')];
  const prevBtns = [...document.querySelectorAll('.prev-step')];
  const progress = document.querySelector('.progress');
  let current = 1;

  function show(step) {
    steps.forEach(s => s.classList.remove('active'));
    const el = document.querySelector(`.form-step[data-step="${step}"]`);
    if (el) el.classList.add('active');
    current = step;
    const pct = Math.round((current - 1) / (steps.length - 1) * 100);
    if (progress) progress.style.width = pct + '%';
    window.scrollTo({ top: document.querySelector('#form').offsetTop - 80, behavior: 'smooth' });
  }

  function validateStep(step) {
    if (step === 1) {
      const name = document.getElementById('name');
      const phone = document.getElementById('phone');
      const email = document.getElementById('email');
      if (!name.value.trim() || !phone.value.trim() || !email.value.trim()) {
        alert(currentLang === 'ar' ? 'الرجاء ملء الاسم، الهاتف، والبريد الإلكتروني.' : 'Please fill Name, Phone and Email.');
        return false;
      }
    }
    return true;
  }

  nextBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const next = parseInt(btn.getAttribute('data-next'));
      if (!validateStep(current)) return;
      show(next);
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const prev = parseInt(btn.getAttribute('data-prev'));
      show(prev);
    });
  });

  const submitButton = document.getElementById('submit-final');
  if (submitButton) {
    submitButton.addEventListener('click', () => {
      if (!validateStep(1)) return;
      document.getElementById('f_name').value = document.getElementById('name').value;
      document.getElementById('f_phone').value = document.getElementById('phone').value;
      document.getElementById('f_email').value = document.getElementById('email').value;

      document.getElementById('f_q1').value = document.querySelector('input[name="position"]:checked')?.value || 'N/A';
      document.getElementById('f_q2').value = document.getElementById('businessType')?.value || 'N/A';
      document.getElementById('f_q3').value = document.querySelector('input[name="aiBackground"]:checked')?.value || 'N/A';
      document.getElementById('f_q4').value = document.querySelector('input[name="timeConsuming"]:checked')?.value || 'N/A';
      document.getElementById('f_q5').value = document.querySelector('input[name="improvement"]:checked')?.value || 'N/A';

      document.getElementById('real-form').submit();
    });
  }

  show(1);
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations(currentLang);

  const tbtn = document.getElementById('lang-toggle');
  if (tbtn) tbtn.addEventListener('click', toggleLanguage);

  setupNav();
  setupHamburger();
  setupForm();

  document.addEventListener('click', (e) => {
    const nav = document.querySelector('.nav-links');
    const hb = document.getElementById('hamburger');
    if (!nav || !hb) return;
    if (!nav.contains(e.target) && !hb.contains(e.target)) {
      closeMobileMenu();
    }
  });
});