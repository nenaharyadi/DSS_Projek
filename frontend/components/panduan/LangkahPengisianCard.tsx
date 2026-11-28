import CollapsibleCard from "@/components/ui/CollapsibleCard";

/**
 * Kartu bagian kedua pada halaman Panduan:
 * Menjelaskan rincian langkah-langkah pengisian untuk setiap menu (Data, Bobot AHP, Parameter a, Hasil).
 */
export default function LangkahPengisianCard() {
  return (
    <CollapsibleCard title="Langkah-langkah Pengisian">
      <div className="space-y-5 leading-relaxed">
        {/* 1. Menu Data */}
        <div>
          <h3 className="font-semibold text-[#1e293b] mb-1.5">1. Menu Data</h3>
          <ol className="list-decimal list-outside pl-6 space-y-1">
            <li>
              Tentukan banyaknya data alternatif atau kriteria yang akan diisi
              dengan mengklik ikon + pada masing-masing alternatif dan kriteria.
            </li>
            <li>
              Beri nama alternatif di kolom alternatif, misalnya nama desa,
              lokasi, atau program.
            </li>
            <li>
              Beri nama kriteria di baris paling atas, ketik nama kriteria misal
              kepadatan penduduk dengan satuannya jiwa/km2.
            </li>
            <li>
              Pilih tipe kriteria:
              <ul className="list-disc list-outside pl-6 mt-1 mb-1 space-y-0.5">
                <li>
                  Pilih benefit jika nilai yang lebih besar membuat prioritas
                  lebih tinggi (misalnya konsentrasi polutan).
                </li>
                <li>
                  Pilih cost jika nilai yang lebih besar membuat prioritas lebih
                  rendah (misalnya ruang hijau atau biaya).
                </li>
              </ul>
            </li>
            <li>
              Lengkapi semua isi kolom, pastikan jangan sampai ada kolom yang
              kosong. Apabila datanya sudah ada di Excel, buka bagian{" "}
              <strong className="font-semibold text-[#1e293b]">
                Unggah File dari Excel atau CSV
              </strong>{" "}
              dan pilih file (.xlsx, .xls, atau .csv) agar tidak mengisi
              satu-satu.
            </li>
            <li>
              Di bagian bawah, terdapat baris column min, max, dan sum di bawah
              tabel yang akan membantu mengecek apakah ada angka yang salah atau
              masih ada kotak yang kosong.
            </li>
          </ol>
        </div>

        {/* 2. Menu Bobot AHP */}
        <div>
          <h3 className="font-semibold text-[#1e293b] mb-1.5">
            2. Menu Bobot AHP
          </h3>
          <ol className="list-decimal list-outside pl-6 space-y-1">
            <li>
              Kriteria yang ditambahkan di menu data akan muncul di menu bobot
              AHP ini.
            </li>
            <li>
              Pilih 1 sampai 10 untuk menentukan nilai kepentingan dari setiap
              kriteria. Diperbolehkan apabila ada nilai kepentingan kriteria
              yang sama.
            </li>
            <li>
              Cek konsistensi. Kotak status harus bertuliskan{" "}
              <strong className="font-semibold text-[#1e293b]">
                KONSISTEN
              </strong>{" "}
              (CR di bawah 0,1). Apabila belum konsisten, kurangi selisih nilai
              yang terlalu jauh, misal jangan memberi nilai 9 pada suatu
              kriteria dan 1 pada kriteria yang terlihat sama penting.
            </li>
            <li>
              Opsional: atur manual. Buka matriks perbandingan berpasangan jika
              ingin membandingkan kriteria dua per dua dengan skala Saaty.
            </li>
          </ol>
        </div>

        {/* 3. Menu Parameter a */}
        <div>
          <h3 className="font-semibold text-[#1e293b] mb-1.5">
            3. Menu Parameter a
          </h3>
          <ol className="list-decimal list-outside pl-6 space-y-1">
            <li>
              Atur slider untuk memilih nilai. Nilai 0,50 berarti penilaian
              pakar dan variasi sama besar. Geser ke kanan berarti pakar lebih
              diutamakan, dan ke kiri berarti data diutamakan.
            </li>
            <li>
              Terdapat tabel bobot akhir di bawahnya untuk memastikan bobot
              sesuai harapan.
            </li>
          </ol>
        </div>

        {/* 4. Hasil */}
        <div>
          <h3 className="font-semibold text-[#1e293b] mb-1.5">4. Hasil</h3>
          <ol className="list-decimal list-outside pl-6 space-y-1">
            <li>
              Peta lengkap dengan heatmap akan ditampilkan di menu hasil ini.
            </li>
            <li>
              Kemudian dilengkapi juga dengan deskripsi hasil yang dapat
              langsung disalin.
            </li>
            <li>
              Dapatkan juga peringkat sesuai dengan prioritas dan besarnya
              prioritas.
            </li>
          </ol>
        </div>
      </div>
    </CollapsibleCard>
  );
}
