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

type DemoProps = {
  question: string;
  votes?: number;
};

// const Demo = ({ question, votes = 0 }: DemoProps) => {

const Demo = () => {
  const [opened, setOpened] = useState(false);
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
              State & Election-Year Data Table
            </Text>
          </Box>

          {/* RIGHT SIDE */}
        </Flex>
        <Card withBorder radius="md" p="md">
          {/* {questions.length > 0 ? (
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
                <Text size="sm" color="dimmed" style={{ textAlign: "center" }}>
                  Polls help us stay ahead of public opinion. <br /> Create your
                  first one or adjust filters
                </Text>
              </Center>
            </Flex>
          )} */}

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
            // <Card
            //   withBorder
            //   radius="md"
            //   p="md"
            //   style={{
            //     borderColor: "#E9ECEF",
            //   }}
            // >
            //   <Flex justify="space-between" align="flex-start">
            //     {/* LEFT */}
            //     <Flex direction="column" gap={6}>
            //       <Badge
            //         variant="light"
            //         color="green"
            //         radius="xl"
            //         size="sm"
            //         styles={{
            //           root: {
            //             width: "fit-content",
            //             backgroundColor: "#E9F7EF",
            //             color: "#1F7A4C",
            //           },
            //         }}
            //       >
            //         Online Survey
            //       </Badge>

            //       <Text fw={600} fz={15}>
            //         {question}
            //       </Text>

            //       <Group gap={8}>
            //         <Text fz={12} c="dimmed">
            //           Multiple Choice
            //         </Text>
            //         <Text fz={12} c="dimmed">
            //           • {votes} Votes
            //         </Text>
            //       </Group>
            //     </Flex>

            //     {/* RIGHT ICON */}
            //     <ActionIcon variant="subtle" radius="md">
            //       <IconChevronDown size={16} />
            //     </ActionIcon>
            //   </Flex>
            // </Card>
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
                No Comparison Data Available Yet.
              </Text>
              <Center>
                <Text size="sm" c="dimmed" ta="center">
                  Try adjusting the election years, states, or demographic focus
                  to
                  <br /> see relevant data.
                </Text>
              </Center>

              <Button variant="outline" bg="#246F3F" c="#ffffff" fz={13}>
                Start Comparing Data
              </Button>
            </Flex>
          )}
        </Card>

        <Card withBorder radius="md" p="md" mt={30}>
          <Flex
            justify="space-between"
            align="center"
            className="w-full gap-4 flex-wrap"
            mb={20}
          >
            {/* LEFT SIDE */}
            <Box className="flex-shrink-0">
              <Text fw={600} fz={14}>
                Detailed Comparison Table by State & Year
              </Text>
            </Box>

            {/* RIGHT SIDE */}
          </Flex>
          <Card withBorder radius="md" p="md">
            {/* {questions.length > 0 ? (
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
                <Text size="sm" color="dimmed" style={{ textAlign: "center" }}>
                  Polls help us stay ahead of public opinion. <br /> Create your
                  first one or adjust filters
                </Text>
              </Center>
            </Flex>
          )} */}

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
                  {
                    name: "Users",
                    color: "url(#green-gradient)",
                    type: "area",
                  },
                ]}
              >
                <defs>
                  <linearGradient
                    id="green-gradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="60%" stopColor="green" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="green" stopOpacity={0} />
                  </linearGradient>
                </defs>
              </CompositeChart>
            ) : (
              // <Card
              //   withBorder
              //   radius="md"
              //   p="md"
              //   style={{
              //     borderColor: "#E9ECEF",
              //   }}
              // >
              //   <Flex justify="space-between" align="flex-start">
              //     {/* LEFT */}
              //     <Flex direction="column" gap={6}>
              //       <Badge
              //         variant="light"
              //         color="green"
              //         radius="xl"
              //         size="sm"
              //         styles={{
              //           root: {
              //             width: "fit-content",
              //             backgroundColor: "#E9F7EF",
              //             color: "#1F7A4C",
              //           },
              //         }}
              //       >
              //         Online Survey
              //       </Badge>

              //       <Text fw={600} fz={15}>
              //         {question}
              //       </Text>

              //       <Group gap={8}>
              //         <Text fz={12} c="dimmed">
              //           Multiple Choice
              //         </Text>
              //         <Text fz={12} c="dimmed">
              //           • {votes} Votes
              //         </Text>
              //       </Group>
              //     </Flex>

              //     {/* RIGHT ICON */}
              //     <ActionIcon variant="subtle" radius="md">
              //       <IconChevronDown size={16} />
              //     </ActionIcon>
              //   </Flex>
              // </Card>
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
                  No  Election Data Yet.
                </Text>
                <Center>
                  <Text size="sm" c="dimmed" ta="center">
                    Use the filters above to select variables and start
                    comparing election <br />
                    performance indicators across different years, regions,{" "}
                    <br /> parties, or demographics.
                  </Text>
                </Center>
                <Button variant="outline" bg="#246F3F" c="#ffffff" fz={13}>
                  Start Comparing Data
                </Button>
              </Flex>
            )}
          </Card>
        </Card>
      </Card>

      <Modal
        opened={opened}
        // onClose={onClose}
        onClose={() => setOpened(false)}
        overlayProps={{
          backgroundOpacity: 0.75,
          blur: 6,
        }}
        title={<Text fw={600}>Share Poll</Text>}
        size="sm"
        centered
        withCloseButton
      >
        <Stack align="center" gap="md" mt="sm">
          {/* Social Icons */}
          <Flex gap="lg" justify="center">
            {/* Whatsapp */}
            <Stack align="center" gap={4}>
              <ActionIcon size="lg" radius="xl" variant="light" color="green">
                <IconWhatsapp />
              </ActionIcon>
              <Text fz={12} c="#343940">
                Whatsapp
              </Text>
            </Stack>

            {/* Facebook */}
            <Stack align="center" gap={4}>
              <ActionIcon size="lg" radius="xl" variant="light" color="blue">
                <IconFacebook />
              </ActionIcon>
              <Text fz={12} c="#343940">
                Facebook
              </Text>
            </Stack>

            {/* X */}
            <Stack align="center" gap={4}>
              <ActionIcon size="lg" radius="xl" variant="light" color="dark">
                <IconX />
              </ActionIcon>
              <Text fz={12} c="#343940">
                X
              </Text>
            </Stack>

            {/* Telegram */}
            <Stack align="center" gap={4}>
              <ActionIcon size="lg" radius="xl" variant="light" color="blue">
                <IconTelegram />
              </ActionIcon>
              <Text fz={12} c="#343940">
                Telegram
              </Text>
            </Stack>

            {/* LinkedIn */}
            <Stack align="center" gap={4}>
              <ActionIcon size="lg" radius="xl" variant="light" color="blue">
                <IconLinkedin />
              </ActionIcon>
              <Text fz={12} c="#343940">
                LinkedIn
              </Text>
            </Stack>
          </Flex>

          {/* Copy Link Button */}
          <Button
            fullWidth
            variant="light"
            color="red"
            leftSection={<IconCopy fontSize={12} />}
            radius="md"
            mt="sm"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
            }}
          >
            Copy Link
          </Button>
        </Stack>
      </Modal>
    </>
  );
};

export default Demo;
