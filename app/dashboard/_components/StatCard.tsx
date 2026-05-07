"use client";
import { Badge, Card, Group, Select, Text } from "@mantine/core";
import { RFC } from "../../../types";
import { HiOutlineArrowNarrowUp } from "react-icons/hi";

export interface Growth {
  value: string;
  polarity: number;
}

const StatCard: RFC<Props> = ({
  title,
  value,
  progress,
  duration_days,
  periods,
  currentPeriod,
  onPeriodChange,
  icon,
}) => {
  return (
    <Card
      withBorder
      flex={1}
      radius={10}
      p={12}
      style={{ border: "1px solid #E4E7EC" }}
    >
      <Group justify="space-between" mb={10}>
        <Card radius={6} p={4} style={{ border: "1px solid #F0F2F5" }}>
          {icon}
        </Card>

        <Select
          value={currentPeriod?.label ?? ""}
          data={(periods ?? []).map((p) => ({
            value: p.label,
            // label: `${p.label} (${p.duration_days} Days)`,
            label: `${p.label}`,
          }))}
          onChange={(val) => {
            const selected = periods.find((p) => p.label === val);
            if (selected) onPeriodChange(selected);
          }}
          maw={140}
          comboboxProps={{ width: 160, position: "bottom-end" }}
          styles={{ input: { border: "none", fontSize: 12, color: "#98A2B3" } }}
        />
      </Group>

      <Text size="14px" c={"#667185"} mb={12}>
        {title}
      </Text>
      <Group gap={10} justify="space-between" w="100%">
        <Text fw={600} size="18px">
          {value}
        </Text>
        <Badge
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
          {typeof progress === "object" ? `${progress.value}` : `${progress}`}
        </Badge>
      </Group>
    </Card>
  );
};

export default StatCard;

interface Props {
  title: string;
  value: number;
  progress: Growth | string | number;
  duration_days: number;
  periods: {
    label: string;
    startDate: string;
    endDate: string;
    duration_days: number;
  }[];
  currentPeriod: {
    label: string;
    startDate: string;
    endDate: string;
    duration_days: number;
  };
  onPeriodChange: (period: {
    label: string;
    startDate: string;
    endDate: string;
    duration_days: number;
  }) => void;
  icon: React.ReactNode;
}
