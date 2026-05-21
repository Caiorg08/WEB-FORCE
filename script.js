function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

function setupWhatsappLinks() {
  const baseUrl = 'https://wa.me/5531991256120';
  const encodeText = (text) => encodeURIComponent(text.trim());

  document.querySelectorAll('a.whatsapp-link').forEach(link => {
    const message = link.dataset.whatsappMessage || 'Olá! Quero receber um orçamento e saber mais sobre seus serviços de site profissional.';
    link.href = `${baseUrl}?text=${encodeText(message)}`;
    link.addEventListener('click', (event) => {
      const current = event.currentTarget;
      const msg = current.dataset.whatsappMessage || 'Olá! Quero receber um orçamento e saber mais sobre seus serviços de site profissional.';
      current.href = `${baseUrl}?text=${encodeText(msg)}`;
    });
  });
}

// Animate elements on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.why-card, .step, .tipo-card, .plano-card, .depo-card, .sobre-num-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

setupWhatsappLinks();
