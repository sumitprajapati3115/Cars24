export const isEmailValid = (email) => /.+@.+\..+/.test(email);
export const isPhoneValid = (phone) => phone?.toString().length >= 10;
