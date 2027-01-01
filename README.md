<img src="assets/img/pinait-logo.svg" alt="PinaIT" width="160">

# PinaIT: IT Asset Management

Sebelumnya bernama ASKER IT Asset.

**Aplikasi web inventaris aset IT, ticketing helpdesk, dan stok barang untuk tim IT perusahaan.**

🔗 **Live demo:** <https://reksa-yp.github.io/it-asset-management-demo/>

⬇️ **Unduh aplikasi (open source, lisensi MIT):** <https://reksa-yp.github.io/it-asset-management-demo/unduh.html>
— atau langsung file ZIP-nya: [`pinait.zip`](https://github.com/reksa-yp/it-asset-management-demo/releases/latest/download/pinait.zip) (versi terbaru dari halaman [Releases](https://github.com/reksa-yp/it-asset-management-demo/releases)) (PHP + MySQL, siap dipasang di XAMPP atau hosting seperti Hostinger/cPanel).

📘 **Panduan penggunaan (PDF, 47 halaman):** [`download/Panduan-Penggunaan-ASKER-IT-Asset.pdf`](download/Panduan-Penggunaan-ASKER-IT-Asset.pdf) — fungsi setiap menu dan cara menggunakannya. File ini juga ada di dalam ZIP. Gambar di PDF masih memakai tampilan lama; panduan terbaru ada di menu **Panduan** di dalam aplikasi.

> Demo ini berjalan 100% di browser dengan **data contoh fiktif**. Silakan tambah, ubah, atau hapus data —
> perubahan hanya tersimpan di browser Anda dan bisa dikembalikan lewat tombol **Reset data demo**.

---

## Coba Langsung

| Peran | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| User  | `user`  | `user123`  |

Atau klik **Masuk sebagai Admin / User** di halaman login. Tombol **Coba sebagai User/Admin** di baris atas
memudahkan berpindah peran — misalnya buat tiket sebagai User, lalu proses tiketnya sebagai Admin.

## Fitur Utama

**Terbaru**
- **Panduan interaktif**: tur singkat mengenal menu, 29 latihan untuk admin, dan 10 untuk user. Tombolnya ditekan sendiri, dipandu langkah demi langkah,
  memakai data contoh sehingga data asli tidak berubah. Ada di menu **Panduan** dan tombol **Bantuan** di setiap halaman.
- **Tampilan baru**: menu dikelompokkan di atas (di HP menjadi tombol di bawah layar), pencarian cepat **Ctrl+K**, dashboard yang diawali tiket belum selesai,
  dan tiga pilihan warna (putih, navy, gelap).

**Admin**
- **Dashboard** — total aset, antrian tiket, grafik aset per jenis, peringatan aset yang *harus upgrade* dan stok menipis.
  Kartu **Perbaikan Selesai Hari Ini** bisa diklik untuk melihat tiket mana saja yang diselesaikan hari ini.
- **Aset** — pencarian & filter, banyak software per aset, isian khusus Tablet, detail & cetak.
  🆕 **Nomor aset dibuat otomatis saat Simpan** (`PREFIX/DEPT/JENIS/001`), tetap bisa diubah saat edit.
  🆕 **Aksesoris diisi per baris** (Nama + Brand/Type). 🆕 Kolom **Jabatan** mengikuti data user.
- **Import Aset + User sekaligus** — satu template Excel: satu baris = satu aset beserta penggunanya.
- **Kategori Aset** yang bisa dikustomisasi.
- **Management User** — departement, role, data login PC. 🆕 Isian **Jabatan** dan tombol **Generate Password PC**
  (pola 3 huruf + angka + simbol, contoh `kMa249$`).
- **Ticketing IT** — status Menunggu → Proses → Selesai, rincian pengerjaan & hasil pengecekan.
  🆕 Daftar tiket menampilkan **tanggal selesai, lama pengerjaan, dan Riwayat Update** (siapa mengubah status dan kapan).
- **Stok Barang** — barang masuk/keluar, rekap per kategori & per user, stok aset IT otomatis, serah terima ke user.
- 🆕 **Mutasi Aset** — pemindahan aset antar pengguna atau kembali ke stok, lengkap dengan **Berita Acara** siap cetak.
  Serah terima dari menu Stok juga tercatat di sini.
- 🆕 **Aset Rusak** — daftar aset rusak, lokasi penyimpanan, dan status perbaikannya.
- 🆕 **Export Audit** — pilih sendiri sumber data dan kolom yang diminta auditor, saring per jenis aset/departement, lalu export.
- 🆕 **Ganti Password PC** — membuat password baru yang **berbeda untuk tiap aset**, daftar kerja untuk di-export,
  lalu **Terapkan ke sistem**.
- **Pengaturan Sistem** — nama sistem, logo, dan prefix nomor aset.
- 🆕 **Kop Surat** — logo, ornamen, nama, dan alamat perusahaan diatur admin, lalu dicetak di **setiap halaman** dokumen
  (Print dan PDF) serta di bagian atas file Excel. Zona waktu untuk tulisan "Dibuat pada" bisa dipilih (WIB/WITA/WIT).
- 🆕 **Scan QR aset** — QR pada label berisi alamat detail aset, bisa dipindai dengan kamera HP atau scanner USB.
  Tombol Scan QR ada di Dashboard dan menu Aset.
- 🆕 **File Excel seragam** — semua export dan template import memuat logo, judul otomatis (mis. *Data Desktop PC dan Laptop*),
  tanggal dibuat, jumlah data, dan kolom **No**. Judul kolom di baris 8; import mengenali susunan baru maupun file lama.
- 🆕 **Filter Lokasi** di daftar aset, dan **tombol VNC** di samping IP aset untuk membuka TightVNC Viewer dari PC admin.
- 🆕 **CCTV** — status kamera dibaca langsung dari NVR Hikvision/Dahua (atau IP kamera) dan tampil **realtime**, dengan **live preview & video dari RTSP sub-stream**,
  log CCTV mati, pop-up web (≥ 10 menit) dan **email jika kamera mati ≥ 30 menit**, **checklist digital** Pagi & Sore pengganti form kertas
  (hari libur Sabtu/Minggu & libur nasional bisa diatur), laporan petugas, **List View** dengan snapshot kamera,
  import CCTV/NVR dari Excel, dan **rekap bulanan per NVR yang bisa dicetak langsung, disimpan PDF, atau di-export Excel** (VIEW CCTV selebar kertas + daftar kamera, rekap 1 halaman A4 per NVR, log CCTV mati).
- 🆕 **Ext Telepon** — daftar nomor extension kantor (admin & user), siap cetak/PDF/Excel.
- 🆕 **Jaringan** — cek koneksi semua aset ber-IP sekali klik (ping + cek port bila ping diblokir), deteksi switch diduga mati,
  **topologi otomatis** dari data "Terhubung ke" dengan semua IP perangkat, **kotak per lokasi**, **warna kabel per switch/router**,
  mode **Geser bebas** seperti Visio (posisi tersimpan), scan subnet untuk menemukan perangkat yang belum terdaftar, serta cetak/PDF berkop.
- 🆕 **Pengajuan Khusus** — user dan admin mengajukan perangkat baru atau penggantian (foto wajib untuk penggantian), status Menunggu/Disetujui/Ditolak/Selesai, catatan admin, cetak, aksi massal, pop-up dan notifikasi untuk admin.
- 🆕 **Map CCTV** — denah CCTV interaktif (tab di menu CCTV): titik kamera dan switch PoE, arah dan sudut pandang sampai 360°, warna per NVR, penanda CCTV baru, titik rencana, impor dari PDF, cetak/PDF A4/A3 dengan daftar kamera per NVR.
- 🆕 **Nametag Tamu** — cetak banyak nametag meja tamu sekaligus (15 × 19,99 cm, F4/Legal), tempel dari Excel.
- 🆕 **Stok** — ubah lokasi aset stok dan Berita Acara untuk beberapa transaksi sekaligus.
- 🆕 **Terjemahan otomatis English** — teks bebas ikut diterjemahkan saat bahasa aplikasi English.
- 🆕 **Perangkat Jaringan & Printer** — form dan import Excel khusus switch/hub/router/AP: banyak IP per router, port `eth`/`sfp`,
  port uplink dua sisi, dan koneksi tambahan (mis. NVR dengan 2 LAN). Printer: koneksi USB/LAN dan milik perusahaan/sewa.
- 🆕 **Akses tambahan user** — Tablet (QME) dan **Checklist CCTV** (mis. Security), dicentang di Management User.

**User**
- **Aset Saya** — detail perangkat, riwayat perbaikan, dan riwayat upgrade.
- **Buat & batalkan tiket**, serta **Antrian Ticket** untuk melihat posisi tiket.

**Admin & User** 🆕
- **Signature Email** — membuat gambar signature email (JPG). Nama, departemen, dan jabatan terisi otomatis;
  logo, telepon, dan alamat perusahaan diatur admin, dan **warna signature otomatis mengikuti warna logo**.
- **Menu akun di ikon user (pojok kanan atas)** — menampilkan jabatan, departement, email, dan **Ganti Password** login.

## Cara Memasang

Satu ZIP untuk semua server. Di langkah pertama installer pilih **sistem operasi** (Windows / Linux), **jenis server** (server lokal, VPS, atau shared hosting), dan **database** (MySQL / MariaDB); petunjuk database, pengaturan awal, dan langkah lanjutan menyesuaikan pilihan itu. Untuk server lokal & VPS installer juga bisa membuatkan user database khusus aplikasi. Langkah per jenis server: [halaman unduh](https://reksa-yp.github.io/it-asset-management-demo/unduh.html) atau `PANDUAN_INSTALASI.md` di dalam ZIP.

**Di komputer/server lokal (XAMPP):** ekstrak ZIP ke `C:\xampp\htdocs\pinait`, jalankan Apache & MySQL,
buka `http://localhost/pinait/`, isi formulir instalasi, lalu hapus `install.php`.

**Langsung di hosting (Hostinger, cPanel, dan sejenisnya):**

1. Di panel hosting, pilih **PHP 8.1+** dan aktifkan ekstensi `pdo_mysql`, `mbstring`, `gd`, `zip`, `curl`.
2. **Buat database dulu** (Hostinger: Databases → Management; cPanel: *MySQL Database Wizard*, centang ALL PRIVILEGES).
   Catat nama database, user, dan password. Biasanya ada awalan, misalnya `u123456789_aset`.
3. File Manager → `public_html` → upload `pinait.zip` → **Extract**.
   Untuk dipasang di domain utama atau subdomain, pindahkan *isi* folder `pinait` ke root domain itu.
4. Buka `https://domainanda.com/pinait/`, lalu isi host `localhost`, nama database dan user **lengkap dengan awalannya**,
   dan akun admin pertama → **Instal sekarang**. Jika ada folder yang belum bisa ditulis, set `config/`, `includes/data/`, `assets/uploads/` ke `755`.
5. Hapus `install.php` dan aktifkan SSL/HTTPS (dibutuhkan juga untuk scan QR dengan kamera HP).

> Di hosting, aplikasi mendeteksi lokasi server secara otomatis. NVR bisa dihubungkan lewat **IP publik / DDNS**, **Cloudflare Tunnel**,
> atau **Agen Kantor** (script kecil di 1 PC kantor, tanpa IP publik / port forwarding / VPN); live preview memakai snapshot bila tidak ada ffmpeg,
> dan cek otomatis memakai Cron Job. Tab Cek & Scan di menu Jaringan muncul bila Agen Kantor aktif.
> Panduan lengkap ada di `PANDUAN_INSTALASI.md` di dalam ZIP.

## Teknologi

| Aplikasi asli | Versi demo (repo ini) |
|---|---|
| PHP 8 (native, PDO) · MySQL / MariaDB | HTML + JavaScript (tanpa server) |
| TailwindCSS · PhpSpreadsheet (Excel) · Dompdf (PDF) | TailwindCSS · data di `localStorage` |
| Installer web, multi-bahasa (ID/EN), RBAC admin/user | Di-hosting gratis di GitHub Pages |

Fitur yang hanya ada di aplikasi asli: export Excel/PDF lengkap, kop surat dokumen, scan QR aset, filter lokasi, tombol VNC,
backup database otomatis, installer web.
(Import Aset + User di demo memakai SheetJS dari CDN, jadi perlu koneksi internet.)

## Screenshot

| Dashboard | Panduan interaktif |
|---|---|
| ![Dashboard](screenshots/02-dashboard-admin.jpg) | ![Latihan dipandu langkah demi langkah](screenshots/20-latihan-langkah.jpg) |

| Topologi Jaringan | Geser Bebas |
|---|---|
| ![Topologi Jaringan](screenshots/17-jaringan-topologi.jpg) | ![Geser Bebas](screenshots/18-jaringan-geser-bebas.jpg) |

| Mutasi Aset | Export Audit |
|---|---|
| ![Mutasi Aset](screenshots/09-mutasi-aset.jpg) | ![Export Audit](screenshots/10-export-audit.jpg) |

| Ganti Password PC | Signature Email |
|---|---|
| ![Ganti Password PC](screenshots/11-ganti-password-pc.jpg) | ![Signature Email](screenshots/12-signature-email.jpg) |

| Dokumen berkop (aplikasi asli) |
|---|
| ![Dokumen berkop](screenshots/13-dokumen-berkop.jpg) |

Tangkapan layar lain ada di folder `screenshots/`.

---

## Setup GitHub Pages (tanpa install apa pun)

1. Login di <https://github.com> → tombol **+** → **New repository**.
   - Repository name: `it-asset-management-demo`
   - Pilih **Public** → **Create repository**
2. Klik **uploading an existing file**, lalu seret **isi** folder demo ini
   (`index.html`, folder `assets`, folder `screenshots`, `README.md`) → **Commit changes**.
3. **Settings** → **Pages** → Source: **Deploy from a branch** → Branch **main**, folder **/ (root)** → **Save**.
4. Tunggu 1–2 menit. Alamat demo: `https://USERNAME-GITHUB-ANDA.github.io/it-asset-management-demo/`
5. Edit `README.md` ini di GitHub (ikon pensil) dan ganti alamat **Live demo** di bagian atas.
6. Di halaman utama repo, klik ⚙️ di samping **About** → centang **Use your GitHub Pages website**,
   supaya link demo tampil di bagian atas repo.

**Mengubah data contoh:** edit `assets/js/data.js`, lalu naikkan angka `version` supaya pengunjung
lama otomatis mendapat data baru.

---

© Copyright by ASKER
