(() => {
  const box = document.querySelector('.note-share');
  if (!box) return;
  const title = document.querySelector('.story h1').textContent.trim();
  const url = document.querySelector('link[rel="canonical"]').href;
  const link = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const actions = box.querySelector('.share-actions');
  const status = box.querySelector('[role=status]');
  const manual = box.querySelector('input');
  manual.value = url;
  const links = [
    ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + link],
    ['WhatsApp', 'https://wa.me/?text=' + text + '%20' + link],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + link],
    ['X', 'https://twitter.com/intent/tweet?text=' + text + '&url=' + link],
    ['Email', 'mailto:?subject=' + text + '&body=' + text + '%0D%0A%0D%0A' + link]
  ];
  for (const [label, href] of links) {
    const a = document.createElement('a');
    a.textContent = label;
    a.href = href;
    if (href.startsWith('https:')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    actions.append(a);
  }
  function button(label, fn) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', fn);
    actions.append(b);
  }
  button('Copy link', async () => {
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copied.';
    } catch {
      manual.hidden = false;
      manual.focus();
      manual.select();
      status.textContent = 'Copy the selected link.';
    }
  });
  if (navigator.share) button('More apps…', async () => {
    try { await navigator.share({title, url}); }
    catch (err) {
      if (err.name !== 'AbortError') status.textContent = 'Choose a service above or copy the link.';
    }
  });
  box.hidden = false;
  box.addEventListener('toggle', () => {
    status.textContent = '';
    manual.hidden = true;
  });
  document.addEventListener('click', e => {
    if (!box.contains(e.target)) box.open = false;
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      box.open = false;
      box.querySelector('summary').focus();
    }
  });
})();
