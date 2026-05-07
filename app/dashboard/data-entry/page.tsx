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
  Grid,
  ActionIcon,
  PasswordInput,
  TextInput,
  Input,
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
import IconEye from "@/components/icons/IconEye";
import SurveyData from "../_components/SurveyData";
import DataEntry from "../_components/DataEntry";

const Discounts = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRegionalCategories, setSelectedRegionalCategories] = useState<
    string[]
  >([]);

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
              Enter Election Result
            </Text>

            <Text fz={12} c="gray.6">
              Fill out the form below to submit polling results for a party
              representative.
            </Text>
          </Box>
        </Flex>
        <Grid gutter="lg">
          {/* Left Card */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card
              radius="lg"
              p="lg"
              withBorder
              styles={{
                root: {
                  backgroundColor: "#f8f9fa",
                },
              }}
            >
              <Text fw={600} mb="md" fz={13}>
                Representative Information
              </Text>

              <TextInput
                label="Name of Representative"
                placeholder="e.g Nkechi Adeche"
                mb="md"
                radius="md"
              />

              {/* <TextInput
                label="Number of Representative"
                placeholder="e.g 0421"
                radius="md"
                rightSection={
                  <ActionIcon variant="subtle">
                    <IconEye />
                  </ActionIcon>
                }
              /> */}
              <PasswordInput
                label="Number of Representative"
                placeholder="e.g 0421"
                required
                // {...form.getInputProps("password")}
              />
            </Card>
          </Grid.Col>

          {/* Right Card */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card
              radius="lg"
              p="lg"
              withBorder
              styles={{
                root: {
                  backgroundColor: "#f8f9fa",
                },
              }}
            >
              <Text fw={600} mb="md" fz={13}>
                Election Information
              </Text>

              <Select
                label="Election Type"
                placeholder="Select election type"
                data={[
                  { value: "presidential", label: "Presidential" },
                  { value: "governorship", label: "Governorship" },
                  { value: "senate", label: "Senate" },
                ]}
                mb="md"
                radius="md"
              />

              <TextInput
                label="Candidate Name"
                placeholder="e.g John Doe"
                radius="md"
              />
            </Card>
          </Grid.Col>
        </Grid>
        {/* <SimpleGrid cols={5} spacing="md"> */}
        <Card withBorder radius="md" p="md">
          <Text fw={600} fz={14}>
            Location Information
          </Text>
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md">
            <Select
              size="xs"
              label="State"
              placeholder="Select State"
              data={["2023", "2019", "2015", "2011", "2007"]}
            />

            <Select
              size="xs"
              label="Local Government Area"
              placeholder="Select LGA"
              data={["2023", "2019", "2015", "2011", "2007"]}
            />
            <Select
              size="xs"
              label="Ward"
              placeholder="Select Ward"
              data={["Presidential", "Gubernatorial", "NASS"]}
            />
            <Select
              size="xs"
              label="Polling Unit"
              placeholder="Select Polling Unit"
              data={["PDP", "APC", "LP", "NNPP"]}
            />
          </SimpleGrid>
        </Card>

        <Stack gap={20}>
          <DataEntry />
        </Stack>
      </Stack>
    </>
  );
};

export default Discounts;
