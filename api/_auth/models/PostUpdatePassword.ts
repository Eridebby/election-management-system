// payload
export interface IPostUpdatePasswordBody {
  // email:	string,
  default_password:	string,
  new_password:	string,
  }

// response
export interface IPostUpdatePasswordResponse {
  message: string;
}


// error
export interface IPostUpdatePasswordError {
  non_field_errors: string[];
}
