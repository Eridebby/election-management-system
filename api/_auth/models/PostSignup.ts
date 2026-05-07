// body
export interface IPostSignupBody {
  first_name:    string;
  last_name:     string;
  email:         string;
  role:          number;
}

// response
export interface IPostSignupResponse {
  message: string;
  tokens:  Tokens;
  data:    IPostSignupResponseData;
}


export interface Tokens {
  access_token:  string;
  refresh_token: string;
}

export interface IPostSignupResponseData {
  user: User;
}

export interface User {
  user_uuid:    string;
  email:        string;
  first_name:   string;
  last_name:    string;
  phone_number: string;
  birthday:     Date;
}


// error
export interface IPostSignupError {
  message: string;
  errors:  IPostSignupErrors;
}

export interface IPostSignupErrors {
  details: IPostSignupDetails;
}

export interface IPostSignupDetails {
  email:        string[];
  phone_number: string[];
}

