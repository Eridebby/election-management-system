"use client";

import { useForm } from "@mantine/form";
import { IconUpload } from "@tabler/icons-react";
import { useState } from "react";
import {
  Paper,
  Title,
  Text,
  TextInput,
  PasswordInput,
  Button,
  Center,
  Stack,
  Box,
  Image,
  Checkbox,
  Group,
  SimpleGrid,
  Select,
  FileInput,
} from "@mantine/core";

const SignUpForm = () => {
  const [file, setFile] = useState<File | null>(null);
  const form = useForm({
    initialValues: {
      surname: "",
      firstName: "",
      phoneNumber: "",
      gender: "", // 👈🏽 add this
      email: "",
      password: "",
      remember: false,
    },
    validate: {
      email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log("Signing in with", values);
  };

  return (
    <>
      <Center style={{ position: "relative", width: "100%", height: "100vh" }}>
        <Box
          style={{
            position: "fixed", // stick to viewport
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `
      radial-gradient(circle at left center, #246F3F 0%, transparent 70%),
      radial-gradient(circle at right center, #1CABE2 0%, transparent 70%),
    
      linear-gradient(to bottom, transparent 70%, #D9232D 100%),
        radial-gradient(circle at center, transparent 20%, #ffffff 100%)
    `,
            backgroundBlendMode: "overlay",
            filter: "blur(30px)",
            zIndex: 0,
          }}
        />

        {/* Centered Form */}
        <Center
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Paper
            shadow="lg"
            radius="md"
            p="xl"
            withBorder
            style={{ width: "100%", maxWidth: 550 }}
          >
            <Stack gap="md" align="center">
              <Image src={"/images/site-logo.svg"} w={80} />
              <Stack gap={4} align="center">
                <Title order={2} c="#343940">
                  Registration Form
                </Title>
                <Text c="#8593A6" size="sm">
                  Fill out the form below to register to TSG.
                </Text>
              </Stack>

              <form
                style={{ width: "100%" }}
                onSubmit={form.onSubmit(handleSubmit)}
              >
                <Stack gap="sm">
                  <SimpleGrid
                    cols={2}
                    mt={20}
                    spacing="md"
                    style={{ width: "100%" }}
                  >
                    <TextInput
                      label="First Name"
                      placeholder="Doe "
                      required
                      {...form.getInputProps("firstname")}
                    />
                    <TextInput
                      label="Last Name"
                      placeholder="John "
                      required
                      {...form.getInputProps("lastname")}
                    />
                    <TextInput
                      label="Phone Number"
                      placeholder="+234 801 234 5678"
                      required
                      type="tel"
                      {...form.getInputProps("phoneNumber")}
                    />
                    <TextInput
                      label="Email Address"
                      placeholder="johndoe@example.com"
                      required
                      type="text"
                      {...form.getInputProps("emailAddress")}
                    />
                  </SimpleGrid>

                  <SimpleGrid
                    cols={2}
                    mt={20}
                    spacing="md"
                    style={{ width: "100%" }}
                  >
                    <TextInput
                      label="Account Number"
                      placeholder="Enter your account number"
                      required
                      maxLength={10}
                      {...form.getInputProps("accountNumber")}
                    />

                    <Select
                      label="Gender"
                      placeholder="Select gender"
                      data={[
                        { value: "male", label: "Male" },
                        { value: "female", label: "Female" },
                      ]}
                      required
                      {...form.getInputProps("gender")}
                    />
                  </SimpleGrid>

                  <SimpleGrid
                    cols={2}
                    mt={20}
                    spacing="md"
                    style={{ width: "100%" }}
                  >
                    {/* <Select
                      label="L.G.A"
                      placeholder="Select L.G.A"
                      data={[
                        { value: "male", label: "Male" },
                        { value: "female", label: "Female" },
                      ]}
                      required
                      {...form.getInputProps("gender")}
                    /> */}
                  </SimpleGrid>
                  {/* <SimpleGrid
                    cols={2}
                    mt={20}
                    spacing="md"
                    style={{ width: "100%" }}
                  >
                    <Select
                      label="Ward"
                      placeholder="Select ward"
                      data={[
                        { value: "ward-1", label: "Ward 1" },
                        { value: "ward-2", label: "Ward 2" },
                        { value: "ward-3", label: "Ward 3" },
                      ]}
                      required
                      {...form.getInputProps("ward")}
                    />

                    <Select
                      label="Unit"
                      placeholder="Select unit"
                      data={[
                        { value: "unit-1", label: "Unit 1" },
                        { value: "unit-2", label: "Unit 2" },
                        { value: "unit-3", label: "Unit 3" },
                      ]}
                      required
                      {...form.getInputProps("unit")}
                    />
                  </SimpleGrid> */}

                  {/* <Box
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr auto", // icon | text | button
                      gap: "1rem",
                      marginTop: "1rem",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <Box
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        backgroundColor: "#f3f4f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <IconUpload size={20} stroke={1.5} color="#6b7280" />
                    </Box>

                    <Box
                      style={{
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                      }}
                    >
                      <Text fw={600} color="#1a1a1a" lineClamp={1}>
                        Upload your document
                      </Text>
                      <Text size="sm" color="#9ca3af" lineClamp={1}>
                        {file
                          ? file.name
                          : "Accepts .jpg, .png, .pdf • Max. 5MB"}
                      </Text>
                    </Box>

                    <Box>
                      <FileInput
                        style={{ display: "none" }}
                        value={file}
                        onChange={setFile}
                        accept="image/*,application/pdf"
                        id="file-upload"
                      />
                      <Button
                        type="button"
                        color="red"
                        radius="md"
                        style={{ height: 36 }}
                        onClick={() =>
                          document.getElementById("file-upload")?.click()
                        }
                      >
                        Choose file
                      </Button>
                    </Box>
                  </Box> */}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    fullWidth
                    mt="lg"
                    style={{ backgroundColor: "#246F3F", height: 45 }}
                  >
                    Register
                  </Button>
                </Stack>
              </form>
            </Stack>
          </Paper>
        </Center>
      </Center>
    </>
  );
};

export default SignUpForm;
