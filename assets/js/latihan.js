/* latihan.js: langkah latihan langsung di halaman demo. Judul dan pengelompokannya ada di panduan.js, mesinnya di tur.js. */
(function () {
  'use strict';
  const D = window.DEMO, T = window.Tur, P = window.Panduan, tampak = T.tampak, cari = T.cari, $ = (s) => document.querySelector(s);
  const B = (t, r = '#modal,main') => () => { for (const x of r.split(',')) for (const e of document.querySelectorAll(x + ' button')) if (tampak(e) && e.innerText.trim().startsWith(t)) return e; return null; };
  const buka = () => !!$('#modal'), tutup = () => !$('#modal'), M = (n) => `#modal [name=${n}]`;
  const op = (k) => (e) => ([...e.options].find((o) => o.text.includes(k)) || e.options[1] || e.options[0]).value;
  const lihat = (s, t, x) => ({ m: 'lihat', s, t, ...x }), klik = (s, t, x) => ({ m: 'klik', s, t, ...x }), isi = (s, c, t, x) => ({ m: 'isi', s, c, t, ...x }), pura = (s, t, p, x) => ({ m: 'pura', s, t, p, ...x });
  const simpan = (l = 'Simpan', t) => klik(B(l, '#modal'), t || `Tekan <b>${l}</b>.`, { ok: tutup });
  const berkas = 'di aplikasi asli, berkasnya tersimpan.', cetak = 'di aplikasi asli, dialog cetak terbuka.';
  const tk = (id) => D.db.tickets.find((t) => t.id === id);
  // Checklist: pilih hari kerja terakhir, supaya latihan tetap bisa dipakai pada hari libur.
  const hariKerja = () => { const d = new Date(); for (let i = 0; i < 15; i++) { const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (![0, 6].includes(d.getDay()) && !D.db.cctv.holidays.some((h) => h.date === k)) return k; d.setDate(d.getDate() - 1); } return ''; };
  const checklist = (awal) => [...awal,
    isi('#clDate', hariKerja, 'Pilih tanggal kerjanya. Pada hari libur checklist tidak wajib diisi.', { ok: () => !!$('#clForm') }),
    isi('#clShift', 'Sore', 'Pilih shift-nya.'),
    isi('#clForm input[type=radio][value="0"]', 1, 'Kamera ini tidak normal. Pilih <b>Bermasalah</b>.'),
    isi('#clForm input[name^=note_]', 'Gambar buram, lensa berdebu', 'Tulis keterangannya supaya teknisi tahu apa yang harus diperbaiki.'),
    klik(() => { const b = [...document.querySelectorAll('#clForm button')].filter(tampak); return b[b.length - 1]; }, 'Tekan <b>Simpan</b>.')];

  const LANGKAH = {
    tangani: ['tickets', () => [
      isi('[data-status="16"]', 'Proses', 'Ada laporan baru. Ubah statusnya menjadi <b>Proses</b> supaya pelapor tahu tiketnya sedang dikerjakan.', { ok: () => tk(16).status === 'Proses' }),
      klik('button[data-open="16"]', 'Tekan <b>Rincian</b> untuk mencatat pengerjaannya. Di aplikasi asli tombolnya bernama <b>Isi Detail</b>.', { ok: buka }),
      isi(M('work_detail'), 'Kabel VGA diganti, layar sudah normal.', 'Tulis apa yang sudah dikerjakan.'),
      isi(M('asset_check'), 'Kondisi monitor baik.', 'Tulis hasil pengecekan asetnya. Tambahkan kata <b>harus upgrade</b> bila perangkatnya perlu ditingkatkan.'),
      simpan('Simpan Rincian'),
      isi('[data-status="16"]', 'Selesai', 'Sudah beres? Ubah statusnya menjadi <b>Selesai</b>.', { ok: () => tk(16).status === 'Selesai' }),
      lihat('main tbody tr', 'Tiketnya selesai. Tanggal, lama pengerjaan dan riwayatnya tercatat otomatis.')]],
    caritiket: ['tickets', () => [
      klik('[data-tab=Selesai]', 'Tekan <b>Selesai</b> untuk melihat tiket yang sudah beres.'),
      isi('#tQ', 'Finance', 'Ketik nomor, nama, departemen atau masalahnya.'),
      pura('#btnExportT', 'Tekan <b>Export</b>. Yang diunduh hanya hasil saringan ini.', berkas)]],
    buattiket: ['tickets', () => [
      isi('main [name=asset_id]', (e) => e.options[1].value, 'Pilih perangkat yang bermasalah.'),
      isi('#tpText', 'Layar berkedip sejak pagi, muncul garis di sisi kiri.', 'Tulis apa yang terjadi dan sejak kapan.'),
      lihat('#tpBtn', 'Foto boleh dilampirkan, paling banyak 3.'),
      klik(B('Kirim Tiket'), 'Tekan <b>Kirim Tiket</b>.', { ok: () => D.db.tickets.some((t) => t.problem_detail === LAMA.teks || t.id > LAMA.id) }),
      lihat('[data-cancel]', 'Tiket sudah masuk antrian. Selama statusnya Menunggu, tiket masih bisa dibatalkan dari sini.')]],
    bataltiket: ['tickets', () => [
      klik('[data-cancel]', 'Tiket ini masih Menunggu. Tekan <b>Batalkan tiket</b>.', { ok: () => !!$('#dlgInput') }),
      isi('#dlgInput', 'Masalahnya sudah teratasi sendiri', 'Tulis alasannya.'),
      klik('[data-dlg="1"]', 'Tekan <b>Batalkan Tiket</b>.', { ok: () => !$('#dlgInput') }),
      lihat('main .rounded-full', 'Statusnya menjadi Dibatalkan dan tiketnya keluar dari antrian.')], () => {
      const u = D.sesi(), t = { id: 90, ticket_number: 'TCK-LATIHAN-0090', asset_id: null, reported_by: u, handled_by: null, problem_detail: 'Mouse tidak bergerak.', status: 'Menunggu', created_at: new Date().toISOString(), resolved_at: null };
      D.db.tickets.push(t); D.db.ticketLogs.push({ ticket_id: 90, status: 'Menunggu', note: '', changed_at: t.created_at, changed_by: u });
    }],
    antri: ['queue', () => [lihat(() => [...document.querySelectorAll('main tbody tr')].find((r) => /\(Anda\)/.test(r.innerText)), 'Tiket Anda ditandai. Angka paling kiri adalah posisinya di antrian.')]],
    ajukan: ['request', () => [
      klik('#rqNew', 'Tekan <b>Buat Pengajuan</b>.', { ok: buka }),
      isi('#rqType', (e) => e.value, 'Pilih jenisnya. Untuk penggantian barang, foto barang lama wajib dilampirkan.'),
      isi(M('category'), op('Keyboard'), 'Pilih kategorinya.'),
      isi(M('detail'), 'Keyboard USB, 1 pcs', 'Tulis nama barang, tipe dan jumlahnya.'),
      isi(M('reason'), 'Untuk meja kerja baru', 'Tulis alasannya.'),
      simpan('Kirim Pengajuan'), lihat('main tbody tr', 'Pengajuan terkirim. Statusnya bisa dipantau di sini.')]],
    setuju: ['request', () => [
      isi('#rqSt', 'Menunggu', 'Pilih status <b>Menunggu</b> untuk melihat yang perlu diputuskan.'),
      klik('[data-rqstat]', 'Tekan ikon pensil untuk mengubah statusnya.', { ok: buka }),
      isi('#modal select', op('Disetujui'), 'Pilih <b>Disetujui</b>.', { ok: (e) => /Disetujui/.test(e.selectedOptions[0].text) }),
      isi('#modal textarea', 'Barang dipesan minggu ini', 'Tulis catatannya. Bila ditolak, catatan wajib diisi.'),
      klik(() => { const b = [...document.querySelectorAll('#modal form button')].filter(tampak); return b[b.length - 1]; }, 'Simpan keputusannya. Pengaju mendapat notifikasi.', { ok: tutup })]],

    tambahaset: ['assets', () => [
      klik('#btnAddAsset', 'Tekan <b>Tambah Aset</b>.', { ok: buka }), isi('#fmCat', 'Laptop', 'Pilih jenisnya.'), isi(M('status'), 'Digunakan', 'Pilih statusnya.'),
      isi('#fmOwner', op('Budi Santoso'), 'Pilih penggunanya. Departemen dan email ikut terisi.'), isi('#fmLoc', 'Lantai 2', 'Ketik lokasinya.'),
      isi(M('device_name'), 'Lenovo ThinkPad E14', 'Ketik nama perangkatnya.'), isi(M('ram'), '16 GB', 'Ketik RAM-nya. Isian lain bisa dilengkapi nanti.'),
      klik(B('Simpan', '#modal'), 'Tekan <b>Simpan</b>. Nomor aset dibuat otomatis.', { ok: () => D.db.assets.length > LAMA.aset })]],
    cariaset: ['assets', () => [
      isi('#fQ', 'Budi', 'Ketik nomor, nama perangkat, IP, hostname atau pengguna.'), isi('#fStatus', 'Digunakan', 'Persempit lagi menurut status.'),
      klik('[data-detail]', 'Tekan nomor asetnya.', { ok: buka }), lihat('#modal .max-w-3xl,#modal .max-w-lg', 'Semua data dan riwayat aset ini ada di sini.')]],
    editaset: ['assets', () => [
      klik('main [data-edit]', 'Tekan ikon pensil. Di aplikasi asli, centang asetnya lalu tekan <b>Edit</b>.', { ok: buka }), isi('#fmLoc', 'Ruang Meeting', 'Ganti lokasinya.'), simpan(), lihat('main tbody tr', 'Data asetnya sudah berubah.')]],
    kategori: ['categories', () => [klik('#btnAddCat', 'Tekan <b>Tambah Kategori</b>.', { ok: buka }), isi(M('name'), 'Proyektor', 'Ketik nama jenisnya.'), isi(M('abbr'), 'PRJ', 'Ketik singkatannya. Ini dipakai di nomor aset.'), simpan()]],
    mutasi: ['mutations', () => [
      klik('#btnAddMut', 'Tekan <b>Buat Mutasi</b>.', { ok: buka }), isi('#mutAsset', op('PC/008'), 'Pilih asetnya.'), isi(M('to'), op('Kembalikan'), 'Pilih pengguna baru, atau kembalikan ke stok.', { ok: () => true }),
      isi(M('reason'), 'resign', 'Pilih alasannya.'), isi('#mutLoc', 'Gudang IT', 'Ketik lokasi barunya.'), simpan('Simpan Mutasi'),
      pura('[data-print-mut]', 'Tekan <b>Cetak</b> untuk membuka berita acara yang siap ditandatangani.', cetak)]],
    rusak: ['damages', () => [
      klik('#btnAddDmg', 'Tekan <b>Tandai Aset Rusak</b>.', { ok: buka }), isi(M('asset_id'), op('PC/'), 'Pilih asetnya.'), isi(M('storage'), 'Gudang IT, Rak B2', 'Tulis tempat menyimpannya.'), isi(M('issue'), 'Layar tidak menyala', 'Tulis kerusakannya.'), simpan(),
      isi('[data-dmg]', op('Selesai diperbaiki'), 'Sudah diperbaiki? Ubah statusnya menjadi <b>Selesai diperbaiki</b>.', { ok: (e) => !e || /Selesai/.test(e.selectedOptions[0].text) })]],
    pcpw: ['pcpw', () => [
      isi('#pcDept', 'Finance', 'Pilih departemen yang akan diganti.'), klik('#pcGen', 'Tekan <b>Buat password baru</b>. Tiap PC mendapat password yang berbeda.', { ok: () => Object.keys(D.db.pcDraft || {}).length > 0 }),
      pura('#pcExport', 'Tekan <b>Export</b>. Daftarnya dibawa saat mengganti password di tiap PC.', berkas),
      lihat('#pcApply', 'Setelah semua PC benar-benar diganti, tekan <b>Terapkan ke sistem</b> supaya data di aplikasi ikut berubah.')]],
    audit: ['audit', () => [
      klik('#audNone', 'Tekan <b>Kosongkan</b> dulu.'), isi('[data-col=asset_number]', 1, 'Centang kolom yang diminta auditor, misalnya <b>ID Aset</b>.'), isi(() => document.querySelectorAll('[data-col]')[3], 1, 'Centang kolom lain yang diminta.'),
      isi('[data-cat=Laptop]', 1, 'Saring jenisnya, misalnya <b>Laptop</b>.'), pura('#audExport', 'Tekan <b>Export</b>.', berkas)]],
    spek: ['spec', () => [lihat('main table', 'Tabel ini berisi spesifikasi minimal per kelompok. Standarnya diatur admin.'), lihat(() => [...document.querySelectorAll('main .bg-white')].find((e) => /^Di bawah standar/.test(e.innerText.trim())), 'Jumlah perangkat yang perlu upgrade atau diganti.'), pura('#spExport', 'Tekan <b>Export</b> untuk laporan ke atasan.', berkas)]],
    asetku: ['my-asset', () => [lihat('main .bg-gradient-to-r,main .rounded-xl', 'Ini perangkat yang terdaftar atas nama Anda.'), klik(() => [...document.querySelectorAll('.asset-tab-btn')].find((b) => /Hardware/.test(b.innerText)), 'Tekan <b>Hardware</b> untuk melihat spesifikasinya.'), pura('[data-print-asset]', 'Tekan <b>Print</b> untuk mencetak lembar detailnya.', cetak)]],

    masuk: ['stock', () => [klik('#btnIn', 'Tekan <b>Barang Masuk</b>.', { ok: buka }), isi('#trxCat', op('Mouse'), 'Pilih jenis barangnya.'), isi(M('item_name'), 'Logitech B100', 'Ketik nama barangnya.'), isi(M('qty'), '10', 'Ketik jumlahnya.'), simpan(), lihat('main table', 'Sisa stok langsung bertambah.')]],
    keluar: ['stock', () => [klik('#btnOut', 'Tekan <b>Barang Keluar</b>.', { ok: buka }), isi('#trxCat', op('Mouse'), 'Pilih jenis barangnya.'), isi('#trxPick', (e) => e.value || e.options[0].value, 'Pilih barangnya dari yang pernah dicatat masuk.'), isi(M('qty'), '1', 'Ketik jumlahnya.'), isi(M('user_id'), op('Budi'), 'Pilih penerimanya.'), simpan(), lihat('main table', 'Stoknya berkurang. Berita acaranya bisa dicetak dari riwayat transaksi.')]],
    lokasi: ['stock', () => [klik('[data-stab=devices]', 'Buka <b>Aset IT Stok</b>.'), klik('[data-assetloc]', 'Tekan <b>Ubah Lokasi</b>.', { ok: buka }), isi(M('location'), 'Gudang IT, Rak A1', 'Ketik tempat simpan yang baru.'), simpan()]],
    serah: ['stock', () => [klik('[data-stab=devices]', 'Buka <b>Aset IT Stok</b>.'), klik('[data-handover]', 'Tekan <b>Serahkan ke User</b>.', { ok: buka }), isi('#modal select', op('Siti'), 'Pilih penerimanya.'), klik(() => { const b = [...document.querySelectorAll('#modal form button')].filter(tampak); return b[b.length - 1]; }, 'Simpan. Statusnya menjadi Digunakan dan tercatat di Mutasi Aset.', { ok: tutup })]],

    pantau: ['cctv', () => [lihat('main .grid', 'Jumlah kamera yang online dan mati saat ini.'), lihat(() => [...document.querySelectorAll('main .grid')][1], 'Kamera bermasalah tampil paling depan, lengkap dengan lama matinya.'), klik('#cCheck', 'Tekan <b>Cek Sekarang</b> untuk memeriksa ulang.')]],
    cek: ['cctv', () => checklist([klik('[data-ctab=checklist]', 'Buka <b>Checklist</b>.')])],
    rekap: ['cctv', () => [klik('[data-ctab=report]', 'Buka <b>Rekap Bulanan</b>.'), isi('#rpMonth', (e) => e.options[1].value, 'Pilih bulannya.'), lihat('main table', 'Periksa rekapnya. Hari libur ditandai L.'), pura('[data-print]', 'Tekan <b>Cetak</b>. Hasilnya satu halaman A4 per NVR.', cetak)]],
    map: ['cctv', () => [klik('[data-ctab=map]', 'Buka <b>Map CCTV</b>.'), klik('#mapEdit', 'Tekan <b>Edit posisi</b>.'), klik('#mapSvg [data-mp]', 'Tekan satu titik kamera. Titik juga bisa digeser.', { ok: () => !!$('#mapDir') }), lihat('#mapDir', 'Arah pandang kameranya diatur di sini.'), klik('#mapEdit', 'Sudah pas? Tekan lagi untuk selesai mengatur.')]],
    cekjar: ['network', () => [klik('[data-ntab=check]', 'Buka <b>Cek jaringan</b>.', { jika: () => !$('#btnCheck') }), klik('#btnCheck', 'Tekan <b>Cek sekarang</b>.'), lihat('main table', 'Statusnya terisi satu per satu: Normal, Lambat atau Mati.')]],
    hubung: ['network', () => [klik('[data-ntab=links]', 'Buka <b>Data koneksi</b>.'), isi(() => [...document.querySelectorAll('[data-lpar]')].filter(tampak)[4], (e) => e.options[2].value, 'Pilih switch atau router tempat perangkat ini tersambung.'), isi(() => [...document.querySelectorAll('[data-lport]')].filter(tampak)[4], 'eth5', 'Ketik port di switch-nya.'), klik('#lkSave', 'Tekan <b>Simpan</b>. Gambar topologi ikut berubah.')]],
    scanjar: ['network', () => [klik('[data-ntab=scan]', 'Buka <b>Scan jaringan</b>.'), isi('#sNet', (e) => e.value, 'Pilih subnet-nya.'), klik('#btnScan', 'Tekan <b>Mulai scan</b>.', { ok: () => document.querySelectorAll('#sRows tr').length > 1, lama: 9000 }), lihat('#sSum', 'Perangkat yang tidak terdaftar aktif di jaringan, tetapi belum ada di data aset.')]],
    ceku: ['cctv', () => checklist([])],

    ext: ['phone-ext', () => [isi('#extQ', 'Finance', 'Ketik nomor, nama atau departemen.'), pura('#extCsv', 'Tekan <b>Export</b> untuk mengunduh daftarnya.', berkas)]],
    sign: ['signature', () => [isi('#sigName', (e) => e.value, 'Periksa nama Anda.'), isi('#sigPhone', '081200000088', 'Ketik nomor handphone. Otomatis diubah ke format +62.'), pura('#sigDownload', 'Periksa pratinjaunya, lalu tekan <b>Download JPG</b>. Gambarnya dipasang di aplikasi email.', berkas)]],
    nametag: ['nametag', () => [isi('#ntNick', 'Budi', 'Ketik nama panggilan.'), isi('#ntRole', (e) => e.value || 'Staff', 'Periksa jabatannya.'), pura('#ntPrint', 'Tekan <b>Cetak</b>. Pilih kertas F4, Landscape, skala 100%.', cetak)]],
    sandi: [null, () => { const lama = D.db.users.find((u) => u.id === D.sesi()).username + '123'; return [klik('#btnUserMenu', 'Tekan ikon akun di kanan atas.', { ok: () => tampak($('#btnChangePw')) }), klik('#btnChangePw', 'Tekan <b>Akun Saya</b>.', { ok: buka }), isi(M('old'), lama, 'Ketik password sekarang. Untuk latihan, tekan Isikan contoh.'), isi(M('new1'), 'contoh-baru1', 'Ketik password baru, paling sedikit 6 karakter.', { ok: (e) => e.value.length > 5 }), isi(M('new2'), 'contoh-baru1', 'Ketik sekali lagi.', { ok: (e) => e.value === $(M('new1')).value }), simpan()]; }],

    user: ['users', () => [klik('#btnAddUser', 'Tekan <b>Tambah User</b>.', { ok: buka }), isi(M('full_name'), 'Rudi Hartono', 'Ketik nama lengkapnya.'), isi(M('username'), 'rudi', 'Buat username tanpa spasi.'), isi(M('email'), 'rudi@contoh.co.id', 'Ketik emailnya.'), isi(M('department'), 'Gudang', 'Pilih departemennya.'), isi(M('position'), 'Staff', 'Ketik jabatannya.'), isi(M('password'), 'latihan123', 'Buat password login, paling sedikit 6 karakter.', { ok: (e) => e.value.length > 5 }), klik('#btnGenPcPw', 'Tekan <b>Generate</b> untuk membuat password PC.', { ok: () => !!$('#uPcPw').value }), simpan()]],
    atur: ['settings', () => [isi('#setName', 'IT Kantor Pusat', 'Ketik nama sistemnya.'), isi('main [name=asset_prefix]', 'KPS', 'Ketik awalan nomor aset, misalnya singkatan perusahaan.'), klik(B('Simpan', 'main'), 'Tekan <b>Simpan</b>. Nama di kiri atas langsung berubah.')]],
  };
  const LAMA = {};
  const luar = !!window.DEMO_LATIHAN;   // dibuka dari aplikasi asli (folder latihan/)

  function latih(id) {
    const l = LANGKAH[id]; if (!l) return;
    D.closeModal(); D.mulaiLatihan(); document.documentElement.classList.add('lat');
    if (l[2]) l[2]();
    LAMA.id = Math.max(...D.db.tickets.map((t) => t.id)); LAMA.aset = D.db.assets.length;
    const rute = l[0] || (window.UX.admin ? 'dashboard' : 'my-asset');
    if (D.route() === rute) D.render(); else D.go(rute);
    const bersih = () => { D.akhiriLatihan(); document.documentElement.classList.remove('lat'); };
    const keluar = () => { if (luar) { location.href = '../panduan.php'; return; } bersih(); pulang(); D.toast('Latihan ditutup. Data Anda tidak berubah.'); };
    const pulang = () => { if (D.route() === 'panduan') D.render(); else D.go('panduan'); };
    setTimeout(() => T.jalan({
      judul: P.judul(id), L: l[1](), batal: keluar,
      habis: () => setTimeout(() => {
        P.selesai(id); const b = P.berikut(id), n = P.jumlah();
        if (!luar) { bersih(); pulang(); } else D.closeModal();
        setTimeout(() => window.UX.dialog(b ? 'Latihan selesai' : 'Semua latihan selesai', `<p>${window.UX.esc(P.judul(id))} sudah bisa. Data Anda tidak berubah.</p><p class="dh-ket" style="margin-top:8px">${n[0]} dari ${n[1]} latihan selesai.</p>`,
          (luar ? '<a class="ux-btn" href="../panduan.php">Kembali ke Panduan</a>' : `<button type="button" class="ux-btn" data-ux="tutup">${b ? 'Nanti saja' : 'Tutup'}</button>`) + (b ? `<button type="button" class="ux-btn go" data-pd="coba" data-v="${b[0]}">Lanjut: ${window.UX.esc(b[3][0])}</button>` : '')), 120);
      }, 700),
    }), 250);
  }
  T.latih = latih; T.LANGKAH = LANGKAH;

  if (luar) {
    const q = new URLSearchParams(location.search), peran = q.get('peran') === 'user' ? 'user' : 'admin';
    D.masuk(peran); D.render();
    if (LANGKAH[q.get('coba')]) latih(q.get('coba')); else location.replace('../panduan.php');
  } else {
    // Demo publik: tawarkan tur saat pertama kali masuk.
    let peran = '';
    D.usai = () => { const p = window.UX.admin ? 'a' : 'u'; if (peran === p || document.documentElement.classList.contains('lat')) return; peran = p; setTimeout(() => P.sambut(), 500); };
    if (window.UX.menu) { D.render(); }
  }
})();
