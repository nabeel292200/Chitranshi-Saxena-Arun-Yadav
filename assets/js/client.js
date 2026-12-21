/* Client-specific changes layered on the invitation template. */
(() => {
  const cfg = window.ROSERAIE_CONFIG;
  const app = document.querySelector('#app');

  /* ---------- Opening frame: Ganesh shloka (English) on the blank card ---------- */
  const SHOW_AT = 3.0;      // seconds into the video when the card is empty
  const HOLD_MS = 3400;     // how long the finished card stays before the invitation opens
  const setupOpening = () => {
    const v = document.getElementById('coverVideo');
    const card = document.getElementById('coverCard');
    if (!v || !card || v.dataset.ztOpening) return;
    v.dataset.ztOpening = '1';
    const box = document.createElement('div');
    box.className = 'zt-opening';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<p class="zt-op-title">श्री गणेशाय नमः</p><span class="zt-op-rule"></span>'
      + '<p class="zt-op-verse">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>';
    box.lang = 'hi';
    card.append(box);

    let released = false;
    const tick = () => {
      if (v.currentTime >= SHOW_AT) box.classList.add('on');
      if (!released && v.duration && v.currentTime >= v.duration - 0.2) {
        released = true;
        v.pause();                      // hold the last frame so the text can be read
        setTimeout(() => v.dispatchEvent(new Event('ended')), HOLD_MS);
        return;
      }
      if (!released && !v.paused) requestAnimationFrame(tick);
    };
    v.addEventListener('play', () => requestAnimationFrame(tick));
  };

  /* ---------- Meet the Couple ---------- */
  const people = [
    { role: 'The Groom', name: 'Arun', parents: 'Son of Mr Kishor and Mrs Damyanti', img: './assets/images/meet-groom.webp', alt: 'Arun', pos: '50% 88%' },
    { role: 'The Bride', name: 'Chitranshi', parents: 'Daughter of Mr Sanyog and Mrs Rashmi', img: './assets/images/meet-bride.webp', alt: 'Chitranshi', pos: '50% 45%' },
  ];
  const addMeet = () => {
    if (document.querySelector('.zt-meet')) return;
    const save = document.querySelector('#rsScratch')?.closest('section');
    if (!save) return;
    const sec = document.createElement('section');
    sec.className = 'zt-meet';
    sec.innerHTML = '<h2 class="zt-meet-title">Meet the Couple</h2><p class="zt-meet-sub">Two hearts, one journey</p><span class="zt-gold-rule"></span>'
      + people.map((p) => '<article class="zt-person"><figure class="zt-photo"><img src="' + p.img + '" alt="' + p.alt + '" style="object-position:' + p.pos + '" loading="lazy"></figure>'
        + '<p class="zt-role">' + p.role + '</p><h3 class="zt-name">' + p.name + '</h3><p class="zt-parents">' + p.parents + '</p></article>').join('');
    save.before(sec);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    sec.querySelectorAll('.zt-meet-title,.zt-person').forEach((el) => io.observe(el));
  };

  /* ---------- Remove the Attire / theme page ---------- */
  const dropAttire = () => {
    const heading = (cfg.dressCode?.heading || 'Attire').trim();
    document.querySelectorAll('#content section').forEach((s) => {
      const first = s.querySelector('p');
      if (first && first.textContent.trim() === heading && !s.querySelector('img,a')) s.remove();
    });
  };

  /* ---------- Remove the photos-only (collage) page ---------- */
  const dropCollage = () => {
    document.querySelectorAll('#content section').forEach((s) => {
      if (s.querySelector('img[src*="collage"]') && !s.querySelector('p,h1,h2,h3,a')) s.remove();
    });
  };

  /* ---------- Last slide: only the closing line, no photo ---------- */
  const textClosing = () => {
    const card = document.querySelector('#closing .rs-closing');
    if (!card) return;
    const p = document.createElement('p');
    p.className = 'zt-closing-line';
    p.textContent = cfg.closing.line;
    card.replaceWith(p);
  };

  /* ---------- Simple, readable fonts for the names under the invitation text ---------- */
  const simplifyNames = () => {
    document.querySelectorAll('#content p.font-blosta-script').forEach((p) => {
      if (/^Chitranshi\s*&\s*Arun$/.test(p.textContent.trim())) p.classList.add('zt-simple-names');
    });
  };

  /* ---------- Song: Jashn-e-Bahara (use the file if it has been added) ---------- */
  let songChecked = false;
  const song = () => {
    const audio = document.getElementById('music');
    if (!audio || songChecked) return;
    songChecked = true;
    const url = './assets/audio/jashn-e-bahara.mp3';
    fetch(url, { method: 'HEAD' }).then((r) => {
      if (r.ok && /audio|octet/.test(r.headers.get('content-type') || '')) audio.src = url;
    }).catch(() => {});
  };

  /* ---------- RSVP contacts under the "With love" message ---------- */
  const addRsvp = () => {
    if (document.querySelector('.client-rsvp')) return;
    const line = cfg.dua.translation;
    const p = [...document.querySelectorAll('#app p')].find((el) => el.textContent.trim() === line);
    if (!p) return;
    const box = document.createElement('div');
    box.className = 'client-rsvp';
    box.innerHTML = '<p class="client-rsvp-title">RSVP</p><p>Sanyog &amp; Rashmi<br>and the entire Saxena family</p>'
      + '<a href="tel:+919516624247">+91 95166 24247</a><a href="tel:+919425793262">+91 94257 93262</a>';
    p.after(box);
  };

  /* ---------- Scroll-down arrow on the hero slide ---------- */
  const addArrow = () => {
    const hero = document.querySelector('#app .rs-hero');
    if (!hero || hero.querySelector('.zt-down')) return;
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'zt-down';
    b.setAttribute('aria-label', 'Scroll down');
    b.innerHTML = '<span>Scroll</span><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    b.addEventListener('click', () => {
      const next = hero.nextElementSibling;
      window.scrollTo({ top: next ? next.getBoundingClientRect().top + window.scrollY : window.scrollY + innerHeight, behavior: 'smooth' });
    });
    hero.append(b);
    const hide = () => b.classList.toggle('off', window.scrollY > 80);
    addEventListener('scroll', hide, { passive: true });
  };

  /* ---------- Closing slide: couple photo above the line (once the file is added) ---------- */
  const COUPLE = './assets/images/couple-closing.webp';
  let coupleOk = null;
  const addCouple = () => {
    const line = document.querySelector('#closing .zt-closing-line');
    if (!line || line.previousElementSibling?.classList.contains('zt-couple')) return;
    if (coupleOk === false) return;
    const place = () => {
      if (line.previousElementSibling?.classList.contains('zt-couple')) return;
      const f = document.createElement('figure');
      f.className = 'zt-couple';
      f.innerHTML = '<img src="' + COUPLE + '" alt="Chitranshi &amp; Arun">';
      line.before(f);
    };
    if (coupleOk) return place();
    coupleOk = null;
    const im = new Image();
    im.onload = () => { coupleOk = true; place(); };
    im.onerror = () => { coupleOk = false; };
    im.src = COUPLE;
  };

  const run = () => { addArrow(); addCouple(); setupOpening(); addMeet(); dropAttire(); dropCollage(); textClosing(); simplifyNames(); song(); addRsvp(); };
  run();
  new MutationObserver(run).observe(app, { childList: true, subtree: true });
})();
