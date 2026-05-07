"use client";

import { useEffect } from "react";
import { AppShell } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { usePathname, useRouter } from "next/navigation";
import { useAppContext } from "@/contexts/AppProvider";
import Navbar from "./Navbar";
import Header from "./Header";
import LayoutProvider from "./LayoutProvider";
import { RFC } from "@/types";
import { useDashboardContext } from "@/contexts/DashboardProvider";
// import ProductDetailModal from "../../products/_components/ProductDetailModal";
// import ViewRoleModal from "../../settings/access_control/_components/ViewRoleModal";

const Layout: RFC = ({ children }) => {
  const [opened, { toggle }] = useDisclosure(true);
  const { user } = useAppContext();
  const pathname = usePathname();
  const { selectedProductId, setSelectedProductId } = useDashboardContext();
  const { selectedRoleId, setSelectedRoleId } = useDashboardContext();

  const isUserDetailsPage =
    pathname?.startsWith("/dashboard/users/") &&
    pathname.split("/").length === 4;

  // ✅ Skip layout completely for user detail page
  if (isUserDetailsPage) {
    return <>{children}</>;
  }

  return (
    <>
      <LayoutProvider navbarOpened={opened} toggleNavbar={toggle}>
        <AppShell
          layout="alt"
          header={{ height: 60 }}
          navbar={{
            width: opened ? 300 : 120,
            breakpoint: "sm",
            collapsed: { mobile: opened },
          }}
          padding={24}
        >
          <AppShell.Header px={24}>
            <Header />
          </AppShell.Header>

          <AppShell.Navbar pb={24}>
            <Navbar />
          </AppShell.Navbar>

          <AppShell.Main bg={"#F7F7F7"}>{children}</AppShell.Main>
        </AppShell>
      </LayoutProvider>

      {/* <ProductDetailModal
        productId={selectedProductId}
        opened={!!selectedProductId}
        onClose={() => setSelectedProductId(null)}
      /> */}

      {/* <ViewRoleModal
        roleId={selectedRoleId}
        opened={!!selectedRoleId}
        onClose={() => setSelectedRoleId(undefined)}
      /> */}
    </>
  );
};

export default Layout;
