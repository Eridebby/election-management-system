// payload
export interface IPatchGenerateOtpBody {
    email:        string;
    phone_number: string;
}

// response
export interface IPatchGenerateOtpResponse {
    message:     string;
    otp_expiry:  Date;
    max_otp_try: number;
    otp_max_out: null;
}

// error
export interface IPatchGenerateOtpError {
    error: string;
}
