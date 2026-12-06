# Catatan Integrasi Frontend ↔ Backend (untuk audit)

Lingkup pekerjaan: **hanya** menghubungkan frontend (Next.js) dengan backend (FastAPI).
Tidak ada perubahan tampilan, rumus perhitungan, atau fitur baru di luar kebutuhan integrasi.

Versi ini dibuat di atas `DSS_Projek_1.zip` (dataset sudah diperbarui mengikuti paper: nama & urutan desa A1–A10).
Folder `Data/` **tidak saya ubah**.

---

## 1. Temuan KRITIS / butuh keputusan tim

| # | Tingkat | Temuan | Status |
|---|---------|--------|--------|
| 1 | **KRITIS** | **Frontend tidak bisa di-build**: `HasilMapInner.tsx` meng-import `leaflet` & `react-leaflet`, tetapi keduanya tidak ada di `package.json`. | **Sudah diperbaiki** (dependency ditambahkan) |
| 2 | **KRITIS** | **Backend tidak menemukan dataset**: `dss_engine.py` mencari JSON di folder yang sama, padahal file ada di `Data/`. Semua endpoint & `test_engine.py` crash (`FileNotFoundError`). Bug ini **masih ada di zip terbaru**. | **Sudah diperbaiki** (1 baris) |
| 3 | **KRITIS – perlu keputusan** | **Label Cost/Benefit di paper bisa membalik peringkat.** Tabel kriteria paper memberi tipe *Cost* untuk PM2.5, PM10, NO₂, CO, kepadatan, LUPP dan *Benefit* untuk ruang hijau — tetapi kolom Catatan tabel yang sama berbunyi "konsentrasi lebih tinggi = prioritas lebih tinggi" dan "lebih hijau = prioritas lebih rendah". Label paper adalah **taksonomi**, sedangkan TOPSIS butuh **arah prioritas**. JSON saat ini mengikuti kolom Catatan (PM2.5 = benefit, RTH = cost) sehingga **hasilnya benar** (Cipacing, PM2.5 tertinggi, peringkat 1). Jika label paper dipakai apa adanya, **peringkat terbalik total** (korelasi Spearman −1,0; Cipacing jatuh ke peringkat 10). Pengguna yang mengikuti tabel paper di dropdown "Tipe" halaman Data akan membalik hasil tanpa error apa pun. | **Belum diselesaikan** – pisahkan istilah "tipe taksonomi" dan "arah prioritas" di paper/UI; aplikasi harus memakai arah prioritas |
| 4 | **KRITIS – perlu keputusan** | **Bobot AHP: UI dan paper/backend tidak setara.** Paper (Skema Pembobotan, langkah 1) menetapkan pakar mengisi **perbandingan berpasangan skala Saaty** dan **CR < 0,1** diperiksa. UI hanya punya 1 angka kepentingan (1–9) per kriteria, sehingga saya terpaksa membentuk matriks dengan `a_ij = kepentingan_i / kepentingan_j`. Matriks seperti ini **selalu konsisten sempurna → CR selalu 0,000** (terbukti di tes), jadi uji konsistensi tidak pernah gagal, dan matriks pakar di JSON (CR 0,0195) tidak bisa dimasukkan lewat UI. Default semua kepentingan = 1 menghasilkan urutan yang sama dengan benchmark JSON, tetapi skor berbeda (selisih Ci hingga 0,058; mis. Cipacing 0,806 vs 0,864). Paper juga menyebut bobot awal hanyalah asumsi (≈0,10 per kriteria; C5 = 0,15; C7 = 0,05). | **Belum diselesaikan** – solusi sesuai paper: buat matriks Saaty bisa diedit di UI (teks kartu sudah mengisyaratkan ini) |
| 5 | ✅ Selesai | Nama desa tidak konsisten (Cilayung di JSON vs Cisempur di peta). **Teratasi oleh dataset baru**: JSON kini memakai nama & urutan A1–A10 yang sama dengan paper dan data peta; 10 dari 10 desa tampil di peta. | **Selesai** (oleh pembaruan data) |
| 6 | Sedang | Respons `/api/v1/dss/evaluate` selalu mengembalikan field `criteria` dari **dataset default**, walau pengguna mengirim data sendiri. Frontend **sengaja mengabaikan** field ini dan memakai nama kriteria dari state-nya. | Tidak diubah |
| 7 | Sedang (sebelum produksi) | CORS di `api.py`: `allow_origins=["*"]` + `allow_credentials=True`. Aman untuk development, **harus dibatasi ke domain frontend** saat deploy. Endpoint tanpa autentikasi. | Tidak diubah |
| 8 | Sedang | Backend tidak punya `requirements.txt`. Dibutuhkan: `fastapi`, `uvicorn`, `numpy`. | Tidak ditambahkan |
| 9 | Info – beda dengan paper | **Uji sensitivitas**: paper menulis "ubah bobot (+25%, −50%, bobot sama)"; aplikasi memvariasikan **alpha** 0–1 (sesuai desain kartu UI). **SAW + korelasi Spearman** sebagai pembanding peringkat TOPSIS (PROSES 3 di paper) **belum ada** di backend maupun frontend. | Di luar lingkup integrasi |
| 10 | Rendah | Bug lama di halaman Data: kode alternatif baru dibuat `A${jumlah+1}`, sehingga setelah ada yang dihapus bisa muncul **kode ganda**. Perhitungan tetap benar (integrasi memakai `id` unik), tetapi label tabel bisa kembar. | Tidak diubah |
| 11 | Rendah | Jika backend mati saat pertama kali membuka aplikasi, form Data tetap kosong (hanya `console.error`). Halaman Bobot AHP menampilkan pesan koneksi; Parameter a & Hasil menampilkan "Nilai belum valid…" karena form masih kosong. | Dicatat |
| 12 | Info | State disimpan di memori: **refresh halaman = semua input (data, kepentingan, alpha) kembali ke awal** (form diisi ulang dari dataset default). | Sesuai desain awal |
| 13 | Info | Peta hanya menggambar desa yang ada di `jatinangor-villages.ts` (dicocokkan lewat **nama**). Alternatif dengan nama lain (data custom) tidak muncul di peta. | Keterbatasan desain |
| 14 | Info | **`next build` produksi belum bisa saya jalankan** (sandbox tidak punya akses Google Fonts). Verifikasi memakai `tsc` + `eslint` + dev server + tes browser. **Mohon jalankan `npm run build` sekali di lingkungan Anda.** | Perlu dicek |
| 15 | Info | `git status` di repo Anda sudah "kotor" sebelum perubahan saya (banyak file berstatus M karena beda line-ending CRLF/LF). Untuk melihat perubahan saya saja, pakai `PERUBAHAN_INTEGRASI.diff` atau `git diff --ignore-space-at-eol`. | Dicatat |

