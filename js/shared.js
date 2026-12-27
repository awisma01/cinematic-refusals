/* ═══════════════════════════════════════════════════════════════
   CINEMATIC COUNTER-CARTOGRAPHIES - SHARED JS  v2
   Include as the LAST <script src> at end of <body>.
   applyLang() is global so onclick= attrs work immediately.
   Language toggle is injected into the nav automatically.
   ═══════════════════════════════════════════════════════════════ */

/* ── NAV TRANSLATIONS ─────────────────────────────────────────── */
var NAV_T = {
  en: {
    'nav-home':'Home','nav-map':'Map','nav-archive':'Archive',
    'nav-checkpoints':'Checkpoints','nav-analysis':'Visual Analysis',
    'nav-surveillance':'Surveillance Space','nav-notmapped':"What's Not Mapped",
    'nav-glossary':'Glossary','nav-presentation':'Project Presentation','nav-about':'About',
    'nav-analysis-desc':'Film-by-film formal and spatial readings',
    'nav-surveillance-desc':'Five typologies of occupation beyond the checkpoint',
    'nav-notmapped-desc':'Omission, gaps, and the politics of refusal',
    'nav-glossary-desc':'Key terms and theoretical concepts',
    'nav-presentation-desc':'Ten-slide project showcase',
    'footer-privacy':'Privacy Policy','footer-terms':'Terms of Use',
    'brand':'Cinematic Counter\u2011Cartographies'
  },
  ar: {
    'nav-home':'\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629',
    'nav-map':'\u0627\u0644\u062e\u0631\u064a\u0637\u0629',
    'nav-archive':'\u0627\u0644\u0623\u0631\u0634\u064a\u0641',
    'nav-checkpoints':'\u0627\u0644\u062d\u0648\u0627\u062c\u0632',
    'nav-analysis':'\u0627\u0644\u062a\u062d\u0644\u064a\u0644 \u0627\u0644\u0628\u0635\u0631\u064a',
    'nav-surveillance':'\u0641\u0636\u0627\u0621 \u0627\u0644\u0645\u0631\u0627\u0642\u0628\u0629',
    'nav-notmapped':'\u0645\u0627 \u0644\u0645 \u064a\u064f\u0631\u0633\u064e\u0645',
    'nav-glossary':'\u0642\u0627\u0645\u0648\u0633 \u0627\u0644\u0645\u0635\u0637\u0644\u062d\u0627\u062a',
    'nav-presentation':'\u0639\u0631\u0636 \u0627\u0644\u0645\u0634\u0631\u0648\u0639',
    'nav-about':'\u0639\u0646 \u0627\u0644\u0645\u0634\u0631\u0648\u0639',
    'nav-analysis-desc':'\u0642\u0631\u0627\u0621\u0627\u062a \u0634\u0643\u0644\u064a\u0629 \u0648\u0645\u0643\u0627\u0646\u064a\u0629 \u0644\u0643\u0644 \u0641\u064a\u0644\u0645',
    'nav-surveillance-desc':'\u062e\u0645\u0633\u0629 \u0623\u0646\u0648\u0627\u0639 \u0645\u0646 \u0627\u0644\u0627\u062d\u062a\u0644\u0627\u0644 \u0645\u0627 \u0648\u0631\u0627\u0621 \u0627\u0644\u062d\u0627\u062c\u0632',
    'nav-notmapped-desc':'\u0627\u0644\u062d\u0632\u0641 \u0648\u0627\u0644\u062b\u063a\u0631\u0627\u062a \u0648\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u0631\u0641\u0636',
    'nav-glossary-desc':'\u0627\u0644\u0645\u0635\u0637\u0644\u062d\u0627\u062a \u0627\u0644\u0623\u0633\u0627\u0633\u064a\u0629 \u0648\u0627\u0644\u0645\u0641\u0627\u0647\u064a\u0645 \u0627\u0644\u0646\u0638\u0631\u064a\u0629',
    'nav-presentation-desc':'\u0639\u0631\u0636 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0641\u064a \u0639\u0634\u0631 \u0634\u0631\u0627\u0626\u062d',
    'footer-privacy':'\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629',
    'footer-terms':'\u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062a\u062e\u062f\u0627\u0645',
    'brand':'\u0627\u0644\u062e\u0631\u0627\u0626\u0637 \u0627\u0644\u0633\u064a\u0646\u0645\u0627\u0626\u064a\u0629 \u0627\u0644\u0645\u0636\u0627\u062f\u0629'
  }
};

function _getT(lang) {
  var base   = NAV_T[lang] || {};
  var page   = (window.PAGE_T && window.PAGE_T[lang]) || {};
  var legacy = (window._T    && window._T[lang])      || {};
  return Object.assign({}, base, legacy, page);
}

