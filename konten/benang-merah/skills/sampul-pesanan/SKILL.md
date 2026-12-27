---
name: sampul-pesanan
description: Alur membuat sampul buku untuk setiap pesanan penerbitan di Penerbit Benang Merah, mulai dari data penulis sampai file siap cetak. Pakai saat Kak Deny menyebut ada pesanan atau naskah baru, minta "buatkan sampul/cover" untuk seorang penulis, minta pilihan cover, revisi sampul, atau file cover siap cetak. Bukan untuk konten feed/reels.
---

# Sampul Pesanan — Penerbit Benang Merah

Template dan mesin render ada di `konten/benang-merah/sampul/template/`
(`sampul.html` + `render.js`). Setiap pesanan punya folder sendiri:
`konten/benang-merah/sampul/pesanan/<slug-judul>/data.json`.
Contoh lengkap: `pesanan/contoh-rumah-di-ujung-gang/`.

## Aturan tetap
- **Jangan pernah menjanjikan ISBN.** Isi kolom `isbn` hanya kalau nomornya sudah resmi dipegang. Kalau kosong, kotak barcode tidak dicetak.
- Gaya visual mengikuti Benang Merah: gouache kasar, krem #F3EEE4, merah #C8321E, Instrument Serif + Jost, motif benang merah.
- Logo penerbit selalu ada di belakang, dan tanda "Penerbit *Benang Merah*" ada di depan. Keduanya sudah otomatis.
- Lebar punggung dihitung otomatis. Sebelum naik cetak, **konfirmasi angkanya ke percetakan** karena tebal kertas tiap percetakan berbeda.
- Sampul yang menampilkan wajah atau nama orang sungguhan hanya boleh dibuat dengan izin penulis.

## Paket sampul → apa yang dikerjakan
| Paket | Harga | Isi | Revisi |
|---|---|---|---|
| Rapi | 50rb | template: pilih 1 dari 3 gaya + palet + ilustrasi dari pustaka aset | ikut paket penerbitan (Pemula 1×) |
| Khas | 100rb | template + ilustrasi utama digambar khusus (gaya gouache Benang Merah) | Penulis 2× |
| Request | 150rb | konsep bebas dari penulis, digambar khusus, bisa keluar dari template | Pujangga 3× |
Revisi tambahan di luar paket: 25rb per revisi.

## Langkah 1 — Minta data dari penulis
Kirim daftar ini ke Kak Deny untuk diteruskan ke penulis (boleh lewat WA):

**Wajib**
1. Judul buku (dan subjudul/tagline, kalau ada)
2. Nama penulis seperti yang ingin dicetak
3. Genre/jenis: novel, kumpulan cerpen, antologi puisi, esai, nonfiksi, buku anak, dll.
4. Jumlah halaman isi **setelah layout** (kalau belum di-layout, perkiraan: halaman Word A4 × 1,6 ≈ halaman A5)
5. Ukuran buku: A5 (standar), 14×20, 13×19, B5, atau A6
6. Jenis kertas isi: bookpaper (standar), HVS 70, HVS 80
7. Sinopsis untuk sampul belakang (80–150 kata)
8. Paket sampul: Rapi / Khas / Request

**Opsional**
9. Kutipan pendek dari isi buku untuk sampul belakang (1–2 kalimat)
10. Tentang penulis (2–3 kalimat)
11. Suasana atau warna yang diinginkan, plus 1–3 benda/simbol penting di cerita
12. Referensi sampul yang disukai (untuk paket Request)
13. Nomor ISBN, hanya kalau sudah resmi dipegang

