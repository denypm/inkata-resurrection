# Template Sampul Benang Merah

- Data pesanan: `../pesanan/<slug>/data.json` (lihat contoh `../pesanan/contoh-rumah-di-ujung-gang/`)
- Pratinjau 3 gaya: `node template/render.js pesanan/<slug>/data.json --pilihan`
- File siap cetak: `node template/render.js pesanan/<slug>/data.json`
- Buka langsung di browser untuk mengedit: `sampul.html?data=../pesanan/<slug>/data.json&gaya=klasik&panduan=1` (Chrome perlu `--allow-file-access-from-files`)

Lebar punggung = ceil(halaman/2) × tebal per lembar + 0,5 mm, dibulatkan 0,5 mm.
Tebal per lembar: bookpaper 0,105 · HVS 70 0,095 · HVS 80 0,105 · art paper 0,09 mm. **Selalu konfirmasi ke percetakan.**
Alur lengkap per pesanan: `../../skills/sampul-pesanan/SKILL.md`.
