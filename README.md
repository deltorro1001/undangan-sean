# Undangan Khitanan Modern Minimalist

## Menjalankan di VS Code
1. Instal Node.js versi LTS.
2. Buka folder proyek ini di VS Code.
3. Buka Terminal > New Terminal.
4. Jalankan `npm install`.
5. Jalankan `npm run dev`.
6. Buka alamat localhost yang ditampilkan terminal (biasanya http://localhost:5173).

## Mengubah isi undangan
Edit `src/config.js` untuk nama anak, orang tua, tempat, dan alamat. Kartu Google Maps mencari lokasi dari `address`. Untuk menentukan titik yang lebih presisi, tambahkan `mapsQuery` dengan koordinat acara. Sesuaikan `date` (format ISO 8601 dengan zona waktu) untuk hitung mundur serta `dateLabel` dan `timeLabel` untuk teks yang dilihat tamu.

## Personalisasi tamu
Tambahkan `?to=Nama%20Tamu` pada URL undangan. Gunakan URL yang sudah dipublikasikan saat mengirim undangan kepada tamu.

## Rekening hadiah khitanan
Isi `name`, `accountNumber`, dan `holder` untuk setiap rekening pada daftar `banks` di `src/config.js`. Simpan nomor rekening sebagai teks agar nol di depan tetap tampil.

## Catatan penting
- RSVP saat ini adalah DEMO: data disimpan di localStorage browser pengunjung, belum terkirim ke pemilik acara. Untuk RSVP sungguhan, tambahkan backend seperti Supabase atau Firebase.
- Deploy dapat dilakukan ke Vercel atau Netlify setelah menjalankan `npm run build`.


## Mengirim undangan personal

Buka `?admin=1` pada alamat undangan, isi nama tamu, lalu salin tautan atau buka pesan di WhatsApp. Pilih kontak dan kirim pesan dari WhatsApp. Halaman pengirim ini berjalan di browser tanpa akun admin dan tidak menyimpan daftar tamu.
