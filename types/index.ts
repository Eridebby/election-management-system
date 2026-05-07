import { IPostLoginResponse } from "@/api/_auth/models/PostLogin";
import { FC, PropsWithChildren } from "react";

export type RFC<T = {}> = FC<PropsWithChildren<T>>;
export type IUser = IPostLoginResponse;
export type PaymentGateways = "paystack" | "kora" | "remita";
export enum SetupProgress {
  Location = "location",
  Nin = "nin",
  Membership = "membership",
}
