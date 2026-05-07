"use client";

import { ComponentProps, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppContext } from "@/contexts/AppProvider";
import PageLoading from "@/components/shared/PageLoading";
import { UserRole } from "@/api/_auth/models/PostLogin";

const protectedRoute =
  (allowedRoles: UserRole[] = []) =>
  (Component: any) => {
    return (props: ComponentProps<typeof Component>) => {
      const { initialised, user } = useAppContext();
      const router = useRouter();
      const pathname = usePathname();

      const routeTo = (url: string) => {
        setTimeout(() => {
          router.replace(url);
        }, 10);
      };

      useEffect(() => {
        switch (true) {
          case initialised && !user:
            routeTo("/home?redirect=" + encodeURIComponent(pathname));
            break;

          case user &&
            allowedRoles.length !== 0 && // so it won't catch when we just want to protect the route and don't pass any role
            !allowedRoles.includes(user.role):
            routeTo("/home");
            break;

          default:
            break;
        }
      }, [initialised, user?.tokens.access_token, router]);

      if (
        !user ||
        (allowedRoles.length !== 0 && !allowedRoles.includes(user.role))
      ) {
        return <PageLoading />;
      }

      return <Component {...props} />;
    };
  };

export default protectedRoute;
