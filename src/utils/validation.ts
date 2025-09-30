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

/**
 * Validates email format
 * Must not be empty and must be in valid email format
 */
export function validateEmail(email: string): string | undefined {
  const trimmedEmail = email.trim();
  
  if (!trimmedEmail) {
    return 'Email is required';
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return 'Enter a valid email address (e.g., name@example.com)';
  }
  
  return undefined;
}

/**
 * Validates mobile number
 * Must not be empty, contain only digits, and be between 10-15 digits
 */
export function validateMobile(mobile: string): string | undefined {
  const trimmedMobile = mobile.trim();
  
  if (!trimmedMobile) {
    return 'Mobile number is required';
  }
  
  const digitsOnly = /^\d+$/;
  if (!digitsOnly.test(trimmedMobile)) {
    return 'Mobile number must contain only digits';
  }
  
  if (trimmedMobile.length < 10 || trimmedMobile.length > 15) {
    return 'Mobile number must be between 10-15 digits';
  }
  
  return undefined;
}

/**
 * Validates all contact fields
 */
export function validateContactInfo(mobile: string, email: string): ContactErrors {
  const errors: ContactErrors = {};
  
  const mobileError = validateMobile(mobile);
  if (mobileError) {
    errors.mobile = mobileError;
  }
  
  const emailError = validateEmail(email);
  if (emailError) {
    errors.email = emailError;
  }
  
  return errors;
}

/**
 * Validates personal details
 */
export function validatePersonalDetails(
  title: string,
  firstName: string,
  surname: string,
  day: string,
  month: string,
  year: string
): PersonalDetailsErrors {
  const errors: PersonalDetailsErrors = {};

  if (!title.trim()) {
    errors.title = 'Title is required';
  }

  if (!firstName.trim()) {
    errors.firstName = 'First name is required';
  }

  if (!surname.trim()) {
    errors.surname = 'Surname is required';
  }

  // Validate date of birth
  const dayNum = parseInt(day);
  const monthNum = parseInt(month);
  const yearNum = parseInt(year);

  if (!day || !month || !year) {
    errors.dateOfBirth = 'Date of birth is required';
  } else if (isNaN(dayNum) || isNaN(monthNum) || isNaN(yearNum)) {
    errors.dateOfBirth = 'Date of birth must contain valid numbers';
  } else if (dayNum < 1 || dayNum > 31) {
    errors.dateOfBirth = 'Day must be between 1 and 31';
  } else if (monthNum < 1 || monthNum > 12) {
    errors.dateOfBirth = 'Month must be between 1 and 12';
  } else if (yearNum < 1900 || yearNum > new Date().getFullYear()) {
    errors.dateOfBirth = 'Please enter a valid year';
  }

  return errors;
}

export interface AddressErrors {
  postcode?: string;
  addressLine1?: string;
  townCity?: string;
  county?: string;
}

const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

/**
 * Validates UK postcode format
 */
export function validatePostcode(postcode: string): string | undefined {
  const trimmedPostcode = postcode.trim();
  
  if (!trimmedPostcode) {
    return 'Postcode is required';
  }
  
  if (!UK_POSTCODE.test(trimmedPostcode)) {
    return 'Enter a valid UK postcode';
  }
  
  return undefined;
}

/**
 * Validates address fields
 * Note: addressLine2 is optional
 */
export function validateAddress(
  postcode: string,
  addressLine1: string,
  townCity: string,
  county: string
): AddressErrors {
  const errors: AddressErrors = {};

  const postcodeError = validatePostcode(postcode);
  if (postcodeError) {
    errors.postcode = postcodeError;
  }

  if (!addressLine1.trim()) {
    errors.addressLine1 = 'Address Line 1 is required';
  }

  if (!townCity.trim()) {
    errors.townCity = 'Town/City is required';
  }

  if (!county.trim()) {
    errors.county = 'County is required';
  }

  return errors;
}