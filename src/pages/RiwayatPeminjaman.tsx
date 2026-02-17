import { useEffect, useState } from 'react';
import { getRiwayat, type Peminjaman } from '../services/api';
import { Link } from 'react-router-dom';

export default function RiwayatPeminjaman() {
  const [data, setData] = useState<Peminjaman[]>([]);
  const [loading, setLoading] = useState(true);
  const [dari, setDari] = useState('');
  const [sampai, setSampai] = useState('');

  const fetchRiwayat = async (dari?: string, sampai?: string) => {
    try {
      setLoading(true);
      const params: any = {};
      if (dari) params.dari = dari;
      if (sampai) params.sampai = sampai;
      const res = await getRiwayat(params);
      setData(res.data);
    } catch (error) {
      console.error('Gagal mengambil riwayat:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRiwayat();
  }, []);

  const handleFilter = () => {
    fetchRiwayat(dari, sampai);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Riwayat Peminjaman</h1>

      {/* Filter tanggal */}
      <div className="flex gap-2 mb-4">
        <input
          type="date"
          value={dari}
          onChange={(e) => setDari(e.target.value)}
          className="border rounded px-3 py-2"
          placeholder="Dari tanggal"
        />
        <input
          type="date"
          value={sampai}
          onChange={(e) => setSampai(e.target.value)}
          className="border rounded px-3 py-2"
          placeholder="Sampai tanggal"
        />
        <button
          onClick={handleFilter}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Filter
        </button>
        <Link to="/" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Back
        </Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">Nama Peminjam</th>
              <th className="border px-4 py-2">Ruangan</th>
              <th className="border px-4 py-2">Tanggal Pinjam</th>
              <th className="border px-4 py-2">Tujuan</th>
              <th className="border px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id}>
                <td className="border px-4 py-2">{item.id}</td>
                <td className="border px-4 py-2">{item.namaPeminjam}</td>
                <td className="border px-4 py-2">{item.ruangan}</td>
                <td className="border px-4 py-2">{new Date(item.tanggalPinjam).toLocaleString('id-ID')}</td>
                <td className="border px-4 py-2">{item.tujuan}</td>
                <td className="border px-4 py-2">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      
    </div>
  );
}