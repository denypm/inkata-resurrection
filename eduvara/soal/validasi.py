"""Validasi soal/bank.json. Jalankan: python3 soal/validasi.py  (keluar dengan kode 1 jika ada kesalahan)."""
import json, re, sys, os
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bank.json")
o = json.load(open(p, encoding="utf-8"))
err = []
ids = set()
assert o.get("format") == "eduvara-bank", "format salah"
for d in o["docs"]:
    did = d["id"]; data = d["data"]
    if not re.fullmatch(r"sd-[dm]-\d{4}-\d{2}-\d{2}", did): err.append(f"{did}: id paket tidak valid")
    if data.get("jenjang") != "sd": err.append(f"{did}: jenjang harus sd")
    if did.startswith("sd-d-") and len(data["soal"]) != 20: err.append(f"{did}: harus 20 soal, ada {len(data['soal'])}")
    for q in data["soal"]:
        qid = q.get("id")
        if qid in ids: err.append(f"{qid}: id soal duplikat")
        ids.add(qid)
        for k in ("mapel", "topik", "level", "tipe", "teks", "opsi", "pembahasan"):
            if not q.get(k): err.append(f"{qid}: field {k} kosong")
        if q.get("mapel") not in ("bind", "mat"): err.append(f"{qid}: mapel salah")
        if q.get("level") not in ("mudah", "sedang", "sulit"): err.append(f"{qid}: level salah")
        n = len(q.get("opsi") or []); k = q.get("kunci"); t = q.get("tipe")
        if t == "pg":
            if n != 5 or not isinstance(k, int) or isinstance(k, bool) or not 0 <= k < n: err.append(f"{qid}: kunci pg tidak valid")
        elif t == "pgk":
            if n != 5 or not isinstance(k, list) or len(k) < 2 or sorted(set(k)) != k or any((not isinstance(i, int)) or i < 0 or i >= n for i in k): err.append(f"{qid}: kunci pgk tidak valid")
        elif t == "bs":
            if not 3 <= n <= 5 or not isinstance(k, list) or len(k) != n or any(not isinstance(b, bool) for b in k): err.append(f"{qid}: kunci bs tidak valid")
        else: err.append(f"{qid}: tipe salah")
        if "$" in (q.get("teks", "") + q.get("pembahasan", "")): err.append(f"{qid}: jangan pakai LaTeX/$")
print(f"{len(o['docs'])} paket, {len(ids)} soal")
if err:
    print("\n".join(err)); sys.exit(1)
print("OK")
