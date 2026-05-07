import api from "api";
import { IPostSignupBody, IPostSignupResponse } from "./models/PostSignup";
import { IPostLoginBody, IPostLoginResponse } from "./models/PostLogin";
import { IPostVerifyOtpBody } from "./models/PostVerifyOtp";
import {
  IPatchGenerateOtpBody,
  IPatchGenerateOtpResponse,
} from "./models/PatchGenerateOtp";
import {
  IPostVerifyNinBody,
  IPostVerifyNinResponse,
} from "./models/PostVerifyNin";
import {
  IPostResetPasswordBody,
  IPostResetPasswordResponse,
} from "./models/PostResetPassword";
import {
  IPostUpdatePasswordBody,
  IPostUpdatePasswordResponse,
} from "./models/PostUpdatePassword";
import {
  IPostPartnerSignupBody,
  IPostPartnerSignupResponse,
} from "./models/PostPartnerSignup";
import {
  IPostMerchantSignupBody,
  IPostMerchantSignupResponse,
} from "./models/PostMerchantSignup";
import {
  IPostAssignChecklistPath,
  IPostAssignChecklistResponse,
} from "./models/PostAssignChecklist";
import {
  IPostVerificationEmailBody,
  IPostVerificationEmailResponse,
} from "./models/PostVerificationEmail";
import { IGetRolesParams, IGetRolesResponse, Role } from "./models/GetRoles";

const signup = async (body: IPostSignupBody) => {
  const url = `/admin/create/`;

  try {
    const { data } = await api.post<IPostSignupResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const login = async (body: IPostLoginBody) => {
  const url = `/admin/login/`;

  try {
    const { data } = await api.post<IPostLoginResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const merchantSignup = async (body: IPostMerchantSignupBody) => {
  const url = `/auth/register/merchant/`;

  try {
    const { data } = await api.post<IPostMerchantSignupResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const partnerSignup = async (body: IPostPartnerSignupBody) => {
  const url = `/store/registration/`;

  try {
    const { data } = await api.post<IPostPartnerSignupResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const generateOtp = async (body: Partial<IPatchGenerateOtpBody>) => {
  const url = `/admin/generate-otp/`;

  try {
    const { data } = await api.patch<IPatchGenerateOtpResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const verifyOtp = async (body: Partial<IPostVerifyOtpBody>) => {
  const url = `/admin/register/verify-otp/`;

  try {
    const { data } = await api.post<any>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const verifyNin = async (body: IPostVerifyNinBody) => {
  const url = `/check/verify-nin/`;

  try {
    const { data } = await api.post<IPostVerifyNinResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const resetPassword = async (body: IPostResetPasswordBody) => {
  const url = `/admin/reset-password/`;

  try {
    const { data } = await api.post<IPostResetPasswordResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const verifyEmail = async (body: IPostVerificationEmailBody) => {
  const url = `/admin/resend-verification/`;

  try {
    const { data } = await api.post<IPostVerificationEmailResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const updatePassword = async (body: Omit<IPostUpdatePasswordBody, "token">) => {
  const searchParams = new URLSearchParams(window.location.search);
  const token = searchParams.get("token");

  if (!token) throw new Error("Token is missing in the URL");

  const url = `/admin/update-password/?token=${encodeURIComponent(token)}`;

  try {
    const { data } = await api.post<IPostUpdatePasswordResponse>(url, body);
    return data;
  } catch (error) {
    throw error;
  }
};

const getRoles = async (params: Partial<IGetRolesParams> = {}) => {
  const url = `/permission/role/list/`;

  try {
    const { data } = await api.get<IGetRolesResponse>(url, { params });
    return data;
  } catch (error) {
    throw error;
  }
};

export default {
  verifyEmail,
  updatePassword,
  signup,
  login,
  merchantSignup,
  partnerSignup,
  generateOtp,
  verifyOtp,
  verifyNin,
  resetPassword,
  getRoles,
};
