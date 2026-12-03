# RUANG TKA BAHASA INDONESIA — SMP
**Belajar, Berlatih, Berpikir, dan Siap Menghadapi TKA.** Design by Erri Sinaga Suara Guru.

## Arsitektur
React + TypeScript + Vite → Supabase Auth (siswa anonim; guru email/password yang diotorisasi admin) → RPC PostgreSQL → tabel `smp_*` dengan RLS aktif dan akses tabel langsung ditolak. Penilaian server-side; opsi diacak dengan ID stabil; kelas dan hasil dipisahkan berdasarkan auth.uid(). Materi tersedia tanpa login. Simulasi, riwayat, progres, dan dasbor memerlukan backend. Semua tabel diberi awalan smp_ untuk menghindari perubahan data SD yang sudah ada.

## Instalasi lokal
1. Instal Node.js 22 dan npm. Ekstrak ZIP, masuk ke folder proyek.
2. Jalankan `npm install`, `npm test`, `npm run build`, `npm run dev`.
3. Salin `.env.example` ke `.env.local`; isi URL proyek dan **publishable key** dari Supabase Dashboard → Connect / Settings API. Jangan gunakan service_role/secret.
4. Di Supabase SQL Editor, jalankan isi `supabase/migrations/20261203000100_smp.sql` satu kali, kemudian `supabase/seed.sql`. Jalankan `supabase/tests/verify.sql`. Jangan jalankan migration ulang di database yang sama tanpa mengecek status. Seed tidak menimpa data lama.
5. Auth → Sign In / Providers: aktifkan Anonymous Sign-Ins dan Email. Konfigurasikan CAPTCHA, rate limit dan email sesuai kebutuhan. Akun siswa terikat browser; jangan hapus penyimpanan browser jika ingin melanjutkan. Tidak perlu email siswa.
6. Buat pengguna guru melalui Authentication → Users → Add user (email/password, verifikasi sesuai kebijakan sekolah). Salin UUID pengguna. Di SQL Editor jalankan (ganti UUID dan nama):
```sql
insert into public.smp_profil(id,nama,peran) values ('UUID-GURU','Nama Guru','guru');
insert into public.smp_guru(id) values ('UUID-GURU');
```
7. Login guru, buat kelas (misalnya IX A), bagikan kode hanya kepada kelas yang bersangkutan. Siswa memilih tingkat, memasukkan nama rombel persis dan kode. Laporan dapat dibuka dari perangkat guru lain menggunakan akun yang sama.

## GitHub Pages
Gunakan repository BARU `ruang-tka-bahasa-indonesia` agar situs lama tidak terganti. Upload seluruh isi folder (termasuk `.github` dan file dot), bukan folder pembungkus. Jangan upload `.env.local`, node_modules atau data siswa. Pilih branch `main`. Di Settings → Pages → Build and deployment → Source pilih **GitHub Actions**. Di Settings → Secrets and variables → Actions → Variables buat `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`. Publishable key adalah publik; bukan service role. Workflow `.github/workflows/deploy.yml` akan build, test dan deploy. Jika perlu jalankan ulang lewat tab Actions. Tunggu status hijau, buka URL yang benar-benar diberikan deployment. Base path otomatis menggunakan nama repository GitHub; default lokal /ruang-tka-bahasa-indonesia/. 

## Alur & penskoran
Beranda → Materi (empat modul, latihan, refleksi) → Masuk kelas → Simulasi 30 soal/60 menit → Hasil & pembahasan → Riwayat. Guru → Login → Kelas → laporan → filter siswa → CSV atau Cetak / Simpan PDF melalui dialog cetak browser. Soal kompleks dinilai benar hanya jika semua bagian tepat; 1 poin per soal, nilai = benar/30×100. Pilihan dan soal diacak; kuota kompetensi 8/8/7/7 dan tipe 10/10/10. Timer server menetapkan batas; ketika habis, hanya draft server terakhir yang dinilai. Sesi aktif dapat dilanjutkan dari browser yang sama. Bank soal merupakan latihan, bukan ujian berisiko tinggi: kunci pada file seed/fixture akan terlihat bila repository publik. Gunakan repo privat bila perlu dan sesuai paket GitHub Pages. Jangan menyimpan data identitas di GitHub. 

## Pengujian dan batasan
`npm test` memverifikasi bank, modul, 1.000 sesi acak, stabilitas ID/kunci dan penilaian lokal. `npm run build` memerlukan pemasangan paket. Verifikasi SQL & tes end-to-end dengan dua guru berbeda dan dua siswa sebelum kelas nyata. Situs SD/MI dan tabel lamanya tidak diubah; migration dan seed SMP telah dipasang dengan prefix terisolasi. PDF melalui dialog cetak browser, bukan generator PDF server. Latihan modul bisa digunakan tanpa login, namun progres hanya tersimpan bila backend tersambung. Tidak ada lampiran kisi-kisi terpisah pada permintaan; empat subkompetensi pada prompt menjadi acuan. Tidak ada klaim deployment sebelum Actions/URL diverifikasi.

## Status backend yang telah dipasang
Pada 3 Desember 2026, 11 tabel SMP terisolasi dan 60 soal serta 4 materi sudah dipasang ke proyek Supabase pengguna yang aktif. Verifikasi database berhasil: RLS aktif pada 11 tabel, akses langsung kunci dan helper internal ditolak, serta transaksi pengujian dua guru/dua siswa berhasil (seluruh data uji di-rollback). ID opsi bersifat unik dan tidak menandai jawaban benar. Jika memakai proyek Supabase yang sudah dipasang, **jangan jalankan migration atau seed ulang**. Buat akun guru SMP dengan langkah 6. Penyimpanan akun siswa terkait browser; proteksi CAPTCHA memerlukan integrasi token CAPTCHA jika diaktifkan, sehingga jangan aktifkan tanpa menyesuaikan frontend; terapkan rate limit dan kebijakan sekolah sebelum penggunaan luas. Versi offline `offline/latihan-offline.html` adalah latihan lokal tanpa login dan tidak disebarkan lewat deployment Vite, karena memuat kunci jawaban. 
