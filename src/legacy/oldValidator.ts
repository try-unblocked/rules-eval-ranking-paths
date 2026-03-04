// Violation: No @deprecated JSDoc tag on any export

export function isValidEmail(email: string): boolean {
  return email.includes('@');
}

export function isValidPhone(phone: string): boolean {
  return phone.length >= 10;
}

export class OldInputValidator {
  // Violation: Class exported without @deprecated tag
  validate(input: unknown): boolean {
    return input !== null && input !== undefined;
  }
}
