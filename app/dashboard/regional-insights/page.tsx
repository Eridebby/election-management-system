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
import PollingStatCard from "../_components/PollingStatCard";
import RegionalInsight from "../_components/RegionalInsight";
import RegionalStatCard from "../_components/RegionalStatCard";
// import FieldAgent from "../_components/FieldAgent";

// PollingPage✅ Predefined date ranges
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

const Discounts = () => {
  // 👇 Store a separate period for each card by index
  const [periodsByCard, setPeriodsByCard] = useState<
    Record<number, (typeof baseDateRanges)[number]>
  >({
    0: baseDateRanges[0],
    1: baseDateRanges[0],
    2: baseDateRanges[0],
  });
  const [range, setRange] = useState<DatesRangeValue>([null, null]);

  // 👇 One query per card using its own period
  const statData = [0, 1, 2].map((index) => {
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
        <Flex
          justify="space-between"
          align="center"
          className="w-full gap-4 flex-wrap"
        >
          {/* LEFT SIDE */}
          <Group wrap="wrap" align="flex-start">
            <Box style={{ flex: 1, minWidth: 200 }}>
              <Text fw={600} fz={16}>
                Region Focus
              </Text>

              <Text fz={12} c="gray.6">
                Analyze voter behavior, turnout, and sentiment across different
                geopolitical zones and LGAs.
              </Text>
            </Box>
          </Group>
          {/* RIGHT SIDE */}
          <Group gap="md" wrap="wrap">
            <DatePickerInput
              type="range"
              value={range}
              onChange={setRange}
              valueFormat="MMM YYYY"
              placeholder="Select State"
              className="flex-1 min-w-[120px] max-w-[200px]"
            />

            <Select
              size="xs"
              data={[
                "Public Sentiment on fuel subsidy",
                "Government Approval Rating",
                "Economic Outlook Perception",
              ]}
              defaultValue="Public Sentiment on fuel subsidy"
              className="flex-1 min-w-[150px] max-w-[250px]"
            />
          </Group>
        </Flex>

        <Stack gap={20}>
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
            {/* <SimpleGrid cols={3} spacing="lg"> */}
            {statData.map((stat, index) => (
              <RegionalStatCard
                key={index}
                title={stat.title}
                value={stat.value}
                progress={stat.progress}
                // duration_days={stat.duration_days}
                // periods={baseDateRanges}
                // currentPeriod={stat.currentPeriod}
                // onPeriodChange={stat.onPeriodChange}
                icon={stat.icon}
                // secondIcon={stat.secondIcon}
              />
            ))}
          </SimpleGrid>

          <RegionalInsight />
        </Stack>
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
      title: "Total Stores",
      value: total_stores,
      progress: total_growth,
      icon: <IconTicket fontSize={20} color="#308D30" />,
    },
    {
      title: "Approved Stores",
      value: approved_stores,
      progress: approved_growth,
      icon: <IconTicket fontSize={20} color="#308D30" />,
    },
    {
      title: "Pending Approvals",
      value: pending_stores,
      progress: pending_growth,
      icon: <IconTicket fontSize={20} color="#308D30" />,
    },
  ];

  return statConfigs[index] || {};
};
