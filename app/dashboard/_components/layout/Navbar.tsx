"use client";

import {
  ActionIcon,
  AppShell,
  Divider,
  Group,
  NavLink,
  Stack,
  Box,
  Button,
  Menu,
  Flex,
  Text,
} from "@mantine/core";
import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import Logo from "@/public/images/site-logo.svg";
// import LogoIcon from "@/public/images/brand/logo-icon.svg";
import { useAppContext } from "@/contexts/AppProvider";
import { useQueryClient } from "@tanstack/react-query";
import { useDisclosure } from "@mantine/hooks";
import { LuLogOut } from "react-icons/lu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMediaQuery } from "@mantine/hooks";
import ProfileInfo from "./ProfileInfo";
import IconSvg from "@/components/icons/IconSvg";
import { FiLogOut } from "react-icons/fi";
import Dialog from "@/components/shared/Dialog";
import IconViewResults from "@/components/icons/IconViewResults";
import IconPolling from "@/components/icons/IconPolling";
import IconDashboard from "@/components/icons/IconDashboard";
import { HiLogout } from "react-icons/hi";
import IconGeographicProfile from "@/components/icons/IconGeographicProfile";
import IconVoterRecords from "@/components/icons/IconVoterRecords";
import IconCompareData from "@/components/icons/IconCompareData";
import IconCompaignStrategy from "@/components/icons/IconCampaignStrategy";
import IconSettings from "@/components/icons/IconSetting";
import IconChevronRight from "@/components/icons/IconChevronRight";
import IconNewsFeeds from "@/components/icons/IconNewsFeeds";
import IconInfoCircle from "@/components/icons/IconInfoCircle";
import IconDataEntry from "@/components/icons/IconDataEntry";
import IconRegionalInsight from "@/components/icons/IconRegionalInsight";
import queryKeys from "@/utils/queryKeys";
import { emptyCart } from "@/utils";
import { RFC } from "@/types";
import { useLayoutContext } from "./LayoutProvider";
import IconLogout from "@/components/icons/IconLogout";
// import { IconFilter, IconSettings } from "@tabler/icons-react";

