/* ux.js: pilihan warna, grid "semua menu", pencarian cepat, dan jendela umum. Dipakai aplikasi, demo, dan latihan. */
(function () {
  'use strict';
  var UX = window.UX = window.UX || {};
  var L = function (id, en) { return UX.en ? en : id; };
  var esc = UX.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  UX.L = L;

  /* warna */
  function warna(w) {
    document.documentElement.dataset.warna = w;
    document.cookie = 'ux_warna=' + w + ';path=/;max-age=31536000;samesite=lax';
    try { localStorage.setItem('ux_warna', w); } catch (e) { /* mode privat */ }
    tandai();
  }
  function tandai() { document.querySelectorAll('[data-ux=warna]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === document.documentElement.dataset.warna)); }); }
  UX.tandai = tandai;

  /* jendela */
  var dlg;
  UX.dialog = function (judul, isi, kaki) {
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'ux-dlg'; document.body.appendChild(dlg);
      dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-ux=tutup]')) dlg.close(); else if (e.target.closest('a[href]')) setTimeout(function () { if (dlg.open) dlg.close(); }, 0); });
    }
    dlg.setAttribute('aria-label', judul);
    dlg.innerHTML = '<div><div class="ux-dj"><h2>' + esc(judul) + '</h2><button type="button" class="ux-x" data-ux="tutup" aria-label="' + L('Tutup', 'Close') + '">' + UX.ikon.x + '</button></div><div class="ux-di">' + isi + '</div>' + (kaki ? '<div class="ux-dk">' + kaki + '</div>' : '') + '</div>';
    if (!dlg.open) dlg.showModal();
    var f = dlg.querySelector('input') || dlg.querySelector('.go') || dlg.querySelector('.ux-x'); if (f) f.focus();
    return dlg;
  };
  UX.tutup = function () { if (dlg && dlg.open) dlg.close(); };

  function semuaMenu() {
    var k = UX.keluar, t = UX.menu.map(function (g) { return g.items.map(function (m) { return '<a href="' + esc(m.href) + '"' + (m.href.replace('#/', '') === UX.aktif ? ' aria-current="page"' : '') + '>' + m.icon + '<span>' + esc(m.label) + '</span></a>'; }).join(''); }).join('');
    if (k) t += '<a href="' + esc(k[0]) + '" data-ux="keluar">' + UX.ikon.logout + '<span>' + esc(k[1]) + '</span></a>';
    UX.dialog(L('Semua menu', 'All menus'), '<div class="ux-petak">' + t + '</div>');
  }

  var jeda, urut = 0;
  function cari() {
    UX.dialog(L('Cari', 'Search'), '<input type="search" id="uxQ" autocomplete="off" aria-label="' + L('Cari aset, tiket atau menu', 'Search assets, tickets or menus') + '" placeholder="' + L('Nomor aset, pemilik, IP, tiket atau menu', 'Asset number, owner, IP, ticket or menu') + '"><div class="ux-hasil" id="uxH"></div>');
    document.getElementById('uxQ').addEventListener('input', function () { clearTimeout(jeda); jeda = setTimeout(hasil, 160); });
    hasil();
  }
  function hasil() {
    var q = document.getElementById('uxQ'), h = document.getElementById('uxH'); if (!q || !h) return;
    var v = q.value.trim(), no = ++urut, m = [];
    UX.menu.forEach(function (g) { g.items.forEach(function (x) { if (!v || x.label.toLowerCase().indexOf(v.toLowerCase()) >= 0) m.push({ href: x.href, judul: x.label, icon: x.icon }); }); });
    function gambar(d) {
      if (no !== urut) return;
      var b = function (n, l, ik) { return l && l.length ? '<h3>' + n + '</h3>' + l.map(function (x) { return '<a href="' + esc(x.href) + '">' + (x.icon ? x.icon.replace('w-6 h-6', 'w-5 h-5') : ik) + '<span><b>' + esc(x.judul) + '</b>' + (x.ket ? '<small>' + esc(x.ket) + '</small>' : '') + '</span></a>'; }).join('') : ''; };
      h.innerHTML = b(L('Aset', 'Assets'), d.aset, UX.ikon.laptop) + b(L('Tiket', 'Tickets'), d.tiket, UX.ikon.ticket) + b('Menu', v ? m.slice(0, 6) : m, '') || '<p class="dh-kosong">' + L('Tidak ditemukan. Coba nomor aset, nama pemilik atau IP.', 'Nothing found. Try an asset number, owner or IP.') + '</p>';
    }
    if (v.length < 2) return gambar({});
    if (typeof UX.cari === 'function') return gambar(UX.cari(v));
    fetch(UX.cari + '?q=' + encodeURIComponent(v), { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(gambar).catch(function () { gambar({}); });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ux]'); if (!b) return;
    var k = b.dataset.ux;
    if (k === 'warna') warna(b.dataset.v);
    else if (k === 'menu') semuaMenu();
    else if (k === 'cari') cari();
    else if (k === 'bantuan' && window.Panduan) window.Panduan.bantuan();
    else if (k === 'keluar' && UX.keluar[2] && !confirm(UX.keluar[2])) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && document.getElementById('uxCari')) { e.preventDefault(); cari(); } });
  /* submenu dan tab yang aktif digeser supaya terlihat di layar HP */
  UX.gulirMenu = function () { document.querySelectorAll('.ux-sub [aria-current]').forEach(function (a) { var n = a.parentElement; n.scrollLeft = a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; }); };
  UX.gulirMenu();
  tandai();
})();
