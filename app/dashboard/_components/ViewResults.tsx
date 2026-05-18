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
  Paper,
  Table,
  TextInput,
  Menu,
  Tooltip,
  ScrollArea,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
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
import IconTrash from "@/components/icons/IconTrash";
import Dot from "@/components/shared/Dot";
import IconExport from "@/components/icons/IconExport";

type DemoProps = {
  question: string;
  votes?: number;
};

// const Demo = ({ question, votes = 0 }: DemoProps) => {

const Demo = () => {
  const [opened, setOpened] = useState(false);
  const [calendarOpened, setCalendarOpened] = useState(false);
  const [selectedMonthDate, setSelectedMonthDate] = useState<Date>(new Date());
  const isMobile = useMediaQuery("(max-width: 768px)");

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

  // const rows = discounts.map((discount, index) => (
  //   <Table.Tr key={discount.id}>
  //     <Table.Td>{discount.code}</Table.Td>
  //     <Table.Td
  //       style={{
  //         maxWidth: 150,
  //         overflow: "hidden",
  //         textOverflow: "ellipsis",
  //         whiteSpace: "nowrap",
  //       }}
  //     >
  //       <Tooltip
  //         label={discount.title}
  //         withArrow
  //         multiline
  //         w={200}
  //         position="top"
  //         offset={6}
  //         color="dark"
  //         styles={{
  //           tooltip: {
  //             backgroundColor: "#111827",
  //             color: "#fff",
  //             textAlign: "center",
  //             whiteSpace: "normal",
  //             padding: "8px 12px",
  //             fontSize: 14,
  //             lineHeight: 1.4,
  //             borderRadius: 6,
  //             fontWeight: 500,
  //           },
  //           arrow: {
  //             backgroundColor: "#111827",
  //           },
  //         }}
  //       >
  //         <span>{discount.title}</span>
  //       </Tooltip>
  //     </Table.Td>

  //     <Table.Td>
  //       {/* {
  //         discountTypes.find((item) => item.value === discount.discount_type)
  //           ?.label
  //       } */}
  //     </Table.Td>
  //     <Table.Td>{discount.amount}</Table.Td>
  //     <Table.Td>{discount.total_usage_limit}</Table.Td>
  //     <Table.Td>
  //       <Badge
  //         bg={discount.is_active ? "#E0FAEC" : "#FFF1EB"}
  //         c={discount.is_active ? "#139D13" : "#D19D13"}
  //         variant="filled"
  //         h={30}
  //         tt="none"
  //         fw={500}
  //         fz={14}
  //         radius="sm"
  //         px={10}
  //         style={{
  //           whiteSpace: "normal",
  //           textAlign: "center",
  //           display: "inline-flex",
  //           alignItems: "center",
  //           gap: 6,
  //         }}
  //         leftSection={
  //           <Dot color={discount.is_active ? "#139D13" : "#D19D13"} />
  //         }
  //       >
  //         {discount.is_active ? "Active" : "Inactive"}
  //       </Badge>
  //     </Table.Td>
  //     <Table.Td>{new Date(discount.end_date).toLocaleDateString()}</Table.Td>
  //     <Table.Td
  //       style={{
  //         position: "sticky",
  //         right: 0,
  //         backgroundColor: "white",
  //         zIndex: 10,
  //         minWidth: 60,
  //       }}
  //     >
  //       <Menu
  //         withArrow
  //         position="right-end"
  //         shadow="md"
  //         offset={5}
  //         transitionProps={{ transition: "pop" }}
  //       >
  //         <Menu.Target>
  //           <span style={{ display: "inline-block", cursor: "pointer" }}>
  //             <Image src="/images/misc/view-details.svg" />
  //           </span>
  //         </Menu.Target>

  //         <Menu.Dropdown>
  //           {/* <Menu.Item onClick={() => openViewDiscount(discount.id)}> */}
  //           <Menu.Item>
  //             <Group gap="xs">
  //               {/* <IconEyeRegular /> */}
  //               <Text>View</Text>
  //             </Group>
  //           </Menu.Item>
  //           {/* <Menu.Item onClick={() => openEditDiscount(discount.id)}> */}
  //           <Menu.Item>
  //             <Group gap="xs">
  //               {/* <IconPencilRegular fill="black" /> */}
  //               <Text>Edit</Text>
  //             </Group>
  //           </Menu.Item>
  //           {/* <Menu.Item onClick={() => handleToggleStatus(discount)}> */}
  //           <Menu.Item>
  //             <Group gap="xs">
  //               {/* {discount.is_active ? <IconClose /> : <IconCheck />} */}
  //               <Text>{discount.is_active ? "Deactivate" : "Activate"}</Text>
  //             </Group>
  //           </Menu.Item>
  //         </Menu.Dropdown>
  //       </Menu>
  //     </Table.Td>
  //   </Table.Tr>
  // ));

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
              Election Result
            </Text>
            <Text c={"#768293"} fz={12}>
              Showing 5 of 5 results
            </Text>
          </Box>

          {/* RIGHT SIDE */}
          <Group gap="md" wrap="wrap">
            <Button
              fz={13}
              leftSection={<IconExport />}
              style={{ color: "#DEE9E2", backgroundColor: "#246F3F" }}
              className="hover:bg-[#1f5d35] text-white rounded-md flex-shrink-0"
            >
              Export CSV
            </Button>
          </Group>
        </Flex>
        <ScrollArea type="auto">
          <Table
            stickyHeader
            miw={800} // make the table wide enough to trigger scrolling
            styles={{
              table: { background: "white", padding: "initial 4px" },
              thead: { background: "#DEE2E9" },
              th: { fontWeight: 500, fontSize: 12, height: 44 },
              td: { fontSize: 14, height: 72 },
            }}
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Rep Name</Table.Th>
                <Table.Th>Rep Number</Table.Th>
                <Table.Th>Election Type</Table.Th>
                <Table.Th>Candidate Name</Table.Th>
                <Table.Th>APC</Table.Th>
                <Table.Th>PDP</Table.Th>
                <Table.Th>LP</Table.Th>
                <Table.Th>Winner</Table.Th>
                <Table.Th
                  style={{
                    position: "sticky",
                    right: 0,
                    background: isMobile ? "#E0FAEC" : "#F9FAFB",
                    color: isMobile ? "green" : "inherit",
                    zIndex: 1,
                  }}
                >
                  Action
                </Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {/* {usersQuery.data ? (
                usersQuery.data.results ? (
                  rows
                ) : ( */}
              <Table.Tr>
                <Table.Td colSpan={6} style={{ textAlign: "center" }}>
                  No data yet
                </Table.Td>
              </Table.Tr>
              {/* )
              ) : ( */}
              {/* Array.from({ length: 4 }).map((_, index) => ( */}
              {/* <Table.Tr key={index}> */}
              <Table.Tr>
                <Table.Td colSpan={7} style={{ textAlign: "center" }}>
                  <Skeleton h={72} />
                </Table.Td>
              </Table.Tr>
              {/* ))
              )} */}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      </Card>
    </>
  );
};

export default Demo;
