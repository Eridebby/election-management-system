import axios, { AxiosError } from "axios";

export const isAxiosError = <T = any>(
  err: Error,
): err is Required<AxiosError<T, any>> =>
  axios.isAxiosError<T>(err) && Boolean(err.response);
