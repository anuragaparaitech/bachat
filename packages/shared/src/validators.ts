const INDIAN_MOBILE_RE = /^(\+91)?[6-9]\d{9}$/;
const PINCODE_RE = /^[1-9]\d{5}$/;
const GSTIN_RE = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

export function isValidIndianMobile(value: string): boolean {
  return INDIAN_MOBILE_RE.test(value.replace(/\s+/g, ''));
}

export function isValidPincode(value: string): boolean {
  return PINCODE_RE.test(value.trim());
}

export function isValidGstin(value: string): boolean {
  return GSTIN_RE.test(value.trim().toUpperCase());
}
