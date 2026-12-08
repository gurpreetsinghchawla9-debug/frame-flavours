
function toggleMenu() {
  const menu = document.querySelector('.nav-links');

  if (menu) {
    menu.classList.toggle('active');
  }
}

function book(packageName) {
  const phoneNumber = '916239750615';

  const message = `Hello Frame & Flavours!

I am interested in your ${packageName} package.

Please share more details.`;

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, '_blank');
}

// Close mobile menu after clicking a navigation link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links')?.classList.remove('active');
  });
});
