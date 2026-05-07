// payload
export interface IPostPartnerSignupBody {
  title?:                   string;
  email:                   string;
  first_name:              string;
  last_name:               string;
  phone_number:            string;
  name:                    string;
  business_license_number?: string;
  opening_time:            string;
  closing_time:            string;
  referrer_code?:           string;
  password1:               string;
  password2:               string;
}

// response
export interface IPostPartnerSignupResponse {
  message: string;
  data:    IPostPartnerSignupResponseData;
}

export interface IPostPartnerSignupResponseData {
  user: User;
}

export interface User {
  user_uuid:               string;
  title:                   string;
  email:                   string;
  first_name:              string;
  last_name:               string;
  phone_number:            string;
  name:                    string;
  business_license_number: null;
  opening_time:            string;
  closing_time:            string;
}


// error
export interface IPostPartnerSignupError {
  message: string;
  errors:  Errors;
}

export interface Errors {
  details: Details;
}

export interface Details {
  email:                   string[];
  phone_number:            string[];
  name:                    string[];
  business_license_number: string[];
  hours_of_operation:      string[];
  size_of_store:           string[];
  referrer_code:           string[];
}



// error
// export interface IPostPartnerSignupError {
//   email:                   string[];
//   phone_number:            string[];
//   name:                    string[];
//   business_license_number: string[];
//   hours_of_operation:      string[];
//   size_of_store:           string[];
//   referrer_code:           string[];
// }

// export interface PhoneNumber {
//   phone_number: string;
// }

// export interface ReferrerCode {
//   referrer_code: string;
// }
