export interface ContactErrors {
  mobile?: string;
  email?: string;
}

export interface PersonalDetailsErrors {
  title?: string;
  firstName?: string;
  surname?: string;
  dateOfBirth?: string;
}

export interface AddressErrors {
  postcode?: string;
  addressLine1?: string;
  townCity?: string;
  county?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DIGITS_ONLY = /^\d+$/;
const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();
  
  if (!trimmed) return 'Email is required';
  if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g., name@example.com)';
}

export function validateMobile(mobile: string): string | undefined {
  const trimmed = mobile.trim();
  
  if (!trimmed) return 'Mobile number is required';
  if (!DIGITS_ONLY.test(trimmed)) return 'Mobile number must contain only digits';
  if (trimmed.length < 10 || trimmed.length > 15) return 'Mobile number must be between 10-15 digits';
}

export function validateContactInfo(mobile: string, email: string): ContactErrors {
  const errors: ContactErrors = {};
  
  const mobileError = validateMobile(mobile);
  if (mobileError) errors.mobile = mobileError;
  
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  
  return errors;
}

function validateDateOfBirth(day: string, month: string, year: string): string | undefined {
  if (!day || !month || !year) return 'Date of birth is required';
  
  const d = parseInt(day);
  const m = parseInt(month);
  const y = parseInt(year);
  
  if (isNaN(d) || isNaN(m) || isNaN(y)) return 'Please enter valid numbers';
  if (d < 1 || d > 31) return 'Day must be between 1 and 31';
  if (m < 1 || m > 12) return 'Month must be between 1 and 12';
  if (y < 1900 || y > new Date().getFullYear()) return 'Please enter a valid year';
}

export function validatePersonalDetails(
  title: string,
  firstName: string,
  surname: string,
  day: string,
  month: string,
  year: string
): PersonalDetailsErrors {
  const errors: PersonalDetailsErrors = {};
  
  if (!title.trim()) errors.title = 'Title is required';
  if (!firstName.trim()) errors.firstName = 'First name is required';
  if (!surname.trim()) errors.surname = 'Surname is required';
  
  const dobError = validateDateOfBirth(day, month, year);
  if (dobError) errors.dateOfBirth = dobError;
  
  return errors;
}

export function validatePostcode(postcode: string): string | undefined {
  const trimmed = postcode.trim();
  
  if (!trimmed) return 'Postcode is required';
  if (!UK_POSTCODE.test(trimmed)) return 'Enter a valid UK postcode';
}

export function validateAddress(
  postcode: string,
  addressLine1: string,
  townCity: string,
  county: string
): AddressErrors {
  const errors: AddressErrors = {};
  
  const postcodeError = validatePostcode(postcode);
  if (postcodeError) errors.postcode = postcodeError;
  
  if (!addressLine1.trim()) errors.addressLine1 = 'Address Line 1 is required';
  if (!townCity.trim()) errors.townCity = 'Town/City is required';
  if (!county.trim()) errors.county = 'County is required';
  
  return errors;
}