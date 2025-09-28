import { ValidationErrors } from '../types';

export const validateEmail = (email: string): string => {
  // TODO: Implement email validation
  return '';
};

export const validateMobile = (mobile: string): string => {
  // TODO: Implement mobile validation (10-15 digits only)
  return '';
};

export const validateRequired = (value: string, fieldName: string): string => {
  // TODO: Implement required field validation
  return '';
};

export const validateContactInfo = (
  mobile: string,
  email: string
): ValidationErrors => {
  // TODO: Combine mobile and email validation
  const errors: ValidationErrors = {};
  return errors;
};

export const validatePostcode = (postcode: string): string => {
  // TODO: Implement UK postcode validation
  return '';
};

export const validatePersonalDetails = (
  title: string,
  firstName: string,
  surname: string,
  dateOfBirth: { day: string; month: string; year: string }
): ValidationErrors => {
  // TODO: Validate personal details form
  const errors: ValidationErrors = {};
  return errors;
};

export const validateAddress = (addressData: {
  postcode: string;
  addressLine1: string;
  townCity: string;
}): ValidationErrors => {
  // TODO: Validate address form
  const errors: ValidationErrors = {};
  return errors;
};
