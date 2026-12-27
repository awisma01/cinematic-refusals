(function () {
  const id = new URLSearchParams(location.search).get('film');
  const film = id && Object.hasOwn(window.FILM_CATALOG, id) ? window.FILM_CATALOG[id] : null;
  const status = document.getElementById('film-status');

  if (!film) {
    status.textContent = 'Film not found.';
    document.getElementById('film-not-found').hidden = false;
    return;
  }
  if (id === 'film_4') {
    location.replace(film.url);
    return;
  }

  window.PAGE_T = {
    en: {
      'film-eyebrow': `Film archive · ${film.year}`,
      'film-title': film.title,
      'image-caption': `Film image · ${film.title} (${film.year})`,
      'details-heading': 'Film details',
      'director-label': 'Director',
      'year-label': 'Year',
      'coverage-label': 'Checkpoint coverage',
      'coverage-value': film.coverage || '',
      'reading-heading': 'Film analysis',
      'embodied-heading': 'The body as an archive',
      'embodied-reading': film.embodied || '',
      'checkpoints-heading': 'Checkpoints in the archive',
      'excerpt-heading': 'Film excerpt',
      'excerpt-note': 'This short excerpt is included for visual analysis and research, not as a full-length film.',
      'analysis-link': 'Back to Visual Analysis',
      'map-link': 'Explore the Map'
    },
    ar: {
      'film-eyebrow': `أرشيف الأفلام · ${film.year}`,
      'film-title': film.titleAr || film.title,
      'image-caption': `صورة الفيلم · ${film.titleAr || film.title} (${film.year})`,
      'details-heading': 'تفاصيل الفيلم',
      'director-label': 'المخرجة',
      'year-label': 'السنة',
      'coverage-label': 'تغطية الحواجز',
      'coverage-value': film.coverageAr || '',
      'reading-heading': 'التحليل البصري',
      'embodied-heading': 'الجسد كأرشيف',
      'embodied-reading': film.embodiedAr || '',
      'checkpoints-heading': 'الحواجز في الأرشيف',
      'excerpt-heading': 'مقطع من الفيلم',
      'excerpt-note': 'هذا المقطع القصير للتحليل البصري والبحث، وليس الفيلم الكامل.',
      'analysis-link': 'العودة إلى التحليل البصري',
      'map-link': 'استكشف الخريطة'
    }
  };

  document.getElementById('film-director').textContent = film.director;
  document.getElementById('film-year').textContent = film.year;
  document.getElementById('coverage-row').hidden = !film.coverage;

  if (film.image) {
    const poster = document.getElementById('film-poster');
    poster.src = film.image;
    document.getElementById('film-image').hidden = false;
    document.addEventListener('langchange', event => {
      poster.alt = event.detail.isAr ? `صورة من ${film.titleAr || film.title}` : `Image for ${film.title}`;
    });
  }

  const reading = document.getElementById('film-reading');
  document.getElementById('film-embodied').hidden = !film.embodied;
  if (film.note) {
    const note = document.createElement('p');
    note.lang = 'en';
    note.textContent = film.note;
    reading.appendChild(note);
  }
  const paragraphs = film.reading || ['Analysis coming soon.'];
  const paragraphsAr = film.readingAr || ['التحليل قادم قريباً'];
  paragraphs.forEach((text, index) => {
    const key = `film-reading-${index}`;
    window.PAGE_T.en[key] = text;
    window.PAGE_T.ar[key] = paragraphsAr[index] || '';
    const paragraph = document.createElement('p');
    paragraph.dataset.t = key;
    paragraph.textContent = text;
    reading.appendChild(paragraph);
  });

  if (film.checkpoints && film.checkpoints.length) {
    const list = document.getElementById('checkpoint-list');
    film.checkpoints.forEach(name => {
      const item = document.createElement('li');
      item.textContent = name;
      list.appendChild(item);
    });
    document.getElementById('film-checkpoints').hidden = false;
  }
  if (film.video) {
    const video = document.getElementById('film-video');
    video.src = film.video;
    video.poster = film.image;
    document.getElementById('film-excerpt').hidden = false;
  }

  document.addEventListener('langchange', event => {
    document.title = `${event.detail.isAr ? film.titleAr || film.title : film.title} - Cinematic Counter-Cartographies`;
  });
  status.hidden = true;
  document.getElementById('film-content').hidden = false;
}());
