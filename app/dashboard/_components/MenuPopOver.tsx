"use client";
import {
  Avatar,
  Box,
  Group,
  Indicator,
  Text,
  Menu,
  MenuProps,
  Button,
  ActionIcon,
  Stack,
} from "@mantine/core";
import { FiSettings, FiLogOut } from "react-icons/fi";
import { HiLogout } from "react-icons/hi";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";

import { useAppContext } from "@/contexts/AppProvider";
import { RFC } from "@/types";
import Dialog from "@/components/shared/Dialog";
import IconChevronDown from "@/components/icons/IconChevronDown";
import queryKeys from "@/utils/queryKeys";
import { emptyCart } from "@/utils";
import IconLogout from "@/components/icons/IconLogout";

const MenuPopover: RFC<MenuProps> = ({ children, ...props }) => {
  const [opened, { close, open }] = useDisclosure(false);
  const { user, setUser } = useAppContext();
  const router = useRouter();
  const queryClient = useQueryClient();

  const logout = () => {
    // queryClient.setQueryData([queryKeys.GET_PERMISSION], emptyCart);
    setUser(null);
  };

  if (!user) return null;
  const fullname = `${user.full_name}`;

  return (
    <>
      <Menu {...props}>
        <Menu.Target>{children}</Menu.Target>
        <Menu.Dropdown maw={290}>
          <Box px="xs" pb="sm">
            <Stack gap={4} mb="xs" pt="xs">
              <Group align="center" gap="xs">
                <Text fw={600} size="14px">
                  {fullname}
                </Text>
                <Box
                  h={25}
                  w="fit-content"
                  bg="#D1FADF"
                  c="green"
                  px={8}
                  style={{
                    display: "inline-flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: "4px",
                    fontSize: "12px",
                  }}
                >
                  {user.role}
                </Box>
              </Group>

              {/* Email on its own line */}
              <Text size="sm" c="#475367" truncate>
                {user.email}
              </Text>
            </Stack>
          </Box>

          <Menu.Divider />

          {/* Actions */}
          <Menu.Item
            leftSection={<FiSettings size={16} />}
            onClick={() => router.push("/dashboard/settings")}
          >
            Settings
          </Menu.Item>
          <Menu.Item
            leftSection={<IconLogout fontSize={18} />}
            color="red"
            onClick={open}
          >
            Logout
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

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

export default MenuPopover;
