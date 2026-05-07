"use client";
import { useState } from "react";
import {
  Button,
  Group,
  Stack,
  Text,
  Divider,
  Checkbox,
} from "@mantine/core";
import Image from "next/image";
import toast from "react-hot-toast";

const TwoFactorAuth = () => {
  // Separate state for each switch
  const [switchStates, setSwitchStates] = useState([false, false]);

  const toggleSwitch = (index: number) => {
    setSwitchStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  const sections = [
    {
      label: "Email Notifications",
      description: "Receive notifications via email",
    },
    {
      label: "Push Notifications",
      description:
        "Get real-time updates and alerts directly on your device",
    },
    {
      label: "SMS Notifications",
      description:
        "Receive notifications via SMS",
    },
  ];

  return (
    <Stack gap={24} style={{ width: "100%", maxWidth: "450px" }}>
      <Stack gap={0}>
        <Text size="lg" fw={500}>
          Notification Preferences
        </Text>
        <Text c={"#717784"} size="sm">
          Choose what notifications you want to receive.
        </Text>
      </Stack>
      <Divider />

      {/* Notification Toggles */}
      {[
        {
          label: "News and updates",
          description:
            "Stay informed about the latest changes in the system and announcements.",
        },
        {
          label: "Approval and Settlements",
          description:
            "Stay informed about the approvals of vendors and settlements.",
        },
      ].map((item, index) => (
        <Group key={index} align="center" gap={8} wrap="wrap">
          {/* Image (Toggle Switch) */}
          <Image
            src={
              switchStates[index]
                ? "/images/homepage/icon-controlgreen.svg"
                : "/images/homepage/icon-control.svg"
            }
            width={30}
            height={25}
            alt="Switch"
            style={{ cursor: "pointer", marginBottom: "37px" }}
            onClick={() => toggleSwitch(index)} // Independent toggle
          />

          {/* Text */}
          <Stack gap={0} style={{ flex: 1, minWidth: "200px" }}>
            <Text size="md" fw={500}>
              {item.label}
            </Text>
            <Text c={"#717784"} size="sm">
              {item.description}
            </Text>
          </Stack>
        </Group>
      ))}

      <Stack gap={0} mt={50}>
        <Text size="lg" fw={500}>
          Notification Preferences
        </Text>
        <Text c={"#717784"} size="sm">
          Choose what notifications you want to receive.
        </Text>
      </Stack>
      <Divider />

      {/* Authentication Sections */}
      <Stack gap={42}>
        {sections.map((section, index) => (
          <Stack key={index} gap={16}>
            <Checkbox
              label={section.label}
              description={section.description}
              styles={{
                label: { fontSize: 16, fontWeight: "500" },
                description: {
                  color: "#717784",
                  fontSize: 14,
                },
              }}
            />
          </Stack>
        ))}
      </Stack>

      {/* Buttons */}
      <Group w="100%" gap={20} mt={30}>
        <Button variant="default" flex={1} h={45}>
          Discard
        </Button>
        <Button
          type="submit"
          flex={1}
          h={44}
          styles={{
            loader: {
              scale: 2,
            },
          }}
        >
          Apply Changes
        </Button>
      </Group>
    </Stack>
  );
};

export default TwoFactorAuth;
