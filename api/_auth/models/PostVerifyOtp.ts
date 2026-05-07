// payload
export interface IPostVerifyOtpBody {
    otp:          string;
    email:        string;
    phone_number: string;
}

// response
export interface IPostVerifyOtpResponse {
    message: string;
}


// error
export interface IPostVerifyOtpError {
    error: string;
}
