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
      'coverage-label': film.coverageLabel || 'Checkpoint coverage',
      'coverage-value': film.coverage || '',
      'reading-heading': 'Film analysis',
      'themes-heading': 'Explore this reading',
      'themes-intro': 'Choose a focus to see how it shapes my interpretation.',
      'themes-limit': 'This is my interpretation of a fictional scene. The details of the birth scene still need to be checked against the full film.',
      'themes-sources': 'See sources and limits',
      'embodied-heading': 'The body as an archive',
      'embodied-reading': film.embodied || '',
      'checkpoints-heading': 'Checkpoints in the archive',
      'sources-heading': 'Sources and limits',
      'sources-note': film.sourcesNote || '',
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
      'coverage-label': film.coverageLabelAr || 'تغطية الحواجز',
      'coverage-value': film.coverageAr || '',
      'reading-heading': 'التحليل البصري',
      'themes-heading': 'استكشف هذه القراءة',
      'themes-intro': 'اختر جانباً لترى كيف يشكّل تفسيري.',
      'themes-limit': 'هذه قراءتي لمشهد متخيّل. لا تزال تفاصيل مشهد الولادة بحاجة إلى مراجعة بمقارنتها بالفيلم الكامل.',
      'themes-sources': 'راجع المصادر وحدودها',
      'embodied-heading': 'الجسد كأرشيف',
      'embodied-reading': film.embodiedAr || '',
      'checkpoints-heading': 'الحواجز في الأرشيف',
      'sources-heading': 'المصادر وحدودها',
      'sources-note': film.sourcesNoteAr || '',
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
  const embodied = document.getElementById('film-embodied');
  embodied.hidden = !film.embodied;
  if (film.readingThemes && film.readingThemes.length) {
    const choices = document.getElementById('theme-choices');
    const results = document.getElementById('theme-results');
    const buttons = [];
    const panels = [];
    film.readingThemes.forEach((theme, index) => {
      const labelKey = `theme-${index}-label`;
      const textKey = `theme-${index}-text`;
      window.PAGE_T.en[labelKey] = theme.label;
      window.PAGE_T.ar[labelKey] = theme.labelAr;
      window.PAGE_T.en[textKey] = theme.text;
      window.PAGE_T.ar[textKey] = theme.textAr;
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.t = labelKey;
      button.textContent = theme.label;
      button.setAttribute('aria-controls', `theme-panel-${index}`);
      const panel = document.createElement('div');
      panel.className = 'theme-panel';
      panel.id = `theme-panel-${index}`;
      const heading = document.createElement('h4');
      heading.dataset.t = labelKey;
      heading.textContent = theme.label;
      const text = document.createElement('p');
      text.dataset.t = textKey;
      text.textContent = theme.text;
      panel.append(heading, text);
      choices.appendChild(button);
      results.appendChild(panel);
      buttons.push(button);
      panels.push(panel);
      button.addEventListener('click', () => {
        buttons.forEach((choice, choiceIndex) => {
          choice.setAttribute('aria-pressed', String(choiceIndex === index));
          panels[choiceIndex].hidden = choiceIndex !== index;
        });
      });
    });
    buttons[0].click();
    document.getElementById('film-themes').hidden = false;
  }
  function appendResearchNote(parent, note, key) {
    const details = document.createElement('details');
    details.className = 'research-note';
    const summary = document.createElement('summary');
    summary.dataset.t = `${key}-label`;
    summary.textContent = note.label;
    const text = document.createElement('p');
    text.dataset.t = `${key}-text`;
    text.textContent = note.text;
    window.PAGE_T.en[`${key}-label`] = note.label;
    window.PAGE_T.ar[`${key}-label`] = note.labelAr;
    window.PAGE_T.en[`${key}-text`] = note.text;
    window.PAGE_T.ar[`${key}-text`] = note.textAr;
    details.append(summary, text);
    if (note.sourceIndex !== undefined) {
      const source = film.sources[note.sourceIndex];
      const link = document.createElement('a');
      link.href = source.url || `#film-source-${note.sourceIndex}`;
      link.dataset.t = `${key}-link`;
      link.textContent = note.link;
      window.PAGE_T.en[`${key}-link`] = note.link;
      window.PAGE_T.ar[`${key}-link`] = note.linkAr;
      const linkParagraph = document.createElement('p');
      linkParagraph.appendChild(link);
      details.appendChild(linkParagraph);
    }
    parent.appendChild(details);
  }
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
    if (film.readingNotes && film.readingNotes[index]) {
      appendResearchNote(reading, film.readingNotes[index], `reading-note-${index}`);
    }
  });
  if (film.embodiedNote) appendResearchNote(embodied, film.embodiedNote, 'embodied-note');

  if (film.checkpoints && film.checkpoints.length) {
    const list = document.getElementById('checkpoint-list');
    film.checkpoints.forEach(name => {
      const item = document.createElement('li');
      item.textContent = name;
      list.appendChild(item);
    });
    document.getElementById('film-checkpoints').hidden = false;
  }
  if (film.sources && film.sources.length) {
    const list = document.getElementById('film-sources-list');
    film.sources.forEach((source, index) => {
      const item = document.createElement('li');
      item.id = `film-source-${index}`;
      const citation = document.createElement(source.url ? 'a' : 'span');
      if (source.url) citation.href = source.url;
      citation.lang = 'en';
      citation.dir = 'ltr';
      citation.textContent = source.title;
      item.appendChild(citation);
      list.appendChild(item);
    });
    document.getElementById('film-sources').hidden = false;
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