## Langkah 2 — Buat folder & data.json
`slug` = judul huruf kecil dengan tanda hubung. Isi `data.json`:
```json
{
 "judul": "...", "subjudul": "...", "penulis": "...", "genre": "Novel",
 "halaman": 136, "ukuran": "A5", "kertas": "bookpaper",
 "paket_sampul": "Rapi", "gaya": "klasik", "palet": "merah",
 "ilustrasi": ["rumah", "kucing", "lampu jalan"],
 "kutipan": "...", "sinopsis": "paragraf 1\n\nparagraf 2", "tentang_penulis": "...", "isbn": ""
}
```
- `gaya`: `klasik` (judul serif besar di atas kertas krem, ilustrasi di tengah) · `ilustrasi` (panel ilustrasi penuh di atas, judul di bawah) · `tipografi` (blok warna dengan judul raksasa, ilustrasi kecil)
- `palet`: `merah` · `teal` · `sage` · `senja` · `malam`. Sesuaikan dengan suasana: hangat→senja/merah, tenang→sage, misteri/malam→malam/teal.
- `ilustrasi`: 1–4 nama dari pustaka aset (item pertama jadi ilustrasi utama). Nama harus persis:
  - Alam: pohon rindang, cemara, pohon gugur, gunung, awan, matahari, bunga, semak, batu, sungai, ombak laut, pohon kelapa, sawah, kaktus, jamur, daun gugur
  - Langit: bulan sabit, bintang, awan hujan, petir, pelangi, salju, senja, planet
  - Ruang: meja kerja, kursi, lampu meja, rak buku, jendela, pintu, tanaman pot, mesin ketik, laptop, cangkir kopi, jam dinding, papan naskah
  - Benda: buku terbuka, tumpukan buku, amplop surat, gulungan benang, gunting, lilin, payung, kacamata, naskah & stempel, pena bulu & tinta, bohlam ide, jam pasir, kunci tua, paket buku, mesin cetak
  - Hewan: kucing, anjing, burung, kelinci, ikan koi, kupu-kupu, burung hantu, kura-kura, badak, bebek, rubah, beruang, siput, lebah
  - Bangunan: rumah, toko buku, perpustakaan, lampu jalan, bangku taman
  - Kendaraan: sepeda, becak, kereta api, mobil, skuter, bus, perahu, balon udara
  - Makanan: teh hangat, roti, kue pudak, es teh, gorengan
  Kalau render memberi "peringatan: aset tidak ada", nama asetnya salah ketik. Untuk paket Khas/Request, gambar ilustrasi baru dengan helper `feed/lib.js` (`paint`, `pp`, `ln`), tambahkan ke `feed/aset*.js`, lalu pakai namanya.

## Langkah 3 — Pilihan cover untuk klien
```bash
cd konten/benang-merah/sampul
node template/render.js pesanan/<slug>/data.json --pilihan
```
Hasilnya `pilihan-klasik.png`, `pilihan-ilustrasi.png`, dan `pilihan-tipografi.png` (sampul depan). **Lihat ketiganya sendiri** sebelum dikirim. Cek judul tidak terpotong, ilustrasi tidak menabrak teks, dan warna ilustrasi tidak tenggelam di latar. Kalau ada masalah, ganti palet atau ilustrasinya. Kirim 2–3 pilihan terbaik ke Kak Deny dengan satu kalimat penjelasan per pilihan.

## Langkah 4 — Final & file siap cetak
Setelah klien memilih, set `gaya` (dan revisi lain) di `data.json`, lalu:
```bash
node template/render.js pesanan/<slug>/data.json
```
Keluaran di folder pesanan:
- `sampul-cetak.pdf`: ukuran fisik persis (belakang + punggung + depan + bleed 3 mm), ±305 dpi. **Ini file untuk percetakan.**
- `sampul-lengkap.png`: lembar utuh, untuk dicek.
- `sampul-depan.png`: sampul depan tanpa bleed, untuk promosi, marketplace, dan feed.
- `sampul-panduan.png`: garis bantu. Biru = batas potong, hijau = punggung, ungu = area aman 5 mm.
- `spesifikasi.json`: ukuran, halaman, kertas, lebar punggung, ukuran file.

## Checklist sebelum kirim ke percetakan
- [ ] Ejaan judul dan nama penulis sudah dicek dan disetujui penulis secara tertulis (WA)
- [ ] Jumlah halaman = hasil layout final (lebar punggung bergantung pada angka ini)
- [ ] Lebar punggung sudah dikonfirmasi ke percetakan
- [ ] Semua teks ada di dalam garis ungu (area aman)
- [ ] Teks punggung hanya muncul kalau punggung ≥ 5 mm (otomatis)
- [ ] Tidak ada ISBN yang belum resmi
- [ ] Revisi masih dalam jatah paket (catat di folder pesanan)

## Pesan ke klien (contoh)
> Halo Kak [nama], ini 3 pilihan sampul untuk *[judul]*:
> 1. **Klasik**: judul besar, ilustrasi [x] di tengah, kesannya tenang dan elegan.
> 2. **Ilustrasi**: gambar penuh di atas, cocok untuk dipajang di rak dan marketplace.
> 3. **Tipografi**: blok warna dengan judul besar, berani dan mudah dibaca di layar HP.
> Silakan pilih satu, ya. Revisi gratis [n]× sesuai paket.
> — Kak Deny, Penerbit Benang Merah · wa.me/6285795732319
