// payload
export interface IPostResetPasswordBody {
  otp:       string;
  email:     string;
  password1: string;
  password2: string;
}

// response
export interface IPostResetPasswordResponse {
  message: string;
}


// error
export interface IPostResetPasswordError {
  non_field_errors: string[];
}
