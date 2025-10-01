export interface PersonalDetails {
  title: string;
  firstName: string;
  surname: string;
  dateOfBirth: {
    day: string;
    month: string;
    year: string;
  };
}

export interface ContactInfo {
  mobile: string;
  email: string;
}

export interface Address {
  postcode: string;
  addressLine1: string;
  addressLine2: string;
  townCity: string;
  county: string;
}

export interface FormData {
  personalDetails: PersonalDetails;
  contactInfo: ContactInfo;
  address: Address;
  signature: string;
}

export interface GenericValidationErrors {
  [key: string]: string;
}
