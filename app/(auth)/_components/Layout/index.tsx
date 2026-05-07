"use client";
import { redirect } from "next/navigation";
import { AppShell, Drawer } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Header from "./Header";
import Navbar from "./Navbar";
import local from "@/utils/local";
import { RFC } from "types";
import ProfileInfo from "@/app/dashboard/_components/layout/ProfileInfo";

const Layout: RFC = ({ children }) => {
  const [navbarOpened, { toggle: toggleNavbar }] = useDisclosure();
  const [cartOpened, { open: openCart, close: closeCart }] = useDisclosure();
  const user = local.getItem(local.keys.USER);

  if (user) redirect("/");

  return (
    <>
      <AppShell
        // header={{ height: 80 }}
        navbar={{
          width: 300,
          breakpoint: "md",
          collapsed: { desktop: true, mobile: !navbarOpened },
        }}
        // styles={{ header: { alignContent: "center" } }}
      >
        {/* <AppShell.Header>
          <Header
            navbarOpened={navbarOpened}
            toggleNavbar={toggleNavbar}
            openCart={openCart}
          />
        </AppShell.Header> */}

        <AppShell.Navbar>{/* <ProfileInfo /> */}</AppShell.Navbar>

        <AppShell.Main style={{ display: "flex", flexDirection: "column" }}>
          {children}
        </AppShell.Main>

        {/* <AppShell.Footer pos={"static"}>
        </AppShell.Footer> */}
      </AppShell>
    </>
  );
};

export default Layout;
