"use client";
import { useAppContext } from "@/contexts/AppProvider";
import {
  Avatar,
  Box,
  Group,
  Indicator,
  Text,
  Popover,
  Button,
  ActionIcon,
  Stack,
  Divider,
  AppShell,
} from "@mantine/core";
import { useState } from "react";
import { FiSettings, FiLogOut } from "react-icons/fi";
import { useRouter } from "next/navigation";
import IconChevronDown from "@/components/icons/IconChevronDown";
import MenuPopover from "@/app/dashboard/_components/MenuPopOver";

const ProfileInfo = () => {
  const router = useRouter();
  const { user, setUser } = useAppContext();

  if (!user) return null;

  const fullname = user.full_name;

  return (
    <Group gap={12} wrap="nowrap">
      <Group gap={12} wrap="nowrap" style={{ cursor: "pointer" }}>
        <Indicator position="bottom-end" size={12} offset={5} withBorder>
          <Avatar
            name={fullname}
            color="initials"
            bg="#FFECE5"
            size={40}
            styles={{
              placeholder: { color: "#101928" },
            }}
          />
        </Indicator>

        <Box maw={135}>
          <Text fw={600} size="14px">
            {fullname}
            Ogunmola Deborah E.
          </Text>
          <Text size="14px" c="#475367" mt={5} truncate>
            {user.role}
          </Text>
        </Box>
        <MenuPopover position="bottom-end" withArrow>
          <AppShell.Section px={24} py={12}>
            <Group justify="space-between" wrap="nowrap">
              <ActionIcon variant="subtle" color="#475367">
                <IconChevronDown size={20} />
              </ActionIcon>
            </Group>
          </AppShell.Section>
        </MenuPopover>
      </Group>
    </Group>
  );
};

export default ProfileInfo;
