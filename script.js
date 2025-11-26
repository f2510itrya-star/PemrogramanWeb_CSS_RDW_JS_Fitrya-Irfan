// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Mode toggle
  const modeToggle = document.getElementById('modeToggle');
  const body = document.body;
  // initialize from localStorage if available
  const savedMode = localStorage.getItem('pw_mode'); // "tidy" or "berantakan"
  if (savedMode === 'berantakan') {
    body.classList.remove('tidy');
    body.classList.add('berantakan');
    modeToggle.textContent = 'Mode: Berantakan';
  }

  modeToggle && modeToggle.addEventListener('click', () => {
    if (body.classList.contains('tidy')) {
      body.classList.remove('tidy');
      body.classList.add('berantakan');
      modeToggle.textContent = 'Mode: Berantakan';
      localStorage.setItem('pw_mode','berantakan');
    } else {
      body.classList.remove('berantakan');
      body.classList.add('tidy');
      modeToggle.textContent = 'Mode: Rapi';
      localStorage.setItem('pw_mode','tidy');
    }
  });

  // Title interactions (confirm hide/show)
  const titles = document.querySelectorAll('.title-btn');
  titles.forEach(btn => {
    btn.addEventListener('click', () => {
      const explanation = btn.parentElement.querySelector('.explanation');
      const isHidden = explanation.style.display === 'none';
      // Ask user
      const question = isHidden ?
        'Apakah Anda ingin menampilkan penjelasan ini?' :
        'Apakah Anda ingin menyembunyikan penjelasan ini?';
      if (confirm(question)) {
        if (isHidden) {
          explanation.style.display = '';
        } else {
          explanation.style.display = 'none';
        }
      }
    });
  });

  // Tampilkan Gambar button -> buka images.html (jika ada)
  const showImages = document.getElementById('showImages');
  if (showImages) {
    showImages.addEventListener('click', () => {
      // simpan mode supaya halaman gambar mengikuti
      const mode = body.classList.contains('berantakan') ? 'berantakan' : 'tidy';
      localStorage.setItem('pw_mode', mode);
      window.location.href = 'images.html';
    });
  }

  // On load, if on images.html, apply saved mode
  // (this file is also loaded on images.html because linked)
  const saved = localStorage.getItem('pw_mode');
  if (saved === 'berantakan') {
    body.classList.remove('tidy');
    body.classList.add('berantakan');
    const mt = document.getElementById('modeToggle');
    if (mt) mt.textContent = 'Mode: Berantakan';
  }

});