/* Without JavaScript the navigation remains visible and the photo links open normally. */
(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  if (!header) return;
  var toggle = header.querySelector('.menu-toggle');
  var navigation = document.getElementById('site-navigation');
  if (!toggle || !navigation) return;
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    navigation.classList.toggle('is-open', open);
  }
  toggle.hidden = false;
  header.classList.add('menu-ready');
  toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
  navigation.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', function (event) {
    if (!header.contains(event.target)) setOpen(false);
  });
}());

/* Het mobiele menu en de fotovergroting werken zonder externe bibliotheken. */
(function () {
  'use strict';
  var viewer = document.querySelector('.lightbox');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  var links = Array.prototype.slice.call(document.querySelectorAll('.photo-link'));
  var image = viewer.querySelector('.lightbox-image');
  var caption = document.getElementById('lightbox-caption');
  var count = document.getElementById('lightbox-count');
  var current = 0;
  var opener = null;

  function showPhoto(index) {
    current = (index + links.length) % links.length;
    var link = links[current];
    image.src = link.getAttribute('href');
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.parentElement.querySelector('figcaption span').textContent;
    count.textContent = (current + 1) + ' / ' + links.length;
  }

  links.forEach(function (link, index) {
    link.addEventListener('click', function (event) {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(index);
      viewer.showModal();
      document.body.classList.add('lightbox-open');
    });
  });
  viewer.querySelector('.lightbox-close').addEventListener('click', function () { viewer.close(); });
  viewer.querySelector('.lightbox-prev').addEventListener('click', function () { showPhoto(current - 1); });
  viewer.querySelector('.lightbox-next').addEventListener('click', function () { showPhoto(current + 1); });
  viewer.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('click', function (event) {
    var rect = viewer.getBoundingClientRect();
    if (event.target === viewer && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) viewer.close();
  });
  viewer.addEventListener('close', function () {
    document.body.classList.remove('lightbox-open');
    image.removeAttribute('src');
    if (opener) opener.focus({ preventScroll: true });
  });
}());
