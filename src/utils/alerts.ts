import Swal from 'sweetalert2';

export const showSuccessAlert = (title: string, text?: string) => {
  return Swal.fire({
    icon: 'success',
    title,
    text,
    confirmButtonColor: 'hsl(217, 91%, 30%)',
    timer: 2000,
    timerProgressBar: true,
  });
};

export const showErrorAlert = (title: string, text?: string) => {
  return Swal.fire({
    icon: 'error',
    title,
    text,
    confirmButtonColor: 'hsl(217, 91%, 30%)',
  });
};

export const showDeleteConfirmation = (itemName: string = 'this item') => {
  return Swal.fire({
    icon: 'warning',
    title: 'Are you sure?',
    text: `You are about to delete ${itemName}. This action cannot be undone.`,
    showCancelButton: true,
    confirmButtonColor: 'hsl(0, 72%, 51%)',
    cancelButtonColor: 'hsl(215, 16%, 47%)',
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel',
  });
};

export const showConfirmation = (title: string, text: string) => {
  return Swal.fire({
    icon: 'question',
    title,
    text,
    showCancelButton: true,
    confirmButtonColor: 'hsl(217, 91%, 30%)',
    cancelButtonColor: 'hsl(215, 16%, 47%)',
    confirmButtonText: 'Yes',
    cancelButtonText: 'No',
  });
};

export const showLoadingAlert = (title: string = 'Processing...') => {
  Swal.fire({
    title,
    allowOutsideClick: false,
    allowEscapeKey: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });
};

export const closeAlert = () => {
  Swal.close();
};
