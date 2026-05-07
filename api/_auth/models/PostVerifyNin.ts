// payload
export interface IPostVerifyNinBody {
  nin: string
}

// response
export interface IPostVerifyNinResponse {
  message: string;
  data:    IPostVerifyNinResponseData;
}

export interface IPostVerifyNinResponseData {
  nin: string;
}


// error
export interface IPostVerifyNinError {
  message: string;
  errors:  Errors;
}

export interface Errors {
  details: Details;
}

export interface Details {
  nin: string[];
}