const Navbar = () => {
  const { user, setUser } = useAppContext();
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const { navbarOpened, toggleNavbar } = useLayoutContext();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [opened, { close, open }] = useDisclosure(false);
  const [menuOpen, setMenuOpen] = useState(true);

  const logout = () => {
    // queryClient.setQueryData([queryKeys.GET_PERMISSION], emptyCart);
    setUser(null);
  };

  const route = (path?: string) => (path ? `/dashboard${path}` : "/dashboard");

  const toggleExpand = (itemText: string, level: number) => {
    setExpandedItems((prev) => {
      const newExpanded = [...prev];
      const isAlreadyExpanded = prev[level] === itemText;

      if (isAlreadyExpanded) {
        return newExpanded.slice(0, level);
      }

      newExpanded[level] = itemText;
      return newExpanded.slice(0, level + 1);
    });
  };

  useEffect(() => {
    const findExpandedParents = (
      items: NavItem[],
      currentPath: string,
      parentTrail: string[] = [],
    ): string[] => {
      for (const item of items) {
        const label = item.text ?? item.title ?? "";
        const fullPath = item.path ? route(item.path) : "";

        if (fullPath && currentPath.startsWith(fullPath)) {
          return [...parentTrail];
        }

        if (item.children) {
          const match = findExpandedParents(item.children, currentPath, [
            ...parentTrail,
            label,
          ]);
          if (match.length) return match;
        }
      }
      return [];
    };

    //   const visibleTopItems = getVisibleNavItems(); // filtered based on accessible_modules
    //   const expanded = findExpandedParents(visibleTopItems, pathname);
    //   setExpandedItems(expanded);
    // }, [pathname, user?.accessible_modules]);

    const expanded = findExpandedParents(navItems.top, pathname);
    setExpandedItems(expanded);
  }, [pathname]);

  // const getVisibleNavItems = (): NavItem[] => {
  //   const accessibleModules = user?.accessible_modules ?? [];

  //   const allowedModuleNames = new Set(
  //     accessibleModules.map((mod) => mod.name.toLowerCase()),
  //   );

  //   const filterItemsByAccess = (items: NavItem[]): NavItem[] => {
  //     return items
  //       .map((item) => {
  //         const label = item.text ?? item.title ?? "";
  //         const hasAccess = allowedModuleNames.has(label.toLowerCase());

  //         const filteredChildren = item.children
  //           ? filterItemsByAccess(item.children)
  //           : undefined;

  //         // If parent has access or any of its children are accessible, keep it
  //         if (hasAccess || (filteredChildren && filteredChildren.length > 0)) {
  //           return {
  //             ...item,
  //             children: filteredChildren?.length ? filteredChildren : undefined,
  //           };
  //         }

  //         return null;
  //       })
  //       .filter(Boolean) as NavItem[];
  //   };

  //   return filterItemsByAccess(navItems.top);
  // };

  // console.log(user?.accessible_modules);
  const hasMatchingDescendant = (items: NavItem[], path: string): boolean => {
    return items.some((item) => {
      const fullPath = item.path ? route(item.path) : "";

      if (fullPath && (path === fullPath || path.startsWith(fullPath + "/"))) {
        return true;
      }

      return item.children ? hasMatchingDescendant(item.children, path) : false;
    });
  };

  const renderNavItems = (items: NavItem[], level = 0) => {
    return items.map((item, index) => {
      const key = `${item.title || item.text}-${level}-${index}`;
      const itemText = item.text ?? item.title ?? "";
      const fullPath = item.path ? route(item.path) : "";
      const isExactActive = pathname === fullPath;
      const hasActiveChild = item.children
        ? hasMatchingDescendant(item.children, pathname)
        : false;

      const active = isExactActive || hasActiveChild;

      const isExpanded = expandedItems.includes(itemText);
      const paddingLeft = 4 + level * 10;

      if (item.children) {
        return (
          <Stack key={key} gap={0}>
            <Group wrap="nowrap" style={{ paddingLeft }}>
              <Box
                style={{
                  // background:
                  //   active && (!item.children || isExpanded)
                  //     ? "#308D30"
                  //     : "transparent",
                  background: active ? "#308D30" : "transparent",
                  borderRadius: "0px 4px 4px 0px",
                  width: 4,
                  height: 20,
                  transition: "background 0.2s ease-in-out",
                  visibility: active ? "visible" : "hidden",
                }}
              />
              <Button
                onClick={() => toggleExpand(itemText, level)}
                style={{
                  all: "unset",
                  cursor: "pointer",
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  textAlign: "left",
                }}
              >
                <NavLink
                  active={active}
                  label={
                    !isMobile && !navbarOpened ? "" : item.title || item.text
                  }
                  color={active ? "#308D30" : "#606060"}
                  h={44}
                  px={16}
                  leftSection={
                    item.icon ? (
                      <item.icon
                        size={20}
                        fill={active ? "#308D30" : "#606060"}
                      />
                    ) : (
                      <Box w={20} h={20} />
                    )
                  }
                  rightSection={
                    navbarOpened ? (
                      <Box
                        style={{
                          marginTop: 10,
                          position: "absolute",
                          right: 25,
                          transform: isExpanded
                            ? "rotate(90deg)"
                            : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                        }}
                      >
                        <IconChevronRight size={20} />
                      </Box>
                    ) : null
                  }
                  // styles={{
                  //   root: {
                  //     borderRadius: 8,
                  //     display: "flex",
                  //     justifyContent: "space-between",
                  //     alignItems: "center",
                  //     width: "100%",
                  //     minWidth: "270px",
                  //     maxWidth: "100%",
                  //     "@media (max-width: 768px)": {
                  //       minWidth: "100%",
                  //       padding: "8px 12px",
                  //     },
                  //   },
                  //   label: {
                  //     fontSize: 14,
                  //     fontWeight: active ? 500 : 400,
                  //     flexGrow: 1,
                  //     overflow: "hidden",
                  //     textOverflow: "ellipsis",
                  //     whiteSpace: "nowrap",
                  //   },
                  // }}

                  styles={{
                    root: {
                      borderRadius: 8,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      width: "100%",
                      minWidth: isMobile ? "100%" : "270px", // ✅ Conditional based on isMobile
                      maxWidth: "100%",
                      padding: isMobile ? "8px 12px" : undefined, // ✅ Conditional padding
                    },
                    label: {
                      fontSize: 14,
                      fontWeight: active ? 500 : 400,
                      flexGrow: 1,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    },
                  }}
                />
              </Button>
            </Group>
            {isExpanded && item.children && (
              <Box w="100%">{renderNavItems(item.children, level + 1)}</Box>
            )}
          </Stack>
        );
      } else {
        return (
          <Group key={key} wrap="nowrap" style={{ paddingLeft }}>
            <Box
              style={{
                background: active ? "#308D30" : "transparent",
                borderRadius: "0px 4px 4px 0px",
                width: 4,
                height: 20,
                visibility: active ? "visible" : "hidden",
              }}
            />
            <NavLink
              component={Link}
              active={active}
              href={route(item.path)}
              label={!isMobile && !navbarOpened ? "" : item.title || item.text}
              color="#308D30"
              h={44}
              px={16}
              leftSection={
                level === 0 ? (
                  item.icon ? (
                    <item.icon
                      size={20}
                      fill={active ? "#308D30" : "#606060"}
                    />
                  ) : (
                    <Box w={20} h={20} />
                  )
                ) : (
                  <Box
                    w={20}
                    h={20}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      w={6}
                      h={6}
                      bg={active ? "#308D30" : "#999"}
                      style={{ borderRadius: "50%" }}
                    />
                  </Box>
                )
              }
              onClick={() => {
                if (isMobile) setMobileOpen(false);
              }}
              styles={{
                label: { fontSize: 14, fontWeight: active ? 500 : 400 },
                root: { borderRadius: 8 },
              }}
            />
          </Group>
        );
      }
    });
  };

  return (
    <>
      <AppShell.Section px={24} style={{ borderBottom: "1px solid #E1E4EA" }}>
        {!isMobile && (
          <Group justify="space-between" wrap="nowrap" h="100%">
            <Image
              src={navbarOpened ? Logo : "/images/tinubu.svg"}
              alt="logo"
              height={navbarOpened ? 59 : 60}
              width={navbarOpened ? 80 : 50}
              className={`${navbarOpened ? "mt-4 mb-4" : "mt-5 mb-5"}`}
            />

            <ActionIcon
              variant="subtle"
              color="#475367"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                toggleNavbar();
              }}
            >
              <IconSvg />
            </ActionIcon>
          </Group>
        )}

        {isMobile && null}
      </AppShell.Section>

      <AppShell.Section
        grow
        mt={24}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflowX: "hidden",
        }}
      >
        <Stack gap={4} pr={8}>
          <Text
            fw={500}
            mb={4}
            mt={10}
            c="#667185"
            fz={12}
            style={{ paddingLeft: 40 }}
          >
            MAIN MENU
          </Text>
          {/* {renderNavItems(getVisibleNavItems())} */}
          {renderNavItems(navItems.top)}
          <Divider color="#F0F2F5" mt={8} ml={8} />
        </Stack>
        <Stack gap={4} pr={8}>
          <Text
            fw={500}
            mb={4}
            mt={20}
            c="#667185"
            fz={12}
            style={{ paddingLeft: 40 }}
          >
            ADMIN TOOLS
          </Text>

          {navItems.middle && (
            <>
              {renderNavItems(navItems.middle)}
              <Divider color="#F0F2F5" mt={4} mb={4} ml={8} />
            </>
          )}
        </Stack>
        <Stack gap={4} pr={8} pb={12}>
          <Text
            fw={500}
            mb={4}
            mt={20}
            c="#667185"
            fz={12}
            style={{ paddingLeft: 40 }}
          >
            SUPPORT
          </Text>
          {navItems.bottom.map((item, index) => {
            const active =
              pathname === route(item.path) ||
              pathname.startsWith(route(item.path) + "/");

            return (
              <Group key={index} wrap="nowrap">
                <Box
                  style={{
                    // background: "#308D30",
                    background: active ? "#308D30" : "transparent",
                    borderRadius: "0px 4px 4px 0px",
                    width: 4,
                    height: 20,
                    visibility: active ? "visible" : "hidden",
                  }}
                />
                <NavLink
                  component={Link}
                  active={active}
                  href={route(item.path)}
                  label={
                    !isMobile && !navbarOpened ? "" : item.title || item.text
                  }
                  color="#308D30"
                  h={44}
                  leftSection={
                    item.icon ? (
                      <item.icon
                        size={20}
                        fill={active ? "#308D30" : "#606060"}
                      />
                    ) : (
                      <Box w={20} h={20} />
                    )
                  }
                  styles={{
                    label: { fontSize: 14, fontWeight: active ? 500 : 400 },
                    root: { borderRadius: 8 },
                  }}
                />
              </Group>
            );
          })}
          <Divider color="#F0F2F5" mt={24} ml={8} />
        </Stack>
      </AppShell.Section>

      <AppShell.Section px={24} py={12}>
        <Group justify="space-between" mt={20} wrap="nowrap">
          <ProfileInfo />
          Ogunmola Deborah E.
        </Group>
      </AppShell.Section>
      {/* {isMobile && ( */}
      <AppShell.Section px={24} py={12}>
        <Group justify="space-between" wrap="nowrap">
          {<ProfileInfo />}

          <Flex align="center" gap="xs">
            <Box color="red" onClick={open}>
              <IconLogout fontSize={18} />
            </Box>

            <Box mb={8} onClick={open} style={{ cursor: "pointer" }}>
              Logout
            </Box>
          </Flex>
        </Group>
      </AppShell.Section>
      {/* )} */}

      <Dialog
        onConfirm={logout}
        opened={opened}
        close={close}
        icon={HiLogout}
        color="2, 82%, 44%"
        confirmBtnLabel="Logout"
      >
        Are you sure you want to logout of your account?
      </Dialog>
    </>
  );
};

