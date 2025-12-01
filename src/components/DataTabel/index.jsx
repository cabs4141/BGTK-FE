const DataTabel = () => {
  // Data Dummy untuk tabel
  const data = [
    {
      id: 1,
      namaProgram: "Pelatihan Keterampilan Komunikasi Efektif",
      penanggungJawab: "Divisi Sumber Daya Manusia",
      waktuPelaksanaan: "15 - 17 Februari 2024",
      deskripsiKegiatan: "Workshop intensif untuk meningkatkan kemampuan presentasi dan negosiasi.",
      dokumentasi: "tes",
      jumlahPeserta: 35,
      lokasi: "Ruang Seminar Utama, Gedung A",
    },
    {
      id: 2,
      namaProgram: "Sertifikasi Lanjutan Analisis Data Bisnis",
      penanggungJawab: "Departemen Pengembangan Bisnis",
      waktuPelaksanaan: "1 - 5 April 2024",
      deskripsiKegiatan: "Kursus dan ujian untuk sertifikasi kompetensi dalam tools analisis data (Python/R).",
      dokumentasi: "tes",
      jumlahPeserta: 20,
      lokasi: "Lab Komputer 3, Gedung C",
    },
    {
      id: 3,
      namaProgram: "Program Mentoring Kepemimpinan Muda",
      penanggungJawab: "Kantor CEO",
      waktuPelaksanaan: "Maret - Mei 2024",
      deskripsiKegiatan: "Program pendampingan 3 bulan dengan eksekutif senior untuk calon pemimpin masa depan.",
      dokumentasi: "tes",
      jumlahPeserta: 12,
      lokasi: "Ruang Rapat Eksekutif",
    },
    {
      id: 4,
      namaProgram: "In-House Training Keamanan Siber Dasar",
      penanggungJawab: "Tim Teknologi Informasi",
      waktuPelaksanaan: "10 Juni 2024",
      deskripsiKegiatan: "Sesi wajib satu hari mengenai protokol keamanan data dan pencegahan phishing.",
      dokumentasi: "tes",
      jumlahPeserta: 80,
      lokasi: "Auditorium, Lantai 5",
    },
    {
      id: 5,
      namaProgram: "Benchmarking Manajemen Proyek",
      penanggungJawab: "Divisi Operasional",
      waktuPelaksanaan: "20 Agustus 2024",
      deskripsiKegiatan: "Kunjungan ke perusahaan mitra untuk studi kasus penerapan metodologi Agile.",
      dokumentasi: "tes",
      jumlahPeserta: 15,
      lokasi: "Kantor PT Solusi Maju (Mitra)",
    },
  ];

  return (
    <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-100">
      <div className="p-4 bg-gray-50 border-b">
        <h3 className="text-lg font-semibold text-gray-800">Pemetaan Kompetensi</h3>
      </div>

      <div className="overflow-x-auto">
        {" "}
        {/* Membuat tabel responsif */}
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NO</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Progam</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penanggung Jawab</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Waktu Pelaksanaan</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Deskripsi Kegiatan</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Dokumentasi</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah Peserta</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Lokasi</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-indigo-50 transition duration-150">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.namaProgram}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.penanggungJawab}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-right">{item.waktuPelaksanaan}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-right text-gray-700">{item.deskripsiKegiatan}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-right text-gray-700">{item.dokumentasi}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-right text-gray-700">{item.jumlahPeserta}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-right text-gray-700">{item.lokasi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTabel;
