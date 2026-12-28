// Sermons page: YouTube playlists grouped by speaker, fasting prayers, Sunday worship and special services.
// Data comes from data/playlists.json, refreshed every day from the channel (see scripts/yt-playlists.js).
// Tap a card to play the whole playlist here; the link below opens it on YouTube.
(function () {
  var box = document.getElementById('ytLibrary');
  if (!box) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var css = document.createElement('style');
  css.textContent =
    '.pl-group{margin-top:3rem}.pl-group:first-child{margin-top:0}' +
    '.pl-group h3{font-family:"Playfair Display",serif;font-size:clamp(1.35rem,3vw,1.8rem);color:var(--text-dark);text-align:center;margin-bottom:1.4rem}' +
    '.pl-group h3::after{content:"";display:block;width:56px;height:2px;margin:.6rem auto 0;background:linear-gradient(90deg,transparent,var(--gold),transparent)}' +
    '.pl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1.25rem}' +
    '.pl-card{background:#fff;border:1px solid rgba(155,28,28,.13);border-top:3px solid var(--crimson);border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;transition:box-shadow .2s,transform .2s}' +
    '.pl-card:hover{box-shadow:var(--shadow-md);transform:translateY(-2px)}' +
    '.pl-thumb{position:relative;display:block;aspect-ratio:16/9;background:#000;cursor:pointer;border:0;padding:0;width:100%}' +
    '.pl-thumb img{width:100%;height:100%;object-fit:cover;display:block;opacity:.92}' +
    '.pl-thumb .pl-count{position:absolute;right:0;top:0;bottom:0;width:38%;background:rgba(13,13,13,.78);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:700;font-size:1.25rem;line-height:1.1}' +
    '.pl-thumb .pl-count small{font-size:.68rem;font-weight:500;letter-spacing:.06em;text-transform:uppercase;margin-top:.25rem}' +
    '.pl-thumb .pl-play{position:absolute;left:31%;top:50%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;background:rgba(155,28,28,.92);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.35)}' +
    '.pl-thumb .pl-play::before{content:"";border-left:17px solid #fff;border-top:11px solid transparent;border-bottom:11px solid transparent;margin-left:4px}' +
    '.pl-thumb iframe{width:100%;height:100%;border:0;display:block}' +
    '.pl-body{padding:1rem 1.1rem 1.1rem;text-align:center;display:flex;flex-direction:column;gap:.35rem;flex:1}' +
    '.pl-body h4{font-family:"Playfair Display",serif;font-size:1.05rem;color:var(--text-dark);line-height:1.3}' +
    '.pl-latest{font-size:.8rem;color:var(--text-light);line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.pl-open{margin-top:auto;padding-top:.5rem;font-size:.85rem;font-weight:600;color:var(--crimson)}' +
    '.pl-note{text-align:center;font-size:.8rem;color:var(--text-light);margin-top:2rem}';
  document.head.appendChild(css);

  function card(l) {
    var url = 'https://www.youtube.com/playlist?list=' + encodeURIComponent(l.id);
    return '<article class="pl-card">' +
      '<button type="button" class="pl-thumb" data-list="' + esc(l.id) + '" aria-label="Play ' + esc(l.en) + '">' +
        '<img src="https://i.ytimg.com/vi/' + esc(l.cover) + '/hqdefault.jpg" alt="" loading="lazy">' +
        '<span class="pl-play" aria-hidden="true"></span>' +
        '<span class="pl-count">' + esc(l.count) + '<small><span class="english-text">videos</span><span class="telugu-text">వీడియోలు</span></small></span>' +
      '</button>' +
      '<div class="pl-body"><h4><span class="english-text">' + esc(l.en) + '</span><span class="telugu-text">' + esc(l.te) + '</span></h4>' +
        '<p class="pl-latest"><span class="english-text">Latest: </span><span class="telugu-text">తాజా: </span>' + esc(l.latest) + '</p>' +
        '<a class="pl-open" href="' + url + '" target="_blank" rel="noopener"><span class="english-text">Open on YouTube ↗</span><span class="telugu-text">YouTube లో చూడండి ↗</span></a></div>' +
    '</article>';
  }
  function render(data) {
    box.innerHTML = data.groups.map(function (g) {
      return '<div class="pl-group" id="pl-' + esc(g.key) + '"><h3><span class="english-text">' + esc(g.en) + '</span><span class="telugu-text">' + esc(g.te) + '</span></h3>' +
        '<div class="pl-grid">' + g.lists.map(card).join('') + '</div></div>';
    }).join('') +
    '<p class="pl-note"><span class="english-text">These playlists update every day from our YouTube channel.</span><span class="telugu-text">ఈ ప్లేలిస్ట్‌లు ప్రతిరోజు మా YouTube ఛానల్ నుండి నవీకరించబడతాయి.</span></p>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.pl-thumb[data-list]');
    if (!b) return;
    var id = b.getAttribute('data-list');
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(id) + '&autoplay=1&rel=0&modestbranding=1';
    f.title = b.getAttribute('aria-label') || 'YouTube playlist';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.setAttribute('allowfullscreen', '');
    b.innerHTML = ''; b.appendChild(f); b.removeAttribute('data-list'); b.style.cursor = 'default';
    if (typeof gtag === 'function') gtag('event', 'playlist_play', { playlist_id: id, page: location.pathname });
  });
  fetch('data/playlists.json?t=' + Math.floor(Date.now() / 3600000), { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { if (d && d.groups) render(d); })
    .catch(function () {});
})();
