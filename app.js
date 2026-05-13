import { benefits, testimonials } from './data.js';

const renderBenefits = () => {
  const grid = document.getElementById('benefitsGrid');
  grid.innerHTML = benefits.map((b, i) => `
    <div class="benefit-card" data-aos="fade-up" data-aos-delay="${i * 80}">
      <div class="benefit-icon">
        <i data-lucide="${b.icon}" class="w-6 h-6"></i>
      </div>
      <h3 class="text-xl font-bold mb-2">${b.title}</h3>
      <p class="text-slate-600 leading-relaxed">${b.desc}</p>
    </div>
  `).join('');
};

const renderTestimonials = () => {
  const grid = document.getElementById('testimonialsGrid');
  grid.innerHTML = testimonials.map((t, i) => `
    <div class="testimonial-card" data-aos="fade-up" data-aos-delay="${i * 100}">
      <div class="flex text-softyellow mb-5">
        ${'<i data-lucide="star" class="w-4 h-4 fill-current"></i>'.repeat(5)}
      </div>
      <p class="text-white/90 leading-relaxed mb-6 text-lg">"${t.text}"</p>
      <div class="flex items-center gap-3 pt-5 border-t border-white/10">
        <div class="w-11 h-11 rounded-full bg-gradient-to-br from-sky to-blue-500 flex items-center justify-center font-bold text-navy">${t.initial}</div>
        <div>
          <div class="font-semibold">${t.name}</div>
          <div class="text-sm text-white/50">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
};

const initNavbar = () => {
  const nav = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
};

const initMobileMenu = () => {
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  btn.addEventListener('click', () => menu.classList.toggle('hidden'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.add('hidden')));
};

const initForm = () => {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (!data.get('name') || !data.get('email')) return;
    status.classList.remove('hidden', 'bg-red-500/20', 'text-red-200');
    status.classList.add('bg-sky/20', 'text-sky');
    status.textContent = '¡Gracias! Te contactaremos a la brevedad.';
    form.reset();
    setTimeout(() => status.classList.add('hidden'), 5000);
  });
};

document.addEventListener('DOMContentLoaded', () => {
  renderBenefits();
  renderTestimonials();
  initNavbar();
  initMobileMenu();
  initForm();
  if (window.AOS) AOS.init({ duration: 800, once: true, offset: 50, easing: 'ease-out-cubic' });
  if (window.lucide) lucide.createIcons();
});
