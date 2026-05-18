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
import IconPeople from "@/components/icons/IconPeople";
import IconMap from "@/components/icons/IconMap";
import IconCrown from "@/components/icons/IconCrown";
import IconEye from "@/components/icons/IconEye";
import IconProfile from "@/components/icons/IconProfile";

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
        {/* <Flex
          justify="space-between"
          align="center"
          className="w-full gap-4 flex-wrap"
          mb={20}
        > */}
        {/* LEFT SIDE */}
        <Box className="flex-shrink-0" mb={20}>
          <Text fw={600} fz={14}>
            3 Entities Found
          </Text>
        </Box>

        {/* RIGHT SIDE */}
        {/* <Group gap="md" wrap="wrap">
            <Button
              fz={13}
              leftSection={<IconExport />}
              style={{ color: "#DEE9E2", backgroundColor: "#246F3F" }}
              className="hover:bg-[#1f5d35] text-white rounded-md flex-shrink-0"
            >
              Export CSV
            </Button>
          </Group> */}
        {/* </Flex> */}
        <Card
          radius="xl"
          p="lg"
          withBorder
          style={{
            borderColor: "#E9ECEF",
          }}
        >
          {/* Top Section */}
          <Flex justify="space-between" align="flex-start">
            <Box>
              <Text fw={600} fz={16}>
                Eti-Osa
              </Text>

              <Badge
                mt={10}
                radius="xl"
                color="orange"
                variant="light"
                leftSection={<Dot color="#FFA500" />}
              >
                State
              </Badge>
            </Box>

            <Button
              variant="light"
              radius="md"
              rightSection={<IconEye color="#0AA2C0" />}
              color="#0AA2C0"
              bg={"#E7FAFE"}
            >
              View More
            </Button>
          </Flex>

          {/* Middle Section */}
          <Flex
            mt="md"
            justify="space-between"
            align="center"
            wrap="wrap"
            gap="md"
          >
            <Group gap={6}>
              <IconProfile color="#2B8A3E" />
              <Text size="sm" c="#768293">
                Population : 1.2M
              </Text>
            </Group>

            <Group gap={6}>
              <IconMap color="#2B8A3E" />
              <Text size="sm" c="dimmed">
                Coordinates: 6.45°, 3.56°
              </Text>
            </Group>

            <Group gap={6}>
              <IconCrown color="#2B8A3E" />
              <Text size="sm" c="dimmed">
                Dominant Party: LP
              </Text>
            </Group>
          </Flex>

          {/* Bottom Section */}
          <Group mt="md" gap="xs">
            <Text size="sm" c="dimmed">
              Key Issues:
            </Text>

            <Badge radius="xl" variant="light" color="gray">
              Traffic Congestion
            </Badge>

            <Badge radius="xl" variant="light" color="gray">
              House Shortage
            </Badge>

            <Badge radius="xl" variant="light" color="gray">
              Flood Management
            </Badge>
          </Group>
        </Card>
      </Card>
    </>
  );
};

export default Demo;
