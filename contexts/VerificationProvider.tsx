import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { RFC } from "types";

const VerificationContext = createContext({} as IVerificationContext);
export const useVerificationContext = () => useContext(VerificationContext);

const VerificationProvider: RFC = ({ children }) => {
  const [userData, setUserData] = useState<IUserData>();
  const [medium, setMedium] = useState<Medium>();
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [afterOtpRoute, setAfterOtpRoute] = useState<string>();

  const resetVerification = () => {
    setUserData(undefined);
    setMedium(undefined);
    setOtp("");
    setOtpSent(false);
    setAfterOtpRoute(undefined);
  };

  return (
    <VerificationContext.Provider
      value={{
        userData,
        medium,
        otp,
        otpSent,
        afterOtpRoute,
        setUserData,
        setMedium,
        setOtp,
        setOtpSent,
        setAfterOtpRoute,
        resetVerification,
      }}
    >
      {children}
    </VerificationContext.Provider>
  );
};

export default VerificationProvider;

interface IVerificationContext {
  userData: IUserData | undefined;
  medium: Medium | undefined;
  otp: string;
  otpSent: boolean;
  afterOtpRoute: string | undefined;
  setUserData: Dispatch<SetStateAction<IUserData | undefined>>;
  setMedium: Dispatch<SetStateAction<Medium | undefined>>;
  setOtp: Dispatch<SetStateAction<string>>;
  setOtpSent: Dispatch<SetStateAction<boolean>>;
  setAfterOtpRoute: Dispatch<SetStateAction<string | undefined>>;
  resetVerification: () => void;
}

export interface IUserData {
  id?: string;
  email?: string;
  phoneNumber?: string;
}

type Medium = "sms" | "email";
