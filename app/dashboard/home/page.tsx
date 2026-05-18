"use client";

import {
  SimpleGrid,
  Stack,
  Text,
  Flex,
  Box,
  Group,
  Select,
  Button,
} from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import { subDays, subMonths, format } from "date-fns";
import { DatePickerInput, DatesRangeValue } from "@mantine/dates";

// import { IGetTotalStoresResponse } from "@/api/_partnerstore/models/GetTotalStores";
// import _approval from "@/api/_partnerstore";
import queryKeys from "@/utils/queryKeys";
import IconTicket from "@/components/icons/IconTicket";
import IconInfoCircle from "@/components/icons/IconInfoCircle";
import StatCard from "../_components/StatCard";
import DashboardStatCard from "../_components/DashboardStatCard";
import DashboardChart from "../../dashboard/_components/DashboardChart";
import DashboardMap from "../../dashboard/_components/DashboardMap";
// import FieldAgent from "../_components/FieldAgent";

// ✅ Predefined date ranges
const today = new Date();
const baseDateRanges = [
  {
    startDate: format(subDays(today, 6), "yyyy-MM-dd"),
    endDate: format(today, "yyyy-MM-dd"),
    label: "Last 7 Days",
    duration_days: 7,
  },
  {
    startDate: format(subMonths(today, 1), "yyyy-MM-dd"),
    endDate: format(today, "yyyy-MM-dd"),
    label: "Last Month",
    duration_days: 30,
  },
  {
    startDate: format(subMonths(today, 3), "yyyy-MM-dd"),
    endDate: format(today, "yyyy-MM-dd"),
    label: "Last 3 Months",
    duration_days: 90,
  },
  {
    startDate: format(subMonths(today, 6), "yyyy-MM-dd"),
    endDate: format(today, "yyyy-MM-dd"),
    label: "Last 6 Months",
    duration_days: 182,
  },
];

const chartData = {
  January: [
    { date: "2025-01-01", Users: 10 },
    { date: "2025-01-02", Users: 12 },
  ],
  February: [
    { date: "2025-02-01", Users: 15 },
    { date: "2025-02-02", Users: 8 },
  ],
};

const Discounts = () => {
  // 👇 Store a separate period for each card by index
  const [periodsByCard, setPeriodsByCard] = useState<
    Record<number, (typeof baseDateRanges)[number]>
  >({
    0: baseDateRanges[0],
    1: baseDateRanges[0],
    2: baseDateRanges[0],
    3: baseDateRanges[0],
  });
  const [range, setRange] = useState<DatesRangeValue>([null, null]);

  // 👇 One query per card using its own period
  const statData = [0, 1, 2, 3].map((index) => {
    const period = periodsByCard[index];

    // const query = useQuery({
    //   queryKey: [queryKeys.GET_TOTAL_STORES, index, period.startDate, period.endDate],
    //   queryFn: () =>
    //     // _approval.getTotalStores({
    //     //   start_date: period.startDate,
    //     //   end_date: period.endDate,
    //     // }),
    //   refetchOnWindowFocus: false,
    // });

    return {
      // ...mapStatToView(query.data, index),
      ...mapStatToView(undefined, index),
      duration_days: period.duration_days,
      currentPeriod: period,
      onPeriodChange: (p: (typeof baseDateRanges)[number]) =>
        setPeriodsByCard((prev) => ({
          ...prev,
          [index]: p,
        })),
    };
  });

  return (
    <>
      <Stack gap={20}>
        <Group justify="space-between">
          <Stack gap={0}>
            <Text fw={600} fz={18}>
              Welcome back, Anita 👋
            </Text>
            <Text fz={12} c={"#667185"} mt={5}>
              Here’s what’s happening in your region today.
            </Text>
          </Stack>
        </Group>

        <Stack gap={20}>
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
            {statData.map((stat, index) => (
              <DashboardStatCard
                key={index}
                title={stat.title}
                value={stat.value}
                progress={stat.progress}
                visualization={stat.visualization}
                // duration_days={stat.duration_days}
                // periods={baseDateRanges}
                // currentPeriod={stat.currentPeriod}
                // onPeriodChange={stat.onPeriodChange}
                icon={stat.icon}
              />
            ))}
          </SimpleGrid>
        </Stack>

        <DashboardChart />
        <DashboardMap />
      </Stack>
    </>
  );
};

export default Discounts;

// ✅ Extract one stat per card based on index
const mapStatToView = (result: any | undefined, index: number) => {
  const {
    total_stores,
    total_growth,
    approved_stores,
    approved_growth,
    pending_stores,
    pending_growth,
  } = result ?? {};

  const statConfigs = [
    {
      title: "Voter Participation",
      value: total_stores,
      progress: total_growth,
      icon: <IconInfoCircle fontSize={20} />,
      visualization: {
        type: "ring" as const,
        data: { percentage: 70, color: "#2f7c5f" },
      },
    },
    {
      title: "Sentiment Score",
      value: approved_stores,
      progress: approved_growth,
      icon: <IconInfoCircle fontSize={20} />,
      visualization: {
        type: "ring" as const,
        data: { percentage: 62, color: "#2f7c5f" },
      },
    },
    {
      title: "Active LGAs",
      value: pending_stores,
      progress: pending_growth,
      icon: <IconInfoCircle fontSize={20} />,
      visualization: {
        type: "bar" as const,
        data: [
          { year: "Jan", value: 30, color: "#d5d5d5" },
          { year: "Feb", value: 50, color: "#d5d5d5" },
          { year: "Mar", value: 40, color: "#d5d5d5" },
          { year: "Apr", value: 100, color: "#2f7c5f" },
        ],
      },
    },
    {
      title: "Last Election Turnout ",
      value: pending_stores,
      progress: pending_growth,
      icon: <IconInfoCircle fontSize={20} />,
      visualization: {
        type: "bar" as const,
        data: [
          { year: "2011", value: 45, color: "#d5d5d5" },
          { year: "2015", value: 60, color: "#d5d5d5" },
          { year: "2019", value: 55, color: "#d5d5d5" },
          { year: "2023", value: 82, color: "#2f7c5f" },
        ],
      },
    },
  ];

  return statConfigs[index] || {};
};
