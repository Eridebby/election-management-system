"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import local from "utils/local";
import api from "api";

import { IUser, RFC } from "types";

const AppContext = createContext({} as IAppContext);
export const useAppContext = () => useContext(AppContext);

const AppProvider: RFC = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [initialised, setInitialised] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  // const loginRedirect = params.get("redirect");
  const sessionExpiredShownRef = useRef(false);

  useEffect(() => {
    const user = local.getItem<IUser>(local.keys.USER);
    setUser(user);
    setInitialised(true);
  }, []);

  useEffect(() => {
    if (initialised) {
      if (user) {
        local.setItem(local.keys.USER, user);
        // redirect();
      } else {
        local.removeItem(local.keys.USER);
      }
    }
  }, [user?.tokens.access_token, initialised]);

  useEffect(() => {
    const requestInterceptor = api.interceptors.request.use(
      (config) => {
        const user = local.getItem<IUser>(local.keys.USER);
        // if (user && user.tokens.access_token) {
        //   config.headers["Authorization"] =
        //     `Bearer ${user.tokens.access_token}`;
        // }
        return config;
      },
      (error) => Promise.reject(error),
    );

    const responseInterceptor = api.interceptors.response.use(
      (res) => res,
      async (err) => {
        const status = err.response?.status;

        if (
          status === 401 &&
          pathname !== "/signin" &&
          !sessionExpiredShownRef.current
        ) {
          sessionExpiredShownRef.current = true;
          toast.error("Session expired");
          setUser(null);
        }

        if (status >= 500) {
          toast.error("Server error");
        }

        return Promise.reject(err);
      },
    );

    return () => {
      api.interceptors.request.eject(requestInterceptor);
      api.interceptors.response.eject(responseInterceptor);
    };
  }, [pathname]);

  // 🔽 ADD THIS useEffect to detect tab visibility change
  // useEffect(() => {
  //   const handleVisibilityChange = async () => {
  //     if (document.visibilityState === "visible") {
  //       try {
  //         await api.get("/ping/");
  //         console.log("Ping successful");
  //       } catch (error) {
  //         console.error("Ping failed", error);
  //         setUser(null);
  //         router.push("/home");
  //         toast.error("Your session has expired.");
  //       }
  //     }
  //   };

  //   document.addEventListener("visibilitychange", handleVisibilityChange);
  //   return () => {
  //     document.removeEventListener("visibilitychange", handleVisibilityChange);
  //   };
  // }, []);

  const getRouteAfterLogin = (): string => {
    if (pathname !== "/signin") {
      return pathname;
    }
    return "/";
  };

  // const redirect = () => {
  //   if (!user) return;
  //   router.push(loginRedirect || getRouteAfterLogin());
  // };

  const redirect = () => {};

  return (
    <AppContext.Provider
      value={{
        user,
        initialised,
        setUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;

interface IAppContext {
  user: IUser | null;
  initialised: boolean;
  setUser: React.Dispatch<React.SetStateAction<IUser | null>>;
}