/* ── applyLang: GLOBAL so onclick= attrs on buttons work ─────── */
window.applyLang = function(lang) {
  var isAr = (lang === 'ar');
  var root = document.getElementById('htmlRoot') || document.documentElement;
  root.lang = lang;
  root.dir  = isAr ? 'rtl' : 'ltr';

  var t = _getT(lang);
  document.querySelectorAll('[data-t]').forEach(function(el) {
    var key = el.getAttribute('data-t');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  /* Style toggle buttons */
  var btnEN = document.getElementById('btnEN');
  var btnAR = document.getElementById('btnAR');
  if (btnEN && btnAR) {
    var on  = 'background:#e6a93a;color:#0a2321;';
    var off = 'background:transparent;color:rgba(232,245,240,0.42);';
    btnEN.style.cssText = (isAr ? off : on) + 'font-family:Oswald,sans-serif;font-size:0.72rem;letter-spacing:0.08em;font-weight:600;padding:0.3rem 0.65rem;border:none;cursor:pointer;transition:all 0.2s;';
    btnAR.style.cssText = (isAr ? on : off) + 'font-family:Amiri,serif;font-size:0.88rem;font-weight:600;padding:0.3rem 0.65rem;border:none;cursor:pointer;transition:all 0.2s;';
  }

  try { localStorage.setItem('ccc-lang', lang); } catch(e) {}
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang, isAr: isAr } }));
};

