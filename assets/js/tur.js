/* tur.js: mesin pemandu (menyorot bagian layar, menunggu ditekan atau diisi) dan tur singkat menu.
   Langkah: s sasaran, t petunjuk, m cara (lihat | isi | klik | pura), c contoh isian, ok syarat selesai, jika syarat tampil, siap persiapan. */
(function () {
  'use strict';
  var U = window.UX, L = function (a, b) { return U.en ? b : a; }, R = null;
  var tampak = function (e) { return !!e && e.offsetWidth > 0 && e.offsetHeight > 0 || !!e && e.getBoundingClientRect && e.ownerSVGElement && e.getBoundingClientRect().width > 0; };
  var cari = function (s) { return typeof s === 'function' ? s() : Array.prototype.filter.call(document.querySelectorAll(s), tampak)[0] || null; };
  var pesan = function (t) { if (window.DEMO) window.DEMO.toast(t); };

  function jalan(o) {
    henti(); R = Object.assign({ i: -1 }, o);
    document.body.insertAdjacentHTML('beforeend', '<div id="tur"><i></i><i></i><i></i><i></i><u></u><div class="tk" role="dialog" aria-label="' + L('Petunjuk', 'Guide') + '" aria-live="polite"></div></div>');
    R.el = document.getElementById('tur'); R.jam = setInterval(tik, 120); maju(1);
  }
  function henti() { if (!R) return; clearInterval(R.jam); R.el.remove(); R = null; }
  function maju(a) {
    var i = R.i + a; while (R.L[i] && R.L[i].jika && !R.L[i].jika()) i += a;
    if (i < 0) return;
    if (!R.L[i]) { var f = R.habis; henti(); if (f) f(); return; }
    Object.assign(R, { i: i, sel: null, t0: Date.now(), tunggu: 0, gulir: 0, kk: '' });
    if (R.L[i].siap) R.L[i].siap();
    kartu(); tik();
  }
  function kartu() {
    var x = R.L[R.i], n = R.L.filter(function (y) { return !y.jika || y.jika(); }), no = n.indexOf(x) + 1, b = '', tb = function (k, t, c, d) { return '<button type="button" class="ux-btn ' + (c || '') + '" data-tur="' + k + '"' + (d ? ' disabled' : '') + '>' + t + '</button>'; };
    if (R.tur && no > 1) b += tb('mundur', L('Kembali', 'Back'));
    if (x.m === 'lihat') b += tb('maju', no === n.length ? L('Selesai', 'Finish') : L('Lanjut', 'Next'), 'go');
    if (x.m === 'isi') b += tb('contoh', L('Isikan contoh', 'Fill in an example')) + tb('maju', L('Lanjut', 'Next'), 'go', true);
    R.el.querySelector('.tk').innerHTML = '<div class="tka"><b>' + U.esc(R.judul) + '</b><span>' + no + L(' dari ', ' of ') + n.length + '</span><button type="button" class="ux-x" data-tur="keluar" aria-label="' + L('Keluar', 'Exit') + '">' + U.ikon.x + '</button></div><div class="tkg"><i style="width:' + no / n.length * 100 + '%"></i></div><p>' + x.t + '</p>' + (x.m === 'klik' || x.m === 'pura' ? '<p class="tkh">' + L('Tekan bagian yang menyala.', 'Press the highlighted part.') + '</p>' : '') + '<div class="tkb">' + b + '</div>';
  }
  var isiAda = function (e) { return e.type === 'checkbox' || e.type === 'radio' ? e.checked : String(e.value).trim() !== ''; };
  function tik() {
    if (!R) return;
    var x = R.L[R.i], T = R.el.querySelector('.tk'), e = x.s ? cari(x.s) : null;
    if (R.tunggu) { if (!x.ok || x.ok(e)) { maju(1); return; } if (Date.now() - R.tunggu > (x.lama || 1500)) R.tunggu = 0; return; }
    R.el.classList.toggle('cari', !!x.s && !e);
    if (x.s && !e && Date.now() - R.t0 > 4000 && !T.querySelector('[data-tur=lewat]')) T.querySelector('.tkb').insertAdjacentHTML('afterbegin', '<button type="button" class="ux-btn" data-tur="lewat">' + L('Lewati langkah ini', 'Skip this step') + '</button>');
    if (e && e !== R.sel) {
      R.sel = e;
      if (R.gulir < 3) { R.gulir++; var r = e.getBoundingClientRect(); if (!e.closest('.ux-head,.ux-bawah') && (r.top < 150 || r.bottom > innerHeight - 230 || r.left < 0 || r.right > innerWidth)) e.scrollIntoView({ block: r.height > innerHeight * .5 ? 'start' : 'center', inline: 'center' }); }
      if (x.m === 'isi' && !/checkbox|radio|date/.test(e.type) && e.tagName !== 'SELECT' && matchMedia('(hover:hover)').matches) e.focus({ preventScroll: true });
    }
    if (x.m === 'isi' && e) { var b = T.querySelector('[data-tur=maju]'); if (b) b.disabled = !(x.ok ? x.ok(e) : isiAda(e)); }
    letak(e, T);
  }
  function letak(e, T) {
    var W = innerWidth, H = window.visualViewport ? visualViewport.height : innerHeight, p = R.el.children, r = null, g = 5, q;
    if (e) { q = e.getBoundingClientRect(); r = { l: Math.max(0, q.left - g), t: Math.max(0, q.top - g), r: Math.min(W, q.right + g), b: Math.min(H, q.bottom + g) }; }
    var k = r ? [r.l, r.t, r.r, r.b, W, H, T.offsetHeight].map(Math.round).join() : 'x' + W + H + T.offsetHeight; if (k === R.kk) return; R.kk = k;
    var o = function (x, l, t, w, h) { x.style.cssText = 'left:' + l + 'px;top:' + t + 'px;width:' + Math.max(0, w) + 'px;height:' + Math.max(0, h) + 'px'; };
    if (!r || r.b <= r.t) { o(p[0], 0, 0, W, H + 200); [1, 2, 3].forEach(function (i) { o(p[i], 0, 0, 0, 0); }); p[4].style.display = 'none'; }
    else { o(p[0], 0, 0, W, r.t); o(p[1], 0, r.b, W, H + 300 - r.b); o(p[2], 0, r.t, r.l, r.b - r.t); o(p[3], r.r, r.t, W - r.r, r.b - r.t); o(p[4], r.l, r.t, r.r - r.l, r.b - r.t); p[4].className = R.L[R.i].m === 'lihat' ? 'tutup' : ''; }
    var w = Math.min(370, W - 24), x, y; T.style.width = w + 'px'; var h = T.offsetHeight, min = document.documentElement.classList.contains('lat') ? 34 : 4;
    if (!r) { x = (W - w) / 2; y = (H - h) / 2; }
    else {
      x = Math.min(Math.max(12, (r.l + r.r) / 2 - w / 2), W - w - 12);
      if (r.b + h + 18 <= H) y = r.b + 10; else if (r.t - h - 14 >= min) y = r.t - h - 10;
      else { y = H - h - 12; var kn = r.r + w + 22 < W, kr = r.l - w - 22 > 0; if (kn) x = r.r + 12; else if (kr) x = r.l - w - 12; if (kn || kr) y = Math.max(40, Math.min(r.t, H - h - 12)); }
    }
    T.style.left = x + 'px'; T.style.top = y + 'px';
  }
  addEventListener('scroll', function () { if (R) tik(); }, { passive: true, capture: true });
  function isiKe(e, v) { if (/checkbox|radio/.test(e.type)) { if (!e.checked) e.click(); return; } e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
  document.addEventListener('click', function (ev) {
    if (!R) return; var b = ev.target.closest('[data-tur]'), x = R.L[R.i], f;
    if (b) {
      ev.preventDefault(); ev.stopPropagation(); var k = b.dataset.tur;
      if (k === 'maju' || k === 'lewat') maju(1); else if (k === 'mundur') maju(-1);
      else if (k === 'contoh') { var e = cari(x.s); if (e) isiKe(e, typeof x.c === 'function' ? x.c(e) : x.c); R.kk = ''; tik(); }
      else if (k === 'keluar') { f = R.batal; henti(); if (f) f(); }
      return;
    }
    if (!R.sel || !R.sel.contains(ev.target)) return;
    if (x.m === 'pura') { ev.preventDefault(); ev.stopPropagation(); pesan('Latihan: ' + x.p); maju(1); return; }
    if (x.m === 'klik' && !R.tunggu) { var no = R.i; setTimeout(function () { if (R && R.i === no) R.tunggu = Date.now(); }, 60); }
  }, true);
  document.addEventListener('keydown', function (ev) {
    if (!R) return; var x = R.L[R.i];
    if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); R.el.querySelector('[data-tur=keluar]').click(); }
    else if (ev.key === 'Enter' && x.m === 'isi' && ['TEXTAREA', 'BUTTON'].indexOf(ev.target.tagName) < 0) { ev.preventDefault(); ev.stopPropagation(); var b = R.el.querySelector('[data-tur=maju]'); if (b && !b.disabled) maju(1); }
  }, true);

  /* Tur singkat: mengenalkan menu di halaman asli. Hanya menunjuk, tidak mengubah apa pun. */
  function lihat(s, id, en) { return { m: 'lihat', s: s, t: L(id, en), jika: function () { return !!cari(s); } }; }
  function langkah() {
    var N = function (k) { return '.ux-grup a[href*="' + k + '"],.ux-bawah a[href*="' + k + '"]'; }, G = function (k) { return '.ux-grup a[href*="' + k + '"]'; };
    return U.admin ? [
      lihat('#dhTiket', 'Tiket yang belum selesai ada paling atas. Tekan tiketnya untuk mengerjakannya.', 'Open tickets come first. Press one to work on it.'),
      lihat('.dh-cek', 'Kotak ini berisi hal yang perlu dicek: CCTV mati, stok menipis dan aset yang perlu upgrade.', 'This box lists what needs checking: CCTV down, low stock and assets to upgrade.'),
      lihat(N('tickets'), '<b>Tiket</b> berisi laporan user, pengajuan barang dan chat.', '<b>Tickets</b> holds user reports, requests and chat.'),
      lihat(N('assets'), '<b>Aset</b> berisi data perangkat, stok, mutasi, aset rusak dan audit.', '<b>Assets</b> holds devices, stock, transfers, damaged items and audits.'),
      lihat(N('cctv'), '<b>CCTV</b> untuk memantau kamera, mengisi checklist dan mencetak laporan.', '<b>CCTV</b> is for monitoring, checklists and reports.'),
      lihat(G('ext'), '<b>Kantor</b> berisi ext telepon, signature email dan nametag.', '<b>Office</b> holds phone extensions, email signature and nametags.'),
      lihat(G('users'), '<b>Sistem</b> untuk mengatur akun user dan pengaturan aplikasi.', '<b>System</b> is for user accounts and settings.'),
      lihat('.ux-bawah [data-ux=menu]', 'Semua menu lainnya ada di sini.', 'Every other menu is here.'),
      lihat('#uxCari', 'Cari aset, tiket atau menu dari halaman mana pun. Bisa juga dengan Ctrl+K.', 'Search assets, tickets or menus from any page. Ctrl+K works too.'),
      lihat('#btnNotif', 'Tiket baru dan CCTV mati muncul di lonceng ini.', 'New tickets and CCTV alerts appear here.'),
      lihat('#uxBantuan', 'Bingung di suatu halaman? Tekan <b>Bantuan</b>. Latihan dan panduan untuk halaman itu langsung muncul.', 'Stuck on a page? Press <b>Help</b> for practice and guidance on that page.'),
      lihat('#btnUserMenu', 'Bahasa, warna tampilan dan password diatur dari sini.', 'Set language, colors and your password here.')
    ] : [
      lihat('.ux-main .bg-gradient-to-r,.ux-main .rounded-xl', 'Ini perangkat yang terdaftar atas nama Anda.', 'These are the devices registered to you.'),
      lihat(N('tickets'), 'Ada masalah? Kirim tiket dan pantau statusnya dari sini.', 'Have a problem? Send a ticket and follow it here.'),
      lihat(N('queue'), 'Posisi tiket Anda ada di <b>Antrian</b>.', 'Your place in line is in <b>Queue</b>.'),
      lihat(G('request'), '<b>Pengajuan</b> untuk meminta perangkat baru, dan untuk chat grup.', '<b>Requests</b> is for asking for new devices, and for group chat.'),
      lihat(G('ext'), '<b>Kantor</b> berisi ext telepon, signature email dan nametag.', '<b>Office</b> holds phone extensions, email signature and nametags.'),
      lihat('.ux-bawah [data-ux=menu]', 'Menu lainnya ada di sini.', 'Other menus are here.'),
      lihat('#btnNotif', 'Saat tiket Anda diproses, notifikasinya muncul di sini.', 'You are notified here when your ticket is handled.'),
      lihat('#uxBantuan', 'Bingung? Tekan <b>Bantuan</b> di halaman mana pun.', 'Stuck? Press <b>Help</b> on any page.')
    ];
  }
  function tur() {
    jalan({ judul: L('Tur aplikasi', 'App tour'), tur: 1, L: langkah(), habis: function () { if (U.latihanSini) window.DEMO.go('panduan'); else location.href = 'panduan.php'; } });
  }
  function mulai() {
    var awal = U.admin ? 'dashboard' : U.latihanSini ? 'my-asset' : 'my_asset';
    if (String(U.aktif).replace('.php', '') === awal) { tur(); return; }
    if (U.latihanSini) { window.DEMO.go(awal); setTimeout(tur, 250); } else location.href = awal + '.php?tur=1';
  }
  window.Tur = { jalan: jalan, henti: henti, cari: cari, tampak: tampak, mulai: mulai, R: function () { return R; } };

  /* aplikasi asli: sambutan pertama kali, setelah jendela lain (mis. donasi) ditutup */
  if (!U.latihanSini && !window.DEMO) {
    if (/[?&]tur=1/.test(location.search)) { history.replaceState(null, '', location.pathname); setTimeout(tur, 300); }
    else if (/^(dashboard|my_asset)\.php$/.test(U.halaman || '')) var tunggu = setInterval(function () {
      if (Array.prototype.some.call(document.querySelectorAll('div.fixed.inset-0'), tampak)) return;
      clearInterval(tunggu); window.Panduan.sambut();
    }, 900);
  }
})();
