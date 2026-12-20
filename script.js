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

// Tech Talk sharing: LinkedIn share link and copyable caption
const shareLink = document.getElementById('share-linkedin');
if (shareLink && location.protocol.startsWith('http')) {
  shareLink.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(location.href.split('#')[0]);
}

const copyBtn = document.getElementById('copy-caption');
const caption = document.getElementById('share-caption');
if (copyBtn && caption) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(caption.textContent.trim());
      copyBtn.textContent = 'Copied!';
    } catch (e) {
      copyBtn.textContent = 'Press Ctrl/Cmd+C to copy';
      window.getSelection().selectAllChildren(caption);
    }
    setTimeout(() => { copyBtn.textContent = 'Copy caption'; }, 2500);
  });
}