---

## 2. Cara menjalankan

```bash
# Backend (port 8000)
cd DSS_Projek
pip install fastapi uvicorn numpy
uvicorn api:app --reload

# Frontend (port 3000)
cd DSS_Projek/frontend
npm install            # wajib: ada dependency baru (leaflet)
npm run dev
```
Jika backend tidak di `http://localhost:8000`, buat `frontend/.env.local` berisi `NEXT_PUBLIC_API_URL=http://alamat-backend`.

---

## 3. Alur data setelah integrasi

```
App dibuka
  └─ DssProvider (state bersama) ── GET /api/v1/dataset/default ──► isi form Data (10 desa × 10 kriteria)

/data         : pengguna mengedit data  → disimpan di state bersama (tidak memanggil backend)
/bobot-ahp    : ubah kepentingan 1–9    → POST /api/v1/ahp/validate   → tampil λmax, CI, RI, CR, status
/parameter-a  : geser slider alpha      → POST /api/v1/dss/evaluate   → tampil bobot Pakar / Data / Akhir
/hasil        : buka halaman            → POST /api/v1/dss/evaluate (alpha dari slider)
                                        + 5× POST /api/v1/dss/evaluate (alpha 0; 0,25; 0,5; 0,75; 1)
                                        → peta, ringkasan, peringkat, uji sensitivitas, langkah perhitungan
```
Endpoint `GET /api/v1/dss/simulate` **tidak lagi dipakai frontend** (hanya mengolah dataset default, mengabaikan input pengguna). Endpoint tetap ada di backend, tidak diubah.

