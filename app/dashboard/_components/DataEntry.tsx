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
  Table,
  TextInput,
  Paper,
  Divider,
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
import IconTrash from "@/components/icons/IconTrash";
import IconChevronDown from "@/components/icons/IconChevronDown";

const initialData = [
  { party: "APC", votes: "0" },
  { party: "PDP", votes: "0" },
  { party: "ADC", votes: "0" },
  { party: "LP", votes: "0" },
  { party: "NNPP", votes: "0" },
];

const Demo = () => {
  const [opened, setOpened] = useState(false);
  const [calendarOpened, setCalendarOpened] = useState(false);
  const [selectedMonthDate, setSelectedMonthDate] = useState<Date>(new Date());
  const [rows, setRows] = useState(initialData);

  const removeRow = (index: number) => {
    setRows((prev) => prev.filter((_, i) => i !== index));
  };

  const clearFields = () => {
    setRows((prev) =>
      prev.map((item) => ({
        ...item,
        votes: "",
      })),
    );
  };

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
              Voting Information
            </Text>
          </Box>

          {/* RIGHT SIDE */}
        </Flex>

        <Flex
          justify="space-between"
          align="center"
          className="w-full gap-4 flex-wrap"
          mb={20}
        >
          {/* LEFT SIDE */}
          {/* <Box className="flex-shrink-0">
            <Text fw={600} fz={16}>
              Poll Questions & Responses
            </Text>
          </Box> */}
          <TextInput
            label="Votes Received"
            placeholder="e.g 123"
            mb="md"
            radius="sm"
            w={300}
          />

          {/* RIGHT SIDE */}
          <Group gap="md" wrap="wrap">
            <Button
              rightSection={<IconPlus size={16} />}
              style={{ backgroundColor: "#E7FAFE", color: "#0A98B4" }}
              className="hover:bg-[#1f5d35] text-white rounded-md flex-shrink-0"
            >
              Add Party
            </Button>
          </Group>
        </Flex>
        {/* <Card withBorder radius="md" p="md"> */}
        {/* {isLoading ? (
            <Skeleton height={350} mt={30} radius="md" />
          ) : questions.length > 0 ? ( */}
        <Paper
          withBorder
          radius="lg"
          p="md"
          bg="#fff"
          style={{
            overflowX: "auto",
          }}
        >
          <Table
            verticalSpacing="md"
            horizontalSpacing="md"
            styles={{
              th: {
                background: "#F4F6F8",
                color: "#344054",
                fontSize: 13,
                fontWeight: 600,
                borderBottom: "1px solid #e9ecef",
                padding: "14px 16px",
              },

              td: {
                borderBottom: "none",
                padding: "8px 16px",
              },

              table: {
                minWidth: 700,
              },
            }}
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Party Name</Table.Th>
                <Table.Th>Votes Received</Table.Th>
                <Table.Th ta="center">Action</Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {rows.map((row, index) => (
                <Table.Tr key={index}>
                  <Table.Td w="45%">
                    <TextInput
                      value={row.party}
                      radius="md"
                      styles={{
                        input: {
                          height: 40,
                          borderColor: "#d0d5dd",
                        },
                      }}
                    />
                  </Table.Td>

                  <Table.Td w="45%">
                    <TextInput
                      value={row.votes}
                      radius="md"
                      styles={{
                        input: {
                          height: 40,
                          borderColor: "#d0d5dd",
                        },
                      }}
                    />
                  </Table.Td>

                  <Table.Td ta="center">
                    <ActionIcon
                      size={32}
                      radius="md"
                      variant="light"
                      color="red"
                      bg="#FEF3F2"
                      onClick={() => removeRow(index)}
                    >
                      <IconTrash />
                    </ActionIcon>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>

          <Divider my="md" />

          <Group justify="flex-end">
            <Button
              variant="outline"
              color="gray"
              radius="md"
              onClick={clearFields}
            >
              Clear All Fields
            </Button>

            <Button radius="md" bg="#246F3F">
              Submit Result
            </Button>
          </Group>
        </Paper>
        {/* ) : (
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
            </Flex> */}
        {/* )} */}
        {/* </Card> */}
      </Card>
    </>
  );
};

export default Demo;
