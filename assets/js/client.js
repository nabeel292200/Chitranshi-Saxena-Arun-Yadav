/* RSVP names and numbers, shown under the "With love" message. */
(() => {
  const add = () => {
    if (document.querySelector('.client-rsvp')) return;
    const line = window.ROSERAIE_CONFIG.dua.translation;
    const p = [...document.querySelectorAll('#app p')].find((el) => el.textContent.trim() === line);
    if (!p) return;
    const box = document.createElement('div');
    box.className = 'client-rsvp';
    box.innerHTML = '<p class="client-rsvp-title">RSVP</p><p>Sanyog &amp; Rashmi<br>and the entire Saxena family</p>'
      + '<a href="tel:+919516624247">+91 95166 24247</a><a href="tel:+919425793262">+91 94257 93262</a>';
    p.after(box);
  };
  add();
  new MutationObserver(add).observe(document.querySelector('#app'), { childList: true, subtree: true });
})();