---

## 4. Daftar perubahan per file

### Backend (1 file)

**`dss_engine.py`** (1 baris)
- Sebelum: `Path(__file__).parent / "AHP-decision-matrix-jatinangor.json"`
- Sesudah: `Path(__file__).parent / "Data" / "AHP-decision-matrix-jatinangor.json"`
- Fungsi: memperbaiki lokasi dataset. Setelah ini `test_engine.py` lolos semua pembanding terhadap dataset baru (bobot AHP, CR, bobot Entropy, peringkat TOPSIS α = 0 / 0,5 / 1).

`api.py` **tidak diubah**.

### Frontend – file baru (3) dan ditulis ulang (1)

**`lib/api.ts`** *(ditulis ulang, file lama sudah ada)*
- Tipe respons backend (`DssResult`, `AhpResult`, `EntropyResult`, `TopsisResult`, `DefaultDataset`).
- `buildPairwiseMatrix()` – matriks `n×n` dari kepentingan: `a_ij = imp_i / imp_j` (lihat temuan #4).
- `buildDecisionMatrix()` – sel teks form → angka. Menerima koma desimal ("46,8" → 46.8). Sel kosong / bukan angka → error berpesan jelas (nama desa & kriteria); request tidak dikirim.
- `request()` – pembungkus `fetch`: pesan ramah bila backend tidak terhubung; membaca `detail` dari backend bila status bukan 2xx.
- `fetchDefaultDataset()`, `validateAhp()`, `evaluateDss()`, `fetchSensitivity()` – pemanggil endpoint. `evaluateDss` mengirim: matriks keputusan, matriks AHP, alpha, tipe kriteria, `id` alternatif (id unik frontend), nama alternatif (kosong → pakai kode).
- **Dihapus:** `fetchSimulation()` dan `fetchSensitivity()` versi lama (berbasis `/simulate`, mengabaikan input pengguna).
- Dipertahankan: `API_URL`, `RankingResult`, `SENSITIVITY_ALPHAS`.

**`lib/dss-context.tsx`** (baru)
- `DssProvider` + hook `useDss()`: state bersama `criteria`, `alternatives`, `values`, `importance` (kepentingan per id kriteria), `alpha`. Dibutuhkan karena sebelumnya data/alpha hidup di halaman masing-masing sehingga tidak bisa dikirim bersama ke backend.
- Saat pertama dimuat memanggil `GET /dataset/default` **satu kali** (dijaga `useRef`) dan mengisi form. Gagal → `console.error`, form tetap kosong seperti awal.
- Nilai awal `INITIAL_CRITERIA` / `INITIAL_ALTERNATIVES` dipindahkan ke sini dari `app/data/page.tsx`.

**`lib/format.ts`** (baru) – `formatNumber(n, digits)`: format koma desimal (0,5000).

**`components/ui/ErrorNote.tsx`** (baru) – kotak pesan merah kecil (gaya sama dengan banner "Tidak Konsisten") agar kegagalan backend / data tidak valid terlihat.

### Frontend – file yang diubah (8)

**`app/layout.tsx`** – membungkus `{children}` dengan `<DssProvider>`.

**`app/data/page.tsx`** – tiga `useState` lokal diganti `useDss()`. Semua handler (tambah/hapus/ubah, paste) **tidak diubah**. Konstanta awal dipindah ke context.

**`app/bobot-ahp/page.tsx`**
- Daftar kriteria mengikuti menu Data (sebelumnya hardcode C1–C5, C(n)); kepentingan di state bersama (default 1).
- `useEffect` memanggil `validateAhp` tiap kepentingan/kriteria berubah (respons usang dibuang dengan flag `cancelled`).
- Mengisi kartu Konsistensi: banner CR, tabel λmax / CI / RI / CR / Status (Keterangan Status = `status_message` backend; baris lain tetap "-").
- Menampilkan `ErrorNote` jika gagal.

**`app/parameter-a/page.tsx`**
- `alpha` dipindah ke state bersama (supaya Hasil memakai nilai yang sama).
- `useEffect` memanggil `evaluateDss` dengan **jeda 250 ms** (slider tidak mengirim request tiap langkah); mengisi tabel Bobot: Pakar = `ahp.weights_ahp`, Data = `entropy.weights_entropy`, Akhir = `hybrid_weights`.

**`app/hasil/page.tsx`**
- Sebelumnya: hanya `fetchSimulation(0.5)` (data default, alpha tetap) untuk peta & peringkat.
- Sekarang: `evaluateDss` (alpha dari slider) + `fetchSensitivity` (5 alpha) memakai data pengguna. Mengisi peta, ringkasan, peringkat, uji sensitivitas, langkah perhitungan. Kode alternatif di peringkat diambil dari state (id → kode).
- Teks ringkasan dibuat dari hasil: `Prioritas tertinggi: <desa> (Ci 0,xxx).` — **teks baru dari frontend**, redaksinya perlu disetujui tim (sebelumnya Lorem ipsum).

**`components/hasil/HasilCalculationStepsCard.tsx`**
- Props opsional baru `criteriaCodes`, `alternativeCodes`, `result`. Tanpa props tampilan sama seperti sebelumnya (placeholder "-").
- Mengisi: Entropy (Ej, 1−Ej, Bobot), matriks ternormalisasi R, bobot akhir, matriks terbobot V, A+ dan A−, tabel D+ / D− / Ci / Peringkat (urutan baris = `unsorted_results`, sama dengan urutan input). Struktur & kelas CSS tidak diubah.

**`components/hasil/HasilMapInner.tsx`**
- Pencocokan desa ke data peta diganti dari **ID** ke **nama desa** (huruf besar/kecil & spasi diabaikan), karena id alternatif yang dikirim ke backend adalah id state frontend, bukan kode A1–A10 di `VILLAGES`; nama tetap benar walau pengguna mengubah urutan/kode alternatif.
- Popup **tidak diubah** (dengan dataset baru kode A1–A10 sudah sama dengan paper).

**`package.json` / `package-lock.json`** – menambah `leaflet`, `react-leaflet` (v5, cocok dengan React 19), dan `@types/leaflet` (dev).

---

## 5. Yang SENGAJA tidak dihubungkan (backend tidak menyediakan datanya)

Dibiarkan seperti semula (butuh field tambahan di backend atau keputusan tim):
- Dropdown **Matriks perbandingan berpasangan (Saaty)** di Bobot AHP: isi sel, Bobot Prioritas, Column Sum, matriks ternormalisasi, Weight Sum Value (backend hanya mengembalikan bobot, λmax, CI, RI, CR).
- Baris **"Jumlah nilai"** pada Langkah Entropy.
- Kolom **Keterangan** untuk λmax, CI, RI, CR.
- Baris **"Bobot Akhir"** di tabel "TOPSIS: jarak dan skor" (tampaknya sisa salin-tempel desain).
- Tombol upload file di kartu Import Data, halaman Panduan & landing page.

---

## 6. Verifikasi yang sudah dijalankan (dataset baru)

- `python test_engine.py` → semua pembanding benchmark cocok (bobot AHP, CR 0,019459, bobot Entropy, TOPSIS α = 0 / 0,5 / 1).
- `tsc --noEmit` dan `eslint` → bersih.
- Nama & ID desa di JSON = data peta (`jatinangor-villages.ts`) → 10/10 desa punya koordinat.
- Backend + frontend dijalankan bersamaan, diuji di browser headless:
  - Form Data terisi dari backend (ada Cibeusi & Cisempur, tidak ada Cilayung).
  - State bertahan antar halaman (Data → Bobot AHP → Parameter a → Hasil).
  - Slider alpha mengubah bobot (α = 1: bobot Akhir = Pakar).
  - Hasil: ringkasan, peringkat 10 desa, uji sensitivitas, langkah perhitungan terisi; **peta menampilkan 10 desa** (sebelumnya 9); tanpa error konsol.
  - Sel data kosong → pesan error jelas, tanpa request ke backend; input "46,8" diterima; backend mati → pesan tampil, tidak crash.
- **Belum diuji:** `npm run build` produksi (lihat #14) dan tampilan di perangkat/browser lain.
