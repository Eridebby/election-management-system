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
  Title,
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

  //    const rows = orders.map((order, index) => (
  //     <Table.Tr key={index}>
  //       <Table.Td>{order.order_number}</Table.Td>
  //       <Table.Td>{`${order.user?.first_name ?? ""} ${
  //         order.user?.last_name ?? ""
  //       }`}</Table.Td>
  //       <Table.Td>
  //         <Badge
  //           color={
  //             order.status?.toLowerCase() === "approved" ? "#139D13" : "#D92D20"
  //           }
  //           variant="transparent"
  //           bg={
  //             order.status?.toLowerCase() === "approved" ? "#E6F4E6" : "#FEE4E2"
  //           }
  //           tt="none"
  //           fw={400}
  //           h={30}
  //           fz={12}
  //           radius={10}
  //           leftSection={
  //             <Dot
  //               color={
  //                 order.status?.toLowerCase() === "approved"
  //                   ? "#139D13"
  //                   : "#D92D20"
  //               }
  //             />
  //           }
  //         >
  //           {order.status?.toLowerCase() === "approved" ? "Approved" : "Pending"}
  //         </Badge>
  //       </Table.Td>

  //       <Table.Td>{order.total_price}</Table.Td>
  //       <Table.Td> {dayjs(order.created_at).format("DD/MM/YYYY")}</Table.Td>
  //       <Table.Td
  //         style={{
  //           position: "sticky",
  //           right: 0,
  //           backgroundColor: "white",
  //           zIndex: 10,
  //           minWidth: 60,
  //         }}
  //       >
  //         <Menu
  //           withArrow
  //           position="top"
  //           shadow="md"
  //           offset={3}
  //           transitionProps={{ transition: "pop" }}
  //         >
  //           <Menu.Target>
  //             <span style={{ display: "inline-block", cursor: "pointer" }}>
  //               <Image src="/images/misc/view-details.svg" />
  //             </span>
  //           </Menu.Target>

  //           <Menu.Dropdown>
  //             {/* <Menu.Item onClick={() => handleViewDocument(doc.id)}> */}
  //             <Menu.Item onClick={() => handleClick(order.order_number)}>
  //               <Group>
  //                 {" "}
  //                 <IconEyeRegular fontSize={16} /> <Text>View Details</Text>
  //               </Group>
  //             </Menu.Item>
  //           </Menu.Dropdown>
  //         </Menu>
  //       </Table.Td>
  //     </Table.Tr>
  //   ));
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
              Registered Voters
            </Text>
            <Text c={"#768293"} fz={12}>
              Showing 1-10 of 1000 results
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
                <Table.Th>Name</Table.Th>
                <Table.Th>State</Table.Th>
                <Table.Th>Ward</Table.Th>
                <Table.Th>Phone Number</Table.Th>
                <Table.Th>Gender</Table.Th>
                <Table.Th>Bank</Table.Th>
                <Table.Th>PVC Status</Table.Th>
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

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title={<strong>Order Details</strong>}
        centered
        size="lg"
        radius="lg"
      >
        {/* {!selectedOrder ? ( */}
        <Skeleton height={400} />
        {/* ) : ( */}
        <Stack>
          <Text mt={15} fw={600}>
            Customer Information
          </Text>
          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Name:
            </Text>
            {/* <Text>{`${selectedOrder.user?.first_name ?? ""} ${
                selectedOrder.user?.last_name ?? ""
              }`}</Text> */}
          </Flex>

          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Email:
            </Text>
            {/* <Text>{selectedOrder.user?.email}</Text> */}
          </Flex>

          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Phone Number:
            </Text>
            {/* <Text>{selectedOrder.user?.phone_number} </Text> */}
          </Flex>
          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Address:
            </Text>
            {/* <Text>{selectedOrder.shipping_address?.address} </Text> */}
          </Flex>
          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              State:
            </Text>
            {/* <Text>{selectedOrder.shipping_address?.state} </Text> */}
          </Flex>

          <Title size={16} mt={10} fw={600}>
            {" "}
            Order Summary
          </Title>
          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Order ID:
            </Text>
            {/* <Text>{selectedOrder.order_number} </Text> */}
          </Flex>

          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Order Date:
            </Text>
            <Text>
              {/* {dayjs(selectedOrder.created_at).format("DD/MM/YYYY")}{" "} */}
            </Text>
          </Flex>
          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Status:
            </Text>
            <Badge
              // color={
              //   selectedOrder.status === "approved" ? "#139D13" : "#D92D20"
              // }
              variant="transparent"
              // bg={selectedOrder.status === "approved" ? "#E6F4E6" : "#FEE4E2"}
              tt="none"
              fw={400}
              h={30}
              fz={12}
              radius={10}
              // leftSection={
              //   <Dot
              //     color={
              //       selectedOrder.status === "approved"
              //         ? "#139D13"
              //         : "#D92D20"
              //     }
              //   />
              // }
            >
              {/* {selectedOrder.status === "approved" ? "Approved" : "Pending"} */}
            </Badge>
          </Flex>

          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Delivery Fee:
            </Text>
            {/* <Text>{selectedOrder.delivery_fee} </Text> */}
          </Flex>
          <Flex justify="space-between" align="center" wrap="wrap">
            <Text size="sm" fw={500}>
              Total:
            </Text>
            {/* <Text>{selectedOrder.total_price} </Text> */}
          </Flex>

          {/* Business Documents Table */}
          <Text fw={600} fz={18} mt={20} mb={10}>
            Items
          </Text>
          <ScrollArea
            w="100%"
            h={250}
            type="auto"
            scrollbarSize={6}
            styles={{
              viewport: {
                overflowX: "auto",
                overflowY: "auto",
              },
            }}
          >
            <Card bd={"1px solid #E4E7EC"} radius={10} p={0}>
              <Stack px={4}>
                <Table
                  stickyHeader
                  styles={{
                    table: { background: "white" },
                    thead: { background: "#F9FAFB" },
                    th: {
                      fontWeight: 500,
                      fontSize: 12,
                      height: 44,
                    },
                    td: {
                      fontSize: 14,
                      height: 72,
                    },
                  }}
                >
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Product Name</Table.Th>
                      <Table.Th>Unit of Measurement</Table.Th>
                      <Table.Th>Price</Table.Th>
                      <Table.Th>Quantity</Table.Th>
                      <Table.Th>Total</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {/* {selectedOrder.cart_items?.length ? (
                        selectedOrder.cart_items.map((item, idx) => ( */}
                    {/* <Table.Tr key={idx}>
                            <Table.Td>{item.size?.product?.name}</Table.Td>
                            <Table.Td>{item.size?.size?.weight}</Table.Td>
                            <Table.Td>{item.size?.price}</Table.Td>
                            <Table.Td>{item.quantity}</Table.Td>
                            <Table.Td>{item.price}</Table.Td>
                          </Table.Tr> */}
                    {/* ))
                     ) : ( */}
                    <>
                      {/* {Array.from({ length: 4 }).map((_, index) => ( */}
                      {/* <Table.Tr key={index}> */}
                      <Table.Tr>
                        <Table.Td colSpan={5} style={{ textAlign: "center" }}>
                          <Skeleton h={40} />
                        </Table.Td>
                      </Table.Tr>
                      {/* ))} */}
                    </>
                    {/* )} */}
                  </Table.Tbody>
                </Table>
              </Stack>
            </Card>
          </ScrollArea>

          <Box
            pos="sticky"
            bottom={0}
            bg="white"
            px="md"
            py="sm"
            style={{ zIndex: 10 }}
          >
            <Flex justify="flex-end">
              <Button
                onClick={() => setOpened(false)}
                variant="subtle"
                color="#344054"
                w={100}
                radius="md"
                style={{ border: "1px solid #D0D5DD" }}
              >
                Close
              </Button>
            </Flex>
          </Box>
        </Stack>
        {/* )} */}
      </Modal>
    </>
  );
};

export default Demo;
