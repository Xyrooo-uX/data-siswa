import Swal from 'sweetalert2';

// Konfigurasi SweetAlert dengan tema hijau sekolah (SMK / SIP Data Siswa)
const themedSwal = Swal.mixin({
  customClass: {
    popup: 'sip-swal-popup',
    title: 'sip-swal-title',
    htmlContainer: 'sip-swal-content',
    confirmButton: 'sip-swal-confirm-btn',
    cancelButton: 'sip-swal-cancel-btn',
    actions: 'sip-swal-actions'
  },
  buttonsStyling: true,
  confirmButtonColor: '#23754c',
  cancelButtonColor: '#64776c'
});

export const showSuccessAlert = (title = 'Berhasil', text = '') => {
  return themedSwal.fire({
    icon: 'success',
    title,
    text,
    timer: 2500,
    timerProgressBar: true,
    confirmButtonText: 'Selesai'
  });
};

export const showErrorAlert = (title = 'Terjadi Kesalahan', text = '') => {
  return themedSwal.fire({
    icon: 'error',
    title,
    text,
    confirmButtonColor: '#ef4444',
    confirmButtonText: 'Mengerti'
  });
};

export const showWarningAlert = (title = 'Perhatian', text = '') => {
  return themedSwal.fire({
    icon: 'warning',
    title,
    text,
    confirmButtonColor: '#23754c',
    confirmButtonText: 'Periksa Kembali'
  });
};

export const showConfirmAlert = ({
  title = 'Konfirmasi Tindakan',
  text = 'Apakah Anda yakin ingin melanjutkan?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  destructive = false
}) => {
  return themedSwal.fire({
    icon: destructive ? 'warning' : 'question',
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    confirmButtonColor: destructive ? '#ef4444' : '#23754c',
    cancelButtonColor: '#64776c',
    reverseButtons: true,
    focusCancel: destructive
  });
};

export default themedSwal;
