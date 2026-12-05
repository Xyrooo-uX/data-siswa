import axios from 'axios';
import { isStrongPassword } from '../utils/password';

// Penentuan URL API secara cerdas & otomatis:
// 1. Jika diset di .env (misal VITE_API_URL saat deploy), gunakan nilai tersebut.
// 2. Jika di browser, gunakan endpoint relatif '/api' agar otomatis mengikuti domain/IP perangkat
//    (baik dibuka dari Laptop via localhost, IP LAN, maupun domain publik seperti ngrok).
// 3. Fallback default ke 'http://127.0.0.1:8000/api'.
const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  if (typeof window !== 'undefined') {
    return '/api';
  }
  return 'http://127.0.0.1:8000/api';
};

export const API_BASE_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
    'ngrok-skip-browser-warning': 'true'
  }
});

const CURRENT_USER_KEY = 'sip_current_user_v4';

// Bersihkan cache lama jika ada
try {
  localStorage.removeItem('sip_data_siswa_records');
  localStorage.removeItem('sip_data_siswa_records_clean');
  localStorage.removeItem(CURRENT_USER_KEY);
} catch { }

// Sesi hanya disimpan di state aplikasi, bukan di browser storage.
export function logoutUser() {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
  } catch {
    // Logout tetap berhasil meskipun browser menolak akses ke storage.
  }
  return { success: true };
}

function getApiErrorMessage(error, fallback) {
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return 'Server merespons terlalu lama. Coba lagi.';
  }
  return error.response?.data?.message || fallback;
}

// Ambil info network IP dari server
export async function getNetworkInfo() {
  try {
    const response = await api.get('/network-info', { timeout: 1500 });
    return response.data;
  } catch { }
  return null;
}

// Login menggunakan akun yang tersimpan di database server.
export async function loginUser(emailOrNisn, password) {
  try {
    const response = await api.post('/auth/login', {
      email: emailOrNisn,
      password
    }, { timeout: 15000 });
    const user = response.data.data?.user || response.data.user;
    return { success: true, user, source: 'backend' };
  } catch (error) {
    return {
      success: false,
      message: getApiErrorMessage(error, 'Server tidak dapat dihubungi. Periksa koneksi backend.')
    };
  }
}

// Register siswa baru pada database server.
export async function registerUser({ name, email, nisn, password }) {
  if (!isStrongPassword(password)) {
    return {
      success: false,
      message: 'Kata sandi minimal 8 karakter.'
    };
  }

  try {
    const response = await api.post('/auth/register', {
      name,
      email,
      nisn,
      password
    }, { timeout: 15000 });
    const newUser = response.data.data || response.data.user;
    return { success: true, user: newUser, source: 'backend' };
  } catch (error) {
    return {
      success: false,
      message: getApiErrorMessage(error, 'Server tidak dapat dihubungi. Periksa koneksi backend.')
    };
  }
}

// ---------------------------------------------------------------------------
// DATA SISWA (CRUD, FILTERS, & STATS)
// ---------------------------------------------------------------------------

// Ambil semua data siswa dengan filter & pencarian
export async function fetchStudents(filters = {}) {
  try {
    const params = {};
    for (const key of ['ekonomi', 'status_keluarga', 'status_rumah', 'search']) {
      if (filters[key] && filters[key] !== 'Semua') params[key] = filters[key];
    }
    const response = await api.get('/students', { params, timeout: 3500 });
    const list = response.data.data || response.data;
    return { success: true, data: list, source: 'backend' };
  } catch (error) {
    return {
      success: false,
      data: [],
      message: getApiErrorMessage(error, 'Server tidak dapat dihubungi. Periksa koneksi backend.')
    };
  }
}

// Tambah data siswa baru
export async function createStudent(payload) {
  try {
    const isFormData = payload instanceof FormData;
    const response = await api.post('/students', payload, {
      timeout: 6000,
      headers: isFormData ? undefined : { 'Content-Type': 'application/json' }
    });
    const created = response.data.data || response.data;
    return { success: true, data: created, source: 'backend' };
  } catch (error) {
    return {
      success: false,
      message: getApiErrorMessage(error, 'Server tidak dapat dihubungi. Data siswa belum tersimpan.')
    };
  }
}

// Update status verifikasi atau catatan siswa oleh Admin
export async function updateStudent(id, updates) {
  try {
    const response = await api.put(`/students/${id}`, updates, { timeout: 4000 });
    const updated = response.data.data || response.data;
    return { success: true, data: updated, source: 'backend' };
  } catch (error) {
    return {
      success: false,
      message: getApiErrorMessage(error, 'Server tidak dapat dihubungi. Perubahan belum tersimpan.')
    };
  }
}

// Hapus data siswa
export async function deleteStudent(id) {
  try {
    await api.delete(`/students/${id}`, { timeout: 4000 });
    return { success: true, source: 'backend' };
  } catch (error) {
    return {
      success: false,
      message: getApiErrorMessage(error, 'Server tidak dapat dihubungi. Data siswa belum dihapus.')
    };
  }
}

// Hitung ringkasan statistik untuk dashboard admin
export function calculateStats(students = []) {
  const total = students.length;
  const ekonomi = {
    sangatKurang: students.filter(s => s.kategori_ekonomi === 'Sangat Kurang').length,
    kurangMampu: students.filter(s => s.kategori_ekonomi === 'Kurang Mampu').length,
    menengah: students.filter(s => s.kategori_ekonomi === 'Menengah').length,
    mampu: students.filter(s => s.kategori_ekonomi === 'Mampu').length,
  };

  const statusKeluarga = {
    lengkap: students.filter(s => s.status_keluarga === 'Lengkap').length,
    yatim: students.filter(s => s.status_keluarga === 'Yatim').length,
    piatu: students.filter(s => s.status_keluarga === 'Piatu').length,
    yatimPiatu: students.filter(s => s.status_keluarga === 'Yatim Piatu').length,
    wali: students.filter(s => s.status_keluarga === 'Menumpang' || s.status_keluarga === 'Bersama Wali').length,
  };

  const statusRumah = {
    sendiri: students.filter(s => s.status_rumah === 'Milik Sendiri').length,
    sewa: students.filter(s => s.status_rumah === 'Sewa/Kontrak').length,
    menumpang: students.filter(s => s.status_rumah === 'Menumpang').length,
    dinas: students.filter(s => s.status_rumah === 'Rumah Dinas').length,
  };

  const penerimaBantuan = students.filter(s => s.penerima_bantuan && s.penerima_bantuan !== 'Tidak Ada').length;

  return {
    total,
    ekonomi,
    statusKeluarga,
    statusRumah,
    penerimaBantuan,
    prioritasBantuan: ekonomi.sangatKurang + ekonomi.kurangMampu + statusKeluarga.yatim + statusKeluarga.piatu + statusKeluarga.yatimPiatu
  };
}