/* ── DOM READY ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {

  var currentPage = location.pathname.split('/').pop() || 'index.html';
  var archiveLinks = [
    ['analysis.html', 'nav-analysis', 'nav-analysis-desc'],
    ['surveillance-space.html', 'nav-surveillance', 'nav-surveillance-desc'],
    ['not-mapped.html', 'nav-notmapped', 'nav-notmapped-desc'],
    ['glossary.html', 'nav-glossary', 'nav-glossary-desc'],
    ['presentation.html', 'nav-presentation', 'nav-presentation-desc']
  ];
  var archiveActive = archiveLinks.some(function(item) { return item[0] === currentPage; }) || currentPage === 'present.html' || currentPage === 'film.html';
  var menu = document.querySelector('.topnav .menu');
  function navLink(href, key) {
    var active = currentPage === href;
    return '<a href="' + href + '" data-t="' + key + '"' +
      (active ? ' class="active" aria-current="page"' : '') + '>' + NAV_T.en[key] + '</a>';
  }
  if (menu) {
    menu.innerHTML = navLink('index.html', 'nav-home') + navLink('map.html', 'nav-map') +
      '<div class="nav-dropdown"><button type="button" class="nav-dropdown-trigger' +
      (archiveActive ? ' active' : '') + '" aria-haspopup="true" aria-expanded="false" aria-controls="archiveMenu">' +
      '<span data-t="nav-archive">Archive</span><span class="nav-dropdown-arrow" aria-hidden="true">▾</span></button>' +
      '<div class="nav-dropdown-menu" id="archiveMenu">' +
      archiveLinks.map(function(item) {
        return '<a href="' + item[0] + '" class="nav-dropdown-item"' +
          (currentPage === item[0] ? ' aria-current="page"' : '') +
          '><span class="nav-dropdown-item-title" data-t="' + item[1] + '">' + NAV_T.en[item[1]] +
          '</span><span class="nav-dropdown-item-desc" data-t="' + item[2] + '">' + NAV_T.en[item[2]] + '</span></a>';
      }).join('') + '</div></div>' + navLink('about.html', 'nav-about');
  }

  /* Build the map-style drawer + backdrop from the page's existing #mobileNav links */
  var srcLinks = document.querySelector('#mobileNav .mobile-nav-links');
  if (srcLinks) {
    srcLinks.innerHTML = navLink('index.html', 'nav-home') + navLink('map.html', 'nav-map') +
      '<span class="mobile-nav-section-label" data-t="nav-archive">Archive</span>' +
      archiveLinks.map(function(item) { return navLink(item[0], item[1]); }).join('') +
      navLink('about.html', 'nav-about');
    Array.prototype.slice.call(srcLinks.querySelectorAll('a')).slice(2, 7).forEach(function(link) {
      link.classList.add('archive-item');
    });
  }
  if (srcLinks && !document.getElementById('mobileNavDrawer')) {
    var backdrop = document.createElement('div');
    backdrop.id = 'mobileNavBackdrop';
    backdrop.className = 'mobile-nav-backdrop';
    var drawer = document.createElement('nav');
    drawer.id = 'mobileNavDrawer';
    drawer.className = 'mobile-nav-drawer';
    drawer.setAttribute('aria-label', 'Mobile navigation');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.inert = true;
    drawer.innerHTML = srcLinks.innerHTML;
    drawer.querySelectorAll('.archive-item').forEach(function(a) {
      a.classList.remove('archive-item');
      a.classList.add('mobile-nav-sub');
    });
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
  }

  /* ----------------------------------------------------------
     Inject the EN/ع toggle INTO the nav bar, right before the
     hamburger button. Works on every page automatically.
     ---------------------------------------------------------- */
  var navEl = document.querySelector('.topnav');
  if (navEl && !document.getElementById('btnEN')) {
    var wrap = document.createElement('div');
    wrap.setAttribute('dir', 'ltr');
    wrap.className = 'lang-toggle';
    wrap.style.cssText = [
      'display:flex','align-items:center',
      'background:rgba(255,255,255,0.07)',
      'border:1px solid rgba(111,231,193,0.2)',
      'border-radius:7px','overflow:hidden',
      'flex-shrink:0','margin-left:0.4rem'
    ].join(';');
    /* Buttons - onclick calls the global applyLang */
    wrap.innerHTML =
      '<button id="btnEN" onclick="applyLang(\'en\')" ' +
        'style="font-family:Oswald,sans-serif;font-size:0.72rem;letter-spacing:0.08em;' +
        'font-weight:600;padding:0.3rem 0.65rem;border:none;cursor:pointer;' +
        'background:#e6a93a;color:#0a2321;transition:all 0.2s;">EN</button>' +
      '<button id="btnAR" onclick="applyLang(\'ar\')" ' +
        'style="font-family:Amiri,serif;font-size:0.88rem;font-weight:600;' +
        'padding:0.3rem 0.65rem;border:none;cursor:pointer;' +
        'background:transparent;color:rgba(232,245,240,0.42);transition:all 0.2s;">&#1593;</button>';

    var hamburger = document.getElementById('navHamburger');
    if (hamburger) navEl.insertBefore(wrap, hamburger);
    else           navEl.appendChild(wrap);
  }

  /* Single translate button shown on mobile (see mobile.css) */
  if (!document.getElementById('translateBtn')) {
    var tb = document.createElement('button');
    tb.id = 'translateBtn';
    tb.className = 'translate-btn';
    tb.textContent = '\u0639\u0631\u0628\u064a / EN';
    tb.addEventListener('click', function() {
      applyLang(document.documentElement.lang === 'ar' ? 'en' : 'ar');
    });
    document.body.appendChild(tb);
  }

  /* Remove any old standalone #langToggle divs left over from old pages */
  var old = document.getElementById('langToggle');
  if (old) old.remove();

  /* Restore saved language preference */
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('ccc-lang') || 'en'; } catch(e) {}
  applyLang(savedLang);

  /* ── NAV DROPDOWN ─────────────────────────────────────────── */
  var trigger  = document.querySelector('.nav-dropdown-trigger');
  var dropdown = document.querySelector('.nav-dropdown');
  if (trigger && dropdown) {
    trigger.addEventListener('click', function(e) {
      e.stopPropagation();
      var o = dropdown.classList.contains('open');
      dropdown.classList.toggle('open', !o);
      trigger.setAttribute('aria-expanded', String(!o));
    });
    document.addEventListener('click', function() {
      dropdown.classList.remove('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && dropdown.classList.contains('open')) {
        dropdown.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });
  }

  /* ── MOBILE NAV ───────────────────────────────────────────── */
  var hamburger  = document.getElementById('navHamburger');
  var mobileNav  = document.getElementById('mobileNavDrawer') || document.getElementById('mobileNav');
  var navBackdrop = document.getElementById('mobileNavBackdrop');
  var mobileClose= document.getElementById('mobileNavClose');
  if (hamburger && mobileNav) hamburger.setAttribute('aria-controls', mobileNav.id);
  if (mobileNav) {
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileNav.inert = true;
  }

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.inert = false;
    mobileNav.setAttribute('aria-hidden', 'false');
    mobileNav.classList.add('open');
    document.body.classList.add('mobile-nav-open');
    if (navBackdrop) navBackdrop.classList.add('open');
    if (hamburger) {
      hamburger.classList.add('open');
      hamburger.setAttribute('aria-expanded','true');
      hamburger.setAttribute('aria-label', 'Close navigation');
    }
    document.body.style.overflow = 'hidden';
    var firstLink = mobileNav.querySelector('a');
    if (firstLink) firstLink.focus();
  }
  function closeMobileNav(restoreFocus) {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    document.body.classList.remove('mobile-nav-open');
    if (navBackdrop) navBackdrop.classList.remove('open');
    mobileNav.inert = true;
    mobileNav.setAttribute('aria-hidden', 'true');
    if (hamburger) {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded','false');
      hamburger.setAttribute('aria-label', 'Open navigation');
      if (restoreFocus) hamburger.focus();
    }
    document.body.style.overflow = '';
  }

  if (hamburger)   hamburger.addEventListener('click', function() { if (mobileNav && mobileNav.classList.contains('open')) closeMobileNav(true); else openMobileNav(); });
  if (mobileClose) mobileClose.addEventListener('click', function() { closeMobileNav(true); });
  if (mobileNav) {
    mobileNav.addEventListener('click', function(e) { if (e.target === mobileNav) closeMobileNav(true); });
    mobileNav.querySelectorAll('a').forEach(function(a) { a.addEventListener('click', function() { closeMobileNav(false); }); });
  }
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) closeMobileNav(true);
  });
  document.addEventListener('click', function(e) {
    if (mobileNav && mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && !(hamburger && hamburger.contains(e.target))) closeMobileNav(true);
  });

  /* ── SCROLL TOP ───────────────────────────────────────────── */
  var scrollBtn = document.getElementById('scrollTopBtn');
  if (scrollBtn) {
    window.addEventListener('scroll', function() {
      scrollBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
    scrollBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
