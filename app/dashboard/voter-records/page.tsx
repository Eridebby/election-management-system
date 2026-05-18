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
  TextInput,
} from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import { subDays, subMonths, format } from "date-fns";
import { DatePickerInput, DatesRangeValue } from "@mantine/dates";
import { IconSearch } from "@tabler/icons-react";
import queryKeys from "@/utils/queryKeys";
import PollingStatCard from "../_components/PollingStatCard";
import IconInfoCircle from "@/components/icons/IconInfoCircle";
import IconCalendar from "@/components/icons/IconCalendar";
import IconProfile from "@/components/icons/IconProfile";
import IconMap from "@/components/icons/IconMap";
import IconPeople from "@/components/icons/IconPeople";
import SurveyData from "../_components/SurveyData";
import ViewRecords from "../_components/VoterRecords";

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
        <Group justify="space-between">
          <Stack gap={0}>
            <Text fw={600} fz={16}>
              Registered Voters
            </Text>
            <Text fz={12} c={"#667185"} mt={5}>
              View detailed information on all verified supporters, including
              their personal, location, and voter details.
            </Text>
          </Stack>
        </Group>

        <Card withBorder radius="md" p="md">
          {/* <SimpleGrid cols={5} spacing="md"> */}
          <Text fw={600} fz={14} mb={10}>
            Smart Filters
          </Text>
          {/* <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg"> */}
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

          <Flex
            gap="sm"
            direction={{ base: "column", md: "row" }}
            align="stretch"
          >
            <TextInput
              flex={1}
              miw={{ md: 320 }}
              placeholder="Search by candidate name, representative name, or number"
              rightSection={<IconSearch size={16} />}
            />

            <Select
              w={{ base: "100%", md: 140 }}
              size="xs"
              placeholder="Select State"
              data={["2023", "2019", "2015", "2011", "2007"]}
            />

            <Select
              w={{ base: "100%", md: 140 }}
              size="xs"
              placeholder="Select LGA"
              data={["2023", "2019", "2015", "2011", "2007"]}
            />

            <Select
              w={{ base: "100%", md: 140 }}
              size="xs"
              placeholder="Select Ward"
              data={["PDP", "APC", "LP", "NNPP"]}
            />
          </Flex>
          {/* </SimpleGrid> */}

          <Divider my="lg" />
          <Group justify="flex-end">
            <Button
              variant="outline"
              w={95}
              c="dimmed"
              fz={13}
              bg={"#FFFFFF"}
              // onClick={() => setOpenModal(true)}
              // onClick={() => setOpened(true)}
            >
              Clear All
            </Button>
            <Button
              fz={13}
              style={{ color: "#DEE9E2", backgroundColor: "#246F3F" }}
              className="hover:bg-[#1f5d35] text-white rounded-md flex-shrink-0"
            >
              Apply Filter
            </Button>
          </Group>
        </Card>
        <Stack gap={20}>
          <ViewRecords />
        </Stack>
      </Stack>
    </>
  );
};

export default Discounts;
