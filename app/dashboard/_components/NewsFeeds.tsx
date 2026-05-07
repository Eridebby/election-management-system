"use client";

import {
  Card,
  Text,
  Group,
  Flex,
  ActionIcon,
  Popover,
  Skeleton,
  Center,
  Button,
  Box,
  Modal,
  Image,
  Stack,
  Badge,
  Select,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { IconPlus } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { CompositeChart } from "@mantine/charts";
import queryKeys from "@/utils/queryKeys";
import _home from "@/api/_home";
import IconX from "@/components/icons/IconX";
import IconLinkedin from "@/components/icons/IconLinkedin";
import IconFacebook from "@/components/icons/IconFacebook";
import IconWhatsapp from "@/components/icons/IconWhatsapp";
import IconTelegram from "@/components/icons/IconTelegram";
import IconCopy from "@/components/icons/IconCopy";
import IconChevronDown from "@/components/icons/IconChevronDown";

const Demo = () => {
  const [opened, setOpened] = useState(false);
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
  const isLoading = usersGrowthQuery.isLoading;

  const questions =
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
        <Flex
          justify="space-between"
          align="center"
          className="w-full gap-4 flex-wrap"
          mb={20}
        >
          {/* LEFT SIDE */}
          <Box className="flex-shrink-0">
            <Text fw={600} fz={14}>
              Latest Updates & Political Highlights
            </Text>

            <Text fz={12} c="gray.6">
              Stay informed with real-time political news, campaign updates, and
              key events from across Nigeria.
            </Text>
          </Box>

          {/* RIGHT SIDE */}
          <Group gap="md" wrap="wrap">
            <Select
              size="xs"
              placeholder="Select Sentiment type"
              data={["All", "Positive only", "Negative only", "Neutral only"]}
              className="flex-1 min-w-[150px] max-w-[250px]"
            />
          </Group>
        </Flex>
        <Card withBorder radius="md" p="md">
          {isLoading ? (
            <Skeleton height={350} mt={30} radius="md" />
          ) : questions.length > 0 ? (
            <CompositeChart
              h={350}
              mt={10}
              data={questions}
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
                No Poll Responses Yet.
              </Text>
              <Center>
                <Text size="sm" c="dimmed" ta="center">
                  Polls help us stay ahead of public opinion. <br />
                  Create your first one or adjust filters
                </Text>
              </Center>
            </Flex>
          )}
        </Card>
      </Card>
    </>
  );
};

export default Demo;
