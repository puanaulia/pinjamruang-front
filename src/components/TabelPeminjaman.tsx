import type { Peminjaman } from '../services/api';

interface Props {
  data: Peminjaman[];
  onEdit: (item: Peminjaman) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: string) => void;
}

export default function TabelPeminjaman({ data, onEdit, onDelete, onStatusChange }: Props) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Disetujui': return 'bg-green-500';
      case 'Ditolak': return 'bg-red-500';
      case 'Selesai': return 'bg-blue-500';
      default: return 'bg-yellow-500';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Nama Peminjam</th>
            <th className="border px-4 py-2">Ruangan</th>
            <th className="border px-4 py-2">Tanggal Pinjam</th>
            <th className="border px-4 py-2">Tujuan</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{item.id}</td>
              <td className="border px-4 py-2">{item.namaPeminjam}</td>
              <td className="border px-4 py-2">{item.ruangan}</td>
              <td className="border px-4 py-2">{new Date(item.tanggalPinjam).toLocaleString('id-ID')}</td>
              <td className="border px-4 py-2">{item.tujuan}</td>
              <td className="border px-4 py-2">
                <span className={`px-2 py-1 rounded text-white ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
              </td>
              <td className="border px-4 py-2 space-x-2">
                <button
                  onClick={() => onEdit(item)}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </button>
                <select
                  onChange={(e) => onStatusChange(item.id, e.target.value)}
                  value={item.status}
                  className="border rounded px-2 py-1"
                >
                  <option value="Menunggu">Menunggu</option>
                  <option value="Disetujui">Disetujui</option>
                  <option value="Ditolak">Ditolak</option>
                  <option value="Selesai">Selesai</option>
                </select>
                <button
                  onClick={() => onDelete(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}