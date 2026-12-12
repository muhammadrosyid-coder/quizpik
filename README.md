# Kuis Pengantar Ilmu Komunikasi

Kuis 40 soal pilihan ganda, 45 menit, nilai 10 sampai 100. Dosen pengampu: Muhammad Rosyid, M.I.Kom.
Situs statis (`index.html`) ditambah tiga fungsi server kecil di folder `api/` untuk menyimpan dan membaca nilai.

## Cara pasang

1. Unggah semua isi folder ini ke repositori GitHub baru.
2. Di Vercel, pilih **Add New > Project**, impor repositori itu, lalu **Deploy**. Tidak ada pengaturan build.
3. Di proyek Vercel, buka **Storage** (atau Marketplace), buat database **Upstash Redis**, lalu hubungkan ke proyek ini.
   Vercel menambahkan variabel `KV_REST_API_URL` dan `KV_REST_API_TOKEN` (atau `UPSTASH_REDIS_REST_URL` dan `UPSTASH_REDIS_REST_TOKEN`). Keduanya sudah dikenali kode ini.
4. Di **Settings > Environment Variables**, tambahkan `DOSEN_KEY` berisi kata sandi dosen pilihan Anda.
5. **Deployments > Redeploy** agar variabel berlaku.

## Cara pakai

- Mahasiswa membuka alamat situs, mengetik NIM (nama terisi otomatis), lalu mengerjakan. Satu NIM hanya bisa mengirim hasil satu kali.
- Dosen menekan **Rekap dosen** di halaman awal, memasukkan `DOSEN_KEY`, lalu bisa mencari nama, melihat ringkasan, dan **Unduh PDF** daftar seluruh kelas.
- Mahasiswa yang belum mengerjakan tampil dengan tanda strip di rekap.

## Mengubah daftar kelas

Daftar NIM dan nama ada di dua tempat yang harus sama:
- `index.html`, variabel `ROSTER`
- `api/_roster.json`

## Mengizinkan mahasiswa mengulang

Hapus data NIM itu dari Upstash: buka database di Vercel, pilih **Data Browser**, buka kunci `kuis:hasil`, hapus field berisi NIM tersebut.

## Batasan

- Soal dan kunci jawaban ada di `index.html`, jadi mahasiswa yang paham teknis bisa melihatnya lewat kode sumber.
- Skor dihitung di peramban mahasiswa. Server memeriksa NIM, menghitung ulang nilai dari jumlah benar, dan mengambil nama dari daftar kelas, tetapi tidak bisa memastikan jumlah benar itu jujur.
- Siapa pun yang tahu NIM teman bisa mengerjakan atas nama temannya, karena tidak ada login.
