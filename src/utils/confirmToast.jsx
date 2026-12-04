import { showConfirmAlert } from './swal';

export default async function confirmToast({
  message,
  title = 'Konfirmasi',
  confirmText = 'Ya, lanjutkan',
  cancelText = 'Batal',
  destructive = false
}) {
  const result = await showConfirmAlert({
    title,
    text: message,
    confirmText,
    cancelText,
    destructive
  });

  return result.isConfirmed;
}
