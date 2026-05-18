"use client";

import {
  Group,
  Flex,
  Image,
  Burger,
  Drawer,
  ActionIcon,
  Text,
  TextInput,
  Popover,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import ProfileInfo from "./ProfileInfo";
import Navbar from "./Navbar";
import { useLayoutContext } from "./LayoutProvider";
import NotificationsPopover from "./NotificationsPopover";
import { IconSearch, IconBell, IconSettings } from "@tabler/icons-react";
import IconSetting from "@/components/icons/IconSetting";
import MenuPopover from "../MenuPopOver";

const Header = () => {
  const pathname = usePathname(); // ✅ correct place

  // ✅ Handles both static and dynamic routes
  // const getTitle = () => {
  //   if (pathname.startsWith("/dashboard")) return "Dashboard";
  //   if (pathname.startsWith("/polling-report")) return "Polling Report";
  //   if (pathname.startsWith("/users")) return "Users";
  //   if (pathname.startsWith("/settings")) return "Settings";
  //   return "Dashboard";
  // };

  const getTitle = () => {
    if (pathname.includes("polling-report")) return "Polling Report";
    if (pathname.includes("regional-insights")) return "Regional Insights";
    if (pathname.includes("survey-data")) return "Survey Data";
    if (pathname.includes("news-feeds")) return "News Feeds";
    if (pathname.includes("data-entry")) return "Admin Tools";
    if (pathname.includes("view-results")) return "Admin Tools";
    if (pathname.includes("geographic-profiling"))
      return "Geographic Profiling";
    if (pathname.includes("voter-records")) return "Voter Records";
    if (pathname.includes("dashboard")) return "Dashboard";
    return "Dashboard";
  };

  const { navbarOpened, toggleNavbar } = useLayoutContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)", false);

  const [lastPath, setLastPath] = useState(pathname);

  // Close drawer after navigation
  useEffect(() => {
    if (isMobile && pathname !== lastPath) {
      setMobileMenuOpen(false);
      setLastPath(pathname);
    }
  }, [pathname, lastPath, isMobile]);

  useEffect(() => {
    if (!isMobile) {
      setMobileMenuOpen(false);
    }
  }, [isMobile]);

  return (
    <>
      <Group justify="space-between" h="100%" w="100%" py="2xl">
        {/* LEFT SIDE — TITLE */}
        {!isMobile && (
          <Flex align="center" gap={32}>
            <Text fw={600} fz={16}>
              {getTitle()}
            </Text>

            <TextInput
              placeholder="Search..."
              rightSection={<IconSearch size={16} />}
              radius="md"
              w={250} // adjust width as needed
            />
          </Flex>
        )}

        {/* RIGHT SIDE */}
        {isMobile ? (
          <Flex justify="space-between" align="center" w="100%" p="md">
            <Image
              src="/images/tinubu.svg"
              alt="logo"
              width={148.5}
              height={40}
            />

            <Burger
              opened={false}
              onClick={() => setMobileMenuOpen(true)}
              size="sm"
            />
          </Flex>
        ) : (
          <Group gap={24}>
            <NotificationsPopover />

            <ActionIcon variant="subtle" radius="xl">
              <IconSettings size={20} />
            </ActionIcon>

            <Group gap={24}>
              <Flex direction="column" justify="space-between" h="100%">
                <ProfileInfo />
                <MenuPopover />
              </Flex>
            </Group>

            {/* <ProfileInfo /> */}
          </Group>
        )}
      </Group>

      {/* MOBILE MENU */}
      <Drawer
        opened={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        padding="md"
        size="xs"
        position="left"
        overlayProps={{ opacity: 0.5, blur: 4 }}
      >
        <Navbar />
      </Drawer>
    </>
  );
};

export default Header;
