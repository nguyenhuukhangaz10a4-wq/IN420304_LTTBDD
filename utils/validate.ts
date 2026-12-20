export interface BookingForm {
  name: string;
  phone: string;
  when: Date;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
  when?: string;
}

// Validate booking fields and return an object of error messages (empty if valid)
export function validateBooking({ name, phone, when }: BookingForm): BookingErrors {
  const errors: BookingErrors = {};
  const trimmedName = name.trim();

  if (!trimmedName) {
    errors.name = 'Vui lòng nhập họ và tên.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Họ và tên phải có ít nhất 2 ký tự.';
  }

  if (!/^0\d{9}$/.test(phone)) {
    errors.phone = 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.';
  }

  // Allow 1 minute leeway for users picking the current time
  if (when.getTime() < Date.now() - 60 * 1000) {
    errors.when = 'Thời gian đặt bàn không được nằm trong quá khứ.';
  }

  return errors;
}
