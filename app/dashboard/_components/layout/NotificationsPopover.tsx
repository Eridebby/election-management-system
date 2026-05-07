"use client";

// import _account from "@/api/_account";
// import { IGetNotificationsParams } from "@/api/_account/models/GetNotifications";
// import {
//   IPostReadBody,
//   IPostReadResponse,
// } from "@/api/_account/models/PostRead";
import { useDashboardContext } from "@/contexts/DashboardProvider";
import queryKeys from "@/utils/queryKeys";
import {
  ActionIcon,
  Avatar,
  BackgroundImage,
  Box,
  Button,
  Card,
  Divider,
  Flex,
  Indicator,
  Popover,
  ScrollArea,
  SegmentedControl,
  Stack,
  Text,
} from "@mantine/core";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Fragment, useState } from "react";
import { FaRegBell } from "react-icons/fa6";

const NotificationsPopover = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [popoverOpened, setPopoverOpened] = useState(false);
  const [segmentValue, setSegmentValue] = useState<"Unread" | "Read">("Unread");
  const { setSelectedProductId } = useDashboardContext();
  const { setSelectedRoleId } = useDashboardContext();

  //   const markAsReadMutation = useMutation<
  //     IPostReadResponse,
  //     Error,
  //     IPostReadBody
  //   >({
  //     mutationFn: (body: IPostReadBody) => _account.postRead(body),
  //     onSuccess: () => {
  //       queryClient.invalidateQueries({
  //         queryKey: [queryKeys.GET_NOTIFICATIONS, "Read"],
  //       });
  //     },
  //   });

  //   const params: Partial<IGetNotificationsParams> = {
  //     status: segmentValue.toLowerCase(), // "unread" or "read"
  //   };

  //   // ✅ Notifications query
  //   const notificationsQuery = useQuery({
  //     queryKey: [queryKeys.GET_NOTIFICATIONS, segmentValue],
  //     queryFn: () => _account.getNotifications(params),
  //   });

  //   const notifications = notificationsQuery.data?.results || [];
  //   const unreadNotifications = notifications.filter(
  //     (n) => n.status === "unread"
  //   );
  //   const readNotifications = notifications.filter((n) => n.status === "read");

  //   const filteredNotifications =
  //     segmentValue === "Unread" ? unreadNotifications : readNotifications;

  //   const openNotification = (notification: (typeof notifications)[number]) => {
  //     setPopoverOpened(false);
  //     markAsReadMutation.mutate({ id: notification.id });
  // // debugger
  //     if (notification.meta.type.includes("product") && notification.meta.product) {
  //       setSelectedProductId(notification.meta.product.product_id);
  //     }  if (notification.meta.type.includes("admin") && notification.meta.admin) {
  //       setSelectedRoleId(notification.meta.admin.admin_role_id);
  //     }
  //   };

  return (
    <Popover
      opened={popoverOpened}
      onChange={setPopoverOpened}
      position="bottom-end"
      withArrow
      shadow="md"
      styles={{
        dropdown: {
          width: 500, // fixed width
          minWidth: 500,
          maxWidth: 500,
        },
      }}
    >
      <Popover.Target>
        <Indicator
          // label={unreadNotifications.length}
          size={16}
          radius={9999}
          inline
          styles={{
            indicator: {
              height: 18,
              transform: "translate(10px, -2px)",
            },
          }}
        >
          <ActionIcon
            variant="subtle"
            color="black"
            onClick={() => setPopoverOpened((o) => !o)}
          >
            <FaRegBell size={20} />
          </ActionIcon>
        </Indicator>
      </Popover.Target>

      <Popover.Dropdown>
        <Card
          bg="white"
          bd="1px solid #E4E7EC"
          w="100%"
          maw={603}
          miw={300}
          radius={8}
          p={0}
        >
          {/* Header */}
          <Flex justify="space-between" align="center" px={20} py={16}>
            <Text fw={600} fz={16}>
              Notifications
            </Text>
            {/* <Button
                        variant="subtle"
                        fz={12}
                        color="green"
                        leftSection="✔️"
                      >
                        Mark all as read
                      </Button> */}
          </Flex>

          {/* Tabs */}
          <Stack px={20} pb={8} style={{ borderBottom: "1px solid #E4E7EC" }}>
            <SegmentedControl
              value={segmentValue}
              onChange={(val) => setSegmentValue(val as "Unread" | "Read")}
              data={[
                { label: "Unread", value: "Unread" },
                { label: "Read", value: "Read" },
              ]}
            />
          </Stack>

          {/* Notification List */}
          <ScrollArea mah="60vh" scrollbarSize={10} px={12} pb={24} w="100%">
            <Stack gap={12}>
              <Divider
                color="#ac8484ff"
                label={segmentValue}
                labelPosition="left"
              />
              {/* 
              {notificationsQuery.isLoading ? (
                <Text c="dimmed" ta="center" py={20}>
                  Loading...
                </Text>
              ) : filteredNotifications.length ? (
                filteredNotifications.map((notification, index) => (
                  <Fragment key={notification.id || index}>
                    <Flex
                      gap={12}
                      px={8}
                      py={12}
                      bg={notification.read ? "white" : "#F7F7F7"}
                      style={{ borderRadius: 8 }}
                    >
                      <BackgroundImage
                        src=""
                        bg="#E7E7E7"
                        radius={50}
                        h={40}
                        w={40}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Avatar
                          name={notification.title}
                          color="initials"
                          bg="#E7E7E7"
                          size={40}
                          styles={{
                            placeholder: { color: "#101928" },
                          }}
                        />
                      </BackgroundImage>

                      <div>
                        <Text fw={600} fz={14}>
                          {notification.title || notification.message}
                        </Text>
                        <Text fz={13}>{notification.message}</Text>
                        <Text fz={12} c="#606060" mb={8}>
                          {new Date(notification.created_at).toLocaleString()}
                        </Text>

                        

                        <Flex mt={8} gap={8}>
                          <Button
                            color="green"
                            fz={12}
                            fw={500}
                            radius={4}
                            h={35}
                            onClick={() => openNotification(notification)}
                          >
                            View
                          </Button>
                        </Flex>
                      </div>
                    </Flex>

                    {index !== filteredNotifications.length - 1 && (
                      <Divider color="#E7E7E7" />
                    )}
                  </Fragment>
                ))
              ) : (
                <Text c="dimmed" ta="center" py={20}>
                  No notifications
                </Text>
              )} */}
            </Stack>
          </ScrollArea>
        </Card>

        {/* Footer */}
        {/* <Flex justify="end" px={20} py={16}>
                  <Button
                    variant="subtle"
                    fz={12}
                    color="black"
                    leftSection={<FiSettings size={16} />}
                  >
                    Manage Notification
                  </Button>
                </Flex> */}
      </Popover.Dropdown>
    </Popover>
  );
};

export default NotificationsPopover;
