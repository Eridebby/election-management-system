"use client";

import {
  Card,
  Text,
  Group,
  Flex,
  ActionIcon,
  Popover,
  Skeleton,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { LuCalendar } from "react-icons/lu";
import { CompositeChart } from "@mantine/charts";
import queryKeys from "@/utils/queryKeys";
import _home from "@/api/_home";

const Demo = () => {
  const [calendarOpened, setCalendarOpened] = useState(false);
  const [selectedMonthDate, setSelectedMonthDate] = useState<Date>(new Date());

  const startDate = new Date(
    selectedMonthDate.getFullYear(),
    selectedMonthDate.getMonth(),
    1,
  );

  const endDate = new Date(
    selectedMonthDate.getFullYear(),
    selectedMonthDate.getMonth() + 1,
    0,
  );

  const usersGrowthQuery = useQuery({
    queryKey: [
      queryKeys.GET_USER_GROWTH_DASHBOARD,
      startDate.toISOString(),
      endDate.toISOString(),
    ],
    queryFn: () =>
      _home.getUsersGrowth({
        start_date: startDate.toLocaleDateString("en-CA"),
        end_date: endDate.toLocaleDateString("en-CA"),
      }),
    refetchOnWindowFocus: false,
  });

  const usersData = usersGrowthQuery.data;

  const chartData =
    usersData?.daily_growth.map((entry) => ({
      date: new Date(entry.date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      }),
      Users: entry.count,
    })) ?? [];

  const displayLabel = `${startDate.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  })}`;

  return (
    <>
      <Card withBorder radius="md" p="md">
        <Group justify="space-between" mb="md">
          <Text size="14px">Engagement Trend</Text>
          <Flex align="center" gap={8}>
            <Text size="sm" c="dimmed">
              {displayLabel}
            </Text>
            <Popover
              opened={calendarOpened}
              onChange={setCalendarOpened}
              width="auto"
              position="bottom-end"
              withArrow
            >
              <Popover.Target>
                <ActionIcon
                  onClick={() => setCalendarOpened((o) => !o)}
                  variant="subtle"
                >
                  <LuCalendar size={18} />
                </ActionIcon>
              </Popover.Target>
              <Popover.Dropdown>
                {/* <DatePicker
                value={selectedMonthDate}
                onChange={(date) => {
                  if (date) {
                    setSelectedMonthDate(date);
                    setCalendarOpened(false);
                  }
                }}
              /> */}
              </Popover.Dropdown>
            </Popover>
          </Flex>
        </Group>

        {/* {chartData.length > 0 ? (
          <CompositeChart
            h={350}
            mt={10}
            data={chartData}
            dataKey="date"
            withLegend
            maxBarWidth={30}
            series={[
              { name: "Users", color: "url(#green-gradient)", type: "area" },
            ]}
          >
            <defs>
              <linearGradient id="green-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="60%" stopColor="green" stopOpacity={0.6} />
                <stop offset="100%" stopColor="green" stopOpacity={0} />
              </linearGradient>
            </defs>
          </CompositeChart>
        ) : (
          <Skeleton height={350} mt={30} radius="md" />
        )} */}

        {chartData.length > 0 ? (
          <CompositeChart
            h={350}
            mt={10}
            data={chartData}
            dataKey="date"
            withLegend
            maxBarWidth={30}
            series={[
              { name: "Users", color: "url(#green-gradient)", type: "area" },
            ]}
          >
            <defs>
              <linearGradient id="green-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="60%" stopColor="green" stopOpacity={0.6} />
                <stop offset="100%" stopColor="green" stopOpacity={0} />
              </linearGradient>
            </defs>
          </CompositeChart>
        ) : (
          <Flex
            h={350}
            mt={10}
            align="center"
            justify="center"
            direction="column"
            gap="md"
          >
            <img
              src="/images/empty-box.png"
              alt="No data"
              style={{ width: 120, height: 120, objectFit: "contain" }}
            />
            <Text size="lg" fw={600}>
              No Data Yet.
            </Text>
            <Text size="sm" color="dimmed">
              Check back after polls begin.
            </Text>
          </Flex>
        )}
      </Card>
    </>
  );
};

export default Demo;
