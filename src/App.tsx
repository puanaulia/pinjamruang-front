import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getPeminjaman, createPeminjaman, updatePeminjaman, updateStatus, deletePeminjaman, type Peminjaman, type CreatePeminjamanDto } from './services/api';
import TabelPeminjaman from './components/TabelPeminjaman';
import FormPeminjaman from './components/FormPeminjaman';
import RiwayatPeminjaman from './pages/RiwayatPeminjaman';

function HomePage() {
  const [data, setData] = useState<Peminjaman[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Peminjaman | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  // Untuk page
  const [page, setPage] = useState(1);
  const [pageSize] = useState(15); // jumlah data per halaman
  const [totalItems, setTotalItems] = useState(0);

  const fetchData = async (searchQuery?: string, statusQuery?: string, pageNum: number = 1) => {
    try {
      setLoading(true);
      const params: any = { page: pageNum, pageSize };
      if (searchQuery) params.search = searchQuery;
      if (statusQuery) params.status = statusQuery;
      const res = await getPeminjaman(params);
      setData(res.data);
      const total = res.headers['x-total-count'] || res.headers['X-Total-Count'];
      setTotalItems(total ? parseInt(total) : 0);
    } catch (error) {
      console.error('Gagal mengambil data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(search, statusFilter, page);
  }, [page]); // reload ketika halaman berubah

  const handleSearch = () => {
    setPage(1); // reset ke halaman 1 saat mencari
    fetchData(search, statusFilter, 1);
  };

  const handleCreate = async (formData: CreatePeminjamanDto) => {
    try {
      await createPeminjaman(formData);
      fetchData(search, statusFilter, page);
      setModalOpen(false);
    } catch (error) {
      console.error('Gagal menambah:', error);
    }
  };

  const handleUpdate = async (formData: CreatePeminjamanDto) => {
    if (!editingItem) return;
    try {
      await updatePeminjaman(editingItem.id, formData);
      fetchData(search, statusFilter, page);
      setModalOpen(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Gagal mengupdate:', error);
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateStatus(id, { status: status as any });
      fetchData(search, statusFilter, page);
    } catch (error) {
      console.error('Gagal mengubah status:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Yakin ingin menghapus data ini?')) {
      try {
        await deletePeminjaman(id);
        fetchData(search, statusFilter, page);
      } catch (error) {
        console.error('Gagal menghapus:', error);
      }
    }
  };

  const openEditModal = (item: Peminjaman) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingItem(null);
  };

  const totalPages = Math.ceil(totalItems / pageSize);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Sistem Peminjaman Ruangan</h1>
        <div className="space-x-2">
          <Link to="/riwayat" className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
            Riwayat
          </Link>
          <button
            onClick={() => setModalOpen(true)}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            + Tambah
          </button>
        </div>
      </div>

      {/* Filter dan Pencarian */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Cari nama/ruangan/tujuan..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 flex-1"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="">Semua Status</option>
          <option value="Menunggu">Menunggu</option>
          <option value="Disetujui">Disetujui</option>
          <option value="Ditolak">Ditolak</option>
          <option value="Selesai">Selesai</option>
        </select>
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Cari
        </button>
      </div>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <>
          <TabelPeminjaman
            data={data}
            onEdit={openEditModal}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
          {/* Pagination */}
          <div className="flex justify-center items-center mt-4 space-x-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
              Sebelumnya
            </button>
            <span>
              Halaman {page} dari {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
              Selanjutnya
            </button>
          </div>
        </>
      )}

      <FormPeminjaman
        isOpen={modalOpen}
        onClose={closeModal}
        onSubmit={editingItem ? handleUpdate : handleCreate}
        initialData={editingItem}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/riwayat" element={<RiwayatPeminjaman />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;