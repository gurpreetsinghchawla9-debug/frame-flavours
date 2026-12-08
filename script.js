
function toggleMenu() {
  const navigation = document.getElementById('navigation');

  if (navigation) {
    navigation.classList.toggle('active');
  }
}

function book(packageName) {
  const phoneNumber = '916239750615';

  const message =
    `Hello Frame & Flavours!\n\n` +
    `I am interested in your ${packageName} package.\n\n` +
    `Please share more details.`;

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, '_blank');
}

// Close mobile menu when a navigation link is clicked
document.querySelectorAll('#navigation a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navigation')?.classList.remove('active');
  });
});

// Close menu when Escape is pressed
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.getElementById('navigation')?.classList.remove('active');
  }
});

