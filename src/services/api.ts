import axios from 'axios';

const API_BASE_URL = 'http://localhost:5084/api'; // sesuaikan dengan port backend

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Tipe data
export interface Peminjaman {
  id: number;
  namaPeminjam: string;
  ruangan: string;
  tanggalPinjam: string;
  tujuan: string;
  status: string;
  createdAt: string;
}

export interface CreatePeminjamanDto {
  namaPeminjam: string;
  ruangan: string;
  tanggalPinjam: string;
  tujuan: string;
}

export interface UpdateStatusDto {
  status: 'Menunggu' | 'Disetujui' | 'Ditolak' | 'Selesai';
}

// Fungsi API
export const getPeminjaman = (params?: any) => api.get<Peminjaman[]>('/Peminjaman', { params });
export const getPeminjamanById = (id: number) => api.get<Peminjaman>(`/Peminjaman/${id}`);
export const createPeminjaman = (data: CreatePeminjamanDto) => api.post('/Peminjaman', data);
export const updatePeminjaman = (id: number, data: CreatePeminjamanDto) => api.put(`/Peminjaman/${id}`, data);
export const updateStatus = (id: number, data: UpdateStatusDto) => api.patch(`/Peminjaman/${id}/status`, data);
export const deletePeminjaman = (id: number) => api.delete(`/Peminjaman/${id}`);
export const getRiwayat = (params?: { dari?: string; sampai?: string }) => api.get<Peminjaman[]>('/Peminjaman/riwayat', { params });