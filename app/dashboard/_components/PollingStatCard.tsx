"use client";
import { Badge, Card, Group, Text, Box, Stack } from "@mantine/core";
import { RFC } from "@/types";
import { HiOutlineArrowNarrowUp } from "react-icons/hi";

export interface Growth {
  value: string;
  polarity: number;
}

interface Props {
  title: string;
  value: number;
  progress: Growth | string | number;
  icon: React.ReactNode;
  secondIcon: React.ReactNode;
}

const PollingStatCard: RFC<Props> = ({
  title,
  value,
  progress,
  icon,
  secondIcon,
}) => {
  return (
    <Card
      withBorder
      flex={1}
      radius={10}
      p={12}
      style={{ border: "1px solid #E4E7EC" }}
    >
      <Group align="center" gap={4} mb={12}>
        <Text size="10px" c="#667185">
          {title}
        </Text>

        <Card radius={6} p={4} style={{ border: "1px solid #F0F2F5" }}>
          {icon}
        </Card>
      </Group>

      <Group justify="space-between" align="center" style={{ width: "100%" }}>
        <Stack gap={4}>
          <Text fw={600} size="14px">
            {value ?? "----"}
          </Text>
        </Stack>

        <Group justify="space-between" mb={10}>
          <Card
            radius={6}
            p={4}
            style={{
              border: "1px solid #F0F2F5",
              backgroundColor: "#e9f1ec",
            }}
          >
            {secondIcon}
          </Card>
        </Group>
      </Group>

      {/* <Badge
          variant="light"
          bg={
            typeof progress === "object"
              ? progress.polarity === 1
                ? "#D1FADF"
                : "#FEE4E2"
              : "#E0E0E0"
          }
          color={
            typeof progress === "object"
              ? progress.polarity === 1
                ? "#05603A"
                : "#B42318"
              : "#666"
          }
          leftSection={<HiOutlineArrowNarrowUp size={12} />}
          px={4}
          styles={{ label: { fontSize: 12, fontWeight: 500 } }}
        >
          {typeof progress === "object" ? progress.value : progress}
        </Badge> */}
      {/* </Group> */}
    </Card>
  );
};

export default PollingStatCard;
