// payload
export interface IPostMerchantSignupBody {
  title?:                   string;
  email:                   string;
  first_name:              string;
  last_name:               string;
  phone_number:            string;
  shop_name:                string;
  account_type:             BusinessType;
  referrer_code?:           string;
  password1:               string;
  password2:               string;
}

export enum BusinessType {
  Business = "Business",
  Individual = "Individual",
}

// response
export interface IPostMerchantSignupResponse {
  message: string;
  data:    IPostMerchantSignupResponseData;
}

export interface IPostMerchantSignupResponseData {
  user: User;
}

export interface User {
  user_uuid:    string;
  title:        string;
  email:        string;
  first_name:   string;
  last_name:    string;
  phone_number: string;
  shop_name:    string;
  account_type: string;
}




// error
export interface IPostMerchantSignupError {
  message: string;
  errors:  Errors;
}

export interface Errors {
  details: Details;
}

export interface Details {
  email:                   string[];
  phone_number:            PhoneNumber;
  name:                    string[];
  business_license_number: string[];
  hours_of_operation:      string[];
  size_of_store:           string[];
  referrer_code:           ReferrerCode;
}

export interface PhoneNumber {
  phone_number: string;
}

export interface ReferrerCode {
  referrer_code: string;
}
