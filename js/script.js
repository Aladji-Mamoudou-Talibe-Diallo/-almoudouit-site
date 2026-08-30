// Année dynamique dans le footer
document.getElementById('year').textContent = new Date().getFullYear();

// Formulaire de contact -> ouvre WhatsApp avec le message pré-rempli
const waForm = document.getElementById('waForm');
const WHATSAPP_NUMBER = '221778278785'; // numéro à jour

if (waForm) {
  waForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nom = document.getElementById('waNom').value.trim();
    const besoin = document.getElementById('waMessage').value.trim();
    const texte = `Bonjour, je suis ${nom}. ${besoin}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texte)}`;
    window.open(url, '_blank', 'noopener');
  });
}

// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}