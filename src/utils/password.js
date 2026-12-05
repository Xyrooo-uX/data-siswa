export function isStrongPassword(password) {
  return typeof password === 'string' && password.length >= 8;
}
