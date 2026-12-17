# Bank soal harian Eduvara

`bank.json` dibaca langsung oleh website (lihat `adapter.js`). Tugas terjadwal menambahkan satu paket
berisi 20 soal setiap pagi (WIB), lalu commit + push ke branch yang dipakai Netlify sehingga website
ter-deploy otomatis.

Format:
```json
{"format":"eduvara-bank","version":1,"jenjang":"sd","docs":[
  {"id":"sd-d-YYYY-MM-DD","data":{"tanggal":"YYYY-MM-DD","jenjang":"sd","sumber":"harian","soal":[ ...20 soal... ]}}
]}
```
Setiap soal: `{id, mapel: "bind"|"mat", topik, level: "mudah"|"sedang"|"sulit", tipe: "pg"|"pgk"|"bs", stimulus?, teks, opsi[], kunci, pembahasan}`.
Validasi sebelum commit: `python3 soal/validasi.py`.
