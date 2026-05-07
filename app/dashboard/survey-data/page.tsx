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
  Card,
  Menu,
  Checkbox,
  Collapse,
  Divider,
} from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import { subDays, subMonths, format } from "date-fns";
import { DatePickerInput, DatesRangeValue } from "@mantine/dates";
import queryKeys from "@/utils/queryKeys";
import PollingStatCard from "../_components/PollingStatCard";
import IconInfoCircle from "@/components/icons/IconInfoCircle";
import IconCalendar from "@/components/icons/IconCalendar";
import IconProfile from "@/components/icons/IconProfile";
import IconMap from "@/components/icons/IconMap";
import IconPeople from "@/components/icons/IconPeople";
import SurveyData from "../_components/SurveyData";

const categories = {
  "Economic factors": ["GDP by Region", "Inflation Rate"],
  "Political alignment": ["Party Strength", "Election Trends"],
  "Socio-economic trends": ["Poverty Index", "Employment Rate"],
  "Security context": ["Crime Rate", "Terror Index"],
};

const regionalCategories = {
  State: ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi"],
  LGA: ["Agege", "Ajeromi-Ifelodun", "Alimosho", "Amuwo-Odofin", "Apapa"],
  "Geo-political Zone": [
    "North West",
    "North East",
    "North Central (Middle Belt)",
    "South West",
    "South East",
    "South South (Niger Delta)",
  ],
};
const Discounts = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRegionalCategories, setSelectedRegionalCategories] = useState<
    string[]
  >([]);
  const [categoryOpened, setCategoryOpened] = useState(false);
  const [regionalCategoryOpened, setRegionalCategoryOpened] = useState(false);

  const toggleCategory = (item: string) => {
    setSelectedCategories((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  };
  const toggleRegionalCategory = (item: string) => {
    setSelectedRegionalCategories((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  };

  const [openedGroup, setOpenedGroup] = useState<string | null>(null);
  const toggleGroup = (group: string) => {
    setOpenedGroup((prev) => (prev === group ? null : group));
  };

  // const query = useQuery({
  //   queryKey: [queryKeys.GET_TOTAL_STORES, index, period.startDate, period.endDate],
  //   queryFn: () =>
  //     // _approval.getTotalStores({
  //     //   start_date: period.startDate,
  //     //   end_date: period.endDate,
  //     // }),
  //   refetchOnWindowFocus: false,
  // });

  return (
    <>
      <Stack gap={20}>
        <Flex
          justify="space-between"
          align="center"
          className="w-full gap-4 flex-wrap"
        >
          {/* LEFT SIDE */}
          <Box className="flex-shrink-0">
            <Text fw={600} fz={16}>
              Survey Data
            </Text>

            <Text fz={12} c="gray.6">
              Select variables to compare across elections, regions, or
              demographics.
            </Text>
          </Box>
        </Flex>

        {/* <Card withBorder radius="md" p="md">
          <Flex gap="md" wrap="wrap">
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
          </Flex>
        </Card> */}

        <Card withBorder radius="md" p="md">
          {/* <SimpleGrid cols={5} spacing="md"> */}
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 5 }} spacing="md">
            {/* <Select
              size="xs"
              placeholder="Select Category"
              data={[
                "Public Sentiment on fuel subsidy",
                "Government Approval Rating",
                "Economic Outlook Perception",
              ]}
              styles={{
                input: {
                  color: "#768293",
                },
              }}
            /> */}

            <Menu
              shadow="md"
              width={260}
              opened={categoryOpened}
              onChange={setCategoryOpened}
              closeOnItemClick={false}
            >
              <Menu.Target>
                <div>
                  {/* Replace Select properly */}
                  <input
                    readOnly
                    value={
                      selectedCategories.length
                        ? `${selectedCategories.length} selected`
                        : ""
                    }
                    placeholder="Select Category"
                    onClick={() => setCategoryOpened((o) => !o)}
                    style={{
                      width: "100%",
                      padding: 6,
                      borderRadius: 4,
                      border: "1px solid #ccc",
                      cursor: "pointer",
                      color: "#768293",
                      fontSize: 12,
                      lineHeight: 1.2,
                      fontFamily: "inherit",
                    }}
                  />
                </div>
              </Menu.Target>

              <Menu.Dropdown>
                {Object.entries(categories).map(([group, items]) => (
                  <div key={group}>
                    <div
                      onClick={() => toggleGroup(group)}
                      style={{
                        cursor: "pointer",
                        padding: "4px 10px",
                        fontSize: 11,
                        fontWeight: 400,
                        lineHeight: 1.1,
                      }}
                    >
                      {group}
                    </div>

                    <Collapse in={openedGroup === group}>
                      <div style={{ paddingLeft: 10 }}>
                        {items.map((item) => (
                          <Checkbox
                            key={item}
                            label={item}
                            styles={{
                              label: {
                                fontSize: 12,
                                fontWeight: 400, // ✅ removes bold look
                                color: "#768293",
                              },
                              input: {
                                transform: "scale(0.9)", // optional: makes checkbox smaller
                              },
                            }}
                            checked={selectedCategories.includes(item)}
                            onChange={() => toggleCategory(item)}
                          />
                        ))}
                      </div>
                    </Collapse>
                  </div>
                ))}
              </Menu.Dropdown>
            </Menu>

            {/* <Select
              size="xs"
              placeholder="Select Election Year"
              data={["2023", "2019", "2015", "2011", "2007"]}
              defaultValue="Select Election Year"
            /> */}

            <Select
              size="xs"
              placeholder="Select Election Year"
              data={["2023", "2019", "2015", "2011", "2007"]}
            />

            <Select
              size="xs"
              placeholder="Select Election Type"
              data={["Presidential", "Gubernatorial", "NASS"]}
            />

            <Select
              size="xs"
              placeholder="Select Party Type"
              data={["PDP", "APC", "LP", "NNPP"]}
            />

            <Menu
              shadow="md"
              width={260}
              opened={regionalCategoryOpened}
              onChange={setRegionalCategoryOpened}
              closeOnItemClick={false}
            >
              <Menu.Target>
                <div>
                  {/* Replace Select properly */}
                  <input
                    readOnly
                    value={
                      selectedRegionalCategories.length
                        ? `${selectedRegionalCategories.length} selected`
                        : ""
                    }
                    placeholder="Select Regional Category"
                    onClick={() => setRegionalCategoryOpened((o) => !o)}
                    style={{
                      width: "100%",
                      padding: 6,
                      borderRadius: 4,
                      border: "1px solid #ccc",
                      cursor: "pointer",
                      color: "#768293",
                      fontSize: 12,
                      lineHeight: 1.2,
                      fontFamily: "inherit",
                    }}
                  />
                </div>
              </Menu.Target>

              <Menu.Dropdown>
                {Object.entries(regionalCategories).map(([group, items]) => (
                  <div key={group}>
                    <div
                      onClick={() => toggleGroup(group)}
                      style={{
                        cursor: "pointer",
                        padding: "4px 10px",
                        fontSize: 11,
                        fontWeight: 400,
                        lineHeight: 1.1,
                      }}
                    >
                      {group}
                    </div>

                    <Collapse in={openedGroup === group}>
                      <div style={{ paddingLeft: 10 }}>
                        {items.map((item) => (
                          <Checkbox
                            key={item}
                            label={item}
                            styles={{
                              label: {
                                fontSize: 12,
                                fontWeight: 400, // ✅ removes bold look
                                color: "#768293",
                              },
                              input: {
                                transform: "scale(0.9)", // optional: makes checkbox smaller
                              },
                            }}
                            checked={selectedRegionalCategories.includes(item)}
                            onChange={() => toggleRegionalCategory(item)}
                          />
                        ))}
                      </div>
                    </Collapse>
                  </div>
                ))}
              </Menu.Dropdown>
            </Menu>

            <Select
              size="xs"
              placeholder="Select Demographic Focus"
              data={[
                "Youth (18-35)",
                "Gender",
                "Urban vs Rural",
                "Education Level",
                "Income Level",
              ]}
            />
          </SimpleGrid>

          <Divider my="sm" />

          <Flex
            justify="space-between"
            align="center"
            className="w-full gap-4 flex-wrap"
            mb={20}
          >
            {/* LEFT SIDE */}
            {/* <Box className="flex-shrink-0"> */}
            <Card padding={4} radius="lg" bg="#D5D9EB">
              <Group gap={6} align="center">
                <IconInfoCircle color="#363F72" />
                <Text fw={500} fz={10} c="#363F72">
                  You can only compare 3 categories at a time.
                </Text>
              </Group>
            </Card>
            {/* </Box> */}
            {/* RIGHT SIDE */}
            <Group gap="md" wrap="wrap">
              <Button
                variant="outline"
                w={95}
                c="dimmed"
                fz={13}
                // onClick={() => setOpenModal(true)}
                // onClick={() => setOpened(true)}
              >
                Clear All
              </Button>
              <Button
                fz={13}
                style={{ backgroundColor: "#DEE9E2", color: "#246F3F" }}
                className="hover:bg-[#1f5d35] text-white rounded-md flex-shrink-0"
              >
                Apply Filter
              </Button>
            </Group>
          </Flex>
        </Card>

        <Stack gap={20}>
          {/* <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
            {statData.map((stat, index) => (
              <PollingStatCard
                key={index}
                title={stat.title}
                value={stat.value}
                progress={stat.progress}
                // duration_days={stat.duration_days}
                // periods={baseDateRanges}
                // currentPeriod={stat.currentPeriod}
                // onPeriodChange={stat.onPeriodChange}
                icon={stat.icon}
                secondIcon={stat.secondIcon}
              />
            ))}
          </SimpleGrid> */}

          <SurveyData />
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
      title: "Date Conducted",
      value: total_stores,
      progress: total_growth,
      icon: <IconInfoCircle fontSize={20} />,
      // secondIcon: <IconCalendar fontSize={12} />,
      secondIcon: <IconCalendar width={12} height={12} />,
    },
    {
      title: "Total Responses",
      value: approved_stores,
      progress: approved_growth,
      icon: <IconInfoCircle fontSize={20} />,
      secondIcon: <IconProfile fontSize={20} />,
    },
    {
      title: "Regions Covered",
      value: pending_stores,
      progress: pending_growth,
      icon: <IconInfoCircle fontSize={20} />,
      secondIcon: <IconMap fontSize={20} />,
    },
    {
      title: "Demographic Focus",
      value: pending_stores,
      progress: pending_growth,
      icon: <IconInfoCircle fontSize={20} />,
      secondIcon: <IconPeople fontSize={20} />,
    },
  ];

  return statConfigs[index] || {};
};