export default Navbar;

// Types
interface NavItem {
  title?: string;
  text?: string;
  path?: string;
  moduleName?: string;
  icon?: React.ElementType;
  children?: NavItem[];
}

const navItems: { top: NavItem[]; middle: NavItem[]; bottom: NavItem[] } = {
  top: [
    { title: "Dashboard", path: "/home", icon: IconDashboard },
    { title: "Polling Report", path: "/polling-report", icon: IconPolling },
    {
      title: "Regional Insights",
      path: "/regional-insights",
      icon: IconRegionalInsight,
    },
    { title: "Compare Data", path: "/survey-data", icon: IconCompareData },
    {
      title: "Campaign Strategy",
      path: "/campaign-strategy",
      icon: IconCompaignStrategy,
    },
    { title: "News Feeds", path: "/news-feeds", icon: IconNewsFeeds },
    {
      title: "Geographic Profiling",
      path: "/geographic-profiling",
      icon: IconGeographicProfile,
    },
    { title: "Voter Records", path: "/voter-records", icon: IconVoterRecords },
  ],
  middle: [
    { title: "Data Entry", path: "/data-entry", icon: IconDataEntry },
    { title: "View Results", path: "/view-results", icon: IconViewResults },
  ],
  bottom: [
    { title: "Settings", path: "/settings", icon: IconSettings },
    { title: "Help Center", path: "/help-center", icon: IconInfoCircle },
  ],
};
