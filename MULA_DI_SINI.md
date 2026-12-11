# Panduan Submission Coursera — Little Lemon React Capstone

## 1. Buka projek dalam VS Code

1. Extract fail ZIP.
2. Dalam VS Code, pilih **File → Open Folder** dan pilih folder `Little_Lemon_React_Capstone`.
3. Pilih **Terminal → New Terminal**. Pastikan direktori terminal mengandungi `package.json`.
4. Pastikan Node.js versi 20.19 atau lebih baharu: `node --version`.

## 2. Install dan run

```bash
npm install
npm start
```

Buka URL localhost yang dipaparkan oleh Vite (kebiasaannya `http://localhost:5173`).

## 3. Semak fungsi sebelum submit

- Klik menu **Reserve a table**; pastikan page scroll ke booking form.
- Submit form kosong; error pada setiap ruangan wajib sepatutnya dipaparkan.
- Isi tarikh lepas; sistem mesti menolak tarikh itu.
- Isi email salah atau nombor telefon tidak sah; error mesti jelas.
- Pilih tarikh masa depan (dalam 90 hari), masa, bilangan pengunjung dan maklumat mock.
- Submit; demo confirmation muncul, bukan tempahan sebenar.
- Klik **Start a new demo booking**; form kembali kosong.
- Semak pada lebar mobile dan boleh navigate dengan keyboard.

## 4. Run tests + production build

```bash
npm test
npm run build
```

Hasil sasaran: semua test lulus, dan Vite menghasilkan folder `dist/`. Jika ada error, selesaikan dahulu sebelum submit. **Test penuh belum dijalankan semasa ZIP ini dicipta kerana npm registry tidak dapat diakses oleh persekitaran pembinaan.**

## 5. Publish ke GitHub

Cipta repository **public**, kosong, bernama `little-lemon-react-capstone` di GitHub, kemudian jalankan:

```bash
git init
git add .
git commit -m "Build Little Lemon React booking capstone"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/little-lemon-react-capstone.git
git push -u origin main
```

Tukar `YOUR-USERNAME` kepada username GitHub sebenar. Jangan paste URL contoh terus ke Coursera. Jika Git meminta login, selesaikan authentication GitHub menggunakan credential manager / browser / SSH yang sesuai.

**Elakkan upload `node_modules/`, `dist/`, rahsia atau fail `.env`**. Fail `.gitignore` disediakan untuk itu.

## 6. Submission Coursera

1. Buka tab **My submission**.
2. Isikan tajuk: `Little Lemon — React Table Booking Capstone`.
3. Masukkan **URL repository GitHub sebenar**, contoh `https://github.com/USERNAME/little-lemon-react-capstone`.
4. Klik **Preview** dan semak submission.
5. Klik **Submit**.
6. Review dua projek pelajar lain melalui **Peers to review**.

## Pengakuan fungsi yang tepat

Aplikasi ini ialah **front-end demo**. Ia menyemak input dan memaparkan hasil pengisian; ia **tidak** menyimpan atau menghantar tempahan kepada restoran. Untuk booking sebenar, perlu ada availability API, database, server-side validation dan mekanisme confirmation sebenar.
