// Mobile navigation toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  // Close the menu after tapping a link
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Current year in the footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Tech Talk sharing: LinkedIn share links and copyable captions
document.querySelectorAll('.js-linkedin-share').forEach((a) => {
  if (location.protocol.startsWith('http')) {
    a.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(location.href.split('#')[0]);
  }
});

document.querySelectorAll('.js-copy-caption').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const caption = btn.closest('.poster-body').querySelector('[data-caption]');
    try {
      await navigator.clipboard.writeText(caption.textContent.trim());
      btn.textContent = 'Copied!';
    } catch (e) {
      btn.textContent = 'Copy manually';
      window.getSelection().selectAllChildren(caption);
    }
    setTimeout(() => { btn.textContent = 'Copy caption'; }, 2500);
  });
});
