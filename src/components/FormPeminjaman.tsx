import { useState } from 'react';
import type { CreatePeminjamanDto, Peminjaman } from '../services/api';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreatePeminjamanDto) => void;
  initialData?: Peminjaman | null; // untuk edit
}

export default function FormPeminjaman({ isOpen, onClose, onSubmit, initialData }: Props) {
  const [form, setForm] = useState<CreatePeminjamanDto>({
    namaPeminjam: initialData?.namaPeminjam || '',
    ruangan: initialData?.ruangan || '',
    tanggalPinjam: initialData?.tanggalPinjam ? new Date(initialData.tanggalPinjam).toISOString().slice(0, 16) : '',
    tujuan: initialData?.tujuan || '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{initialData ? 'Edit' : 'Tambah'} Peminjaman</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1">Nama Peminjam</label>
            <input
              type="text"
              value={form.namaPeminjam}
              onChange={(e) => setForm({ ...form, namaPeminjam: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Ruangan</label>
            <input
              type="text"
              value={form.ruangan}
              onChange={(e) => setForm({ ...form, ruangan: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Tanggal Pinjam</label>
            <input
              type="datetime-local"
              value={form.tanggalPinjam}
              onChange={(e) => setForm({ ...form, tanggalPinjam: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Tujuan</label>
            <textarea
              value={form.tujuan}
              onChange={(e) => setForm({ ...form, tujuan: e.target.value })}
              className="w-full border rounded px-3 py-2"
              rows={3}
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}