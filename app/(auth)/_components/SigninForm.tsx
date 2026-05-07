"use client";

import { useForm } from "@mantine/form";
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
} from "@mantine/core";
import { useRouter } from "next/navigation";
import { useState } from "react";

import Link from "next/link";

const SignIn = () => {
  const form = useForm({
    initialValues: { email: "", password: "", remember: false },
    validate: {
      email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log("Signing in with", values);
  };

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    setLoading(true);

    // simulate delay or wait for navigation
    setTimeout(() => {
      router.push("/dashboard/home");
    }, 1000);
  };

  return (
    <>
      <Box style={{ position: "relative", width: "100%", height: "100vh" }}>
        {/* Background */}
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
      linear-gradient(to bottom, transparent 0%, #D9232D 100%),
      radial-gradient(circle at center, transparent 0%, #ffffff 100%)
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
            style={{
              maxWidth: 400, // normal form width
              minWidth: 450, // responsive minimum width
              width: "auto", // let it size naturally
            }}
          >
            <Stack gap="md" align="center">
              <Image src={"/images/site-logo.svg"} w={80} />
              <Stack gap={4} align="center">
                <Title order={2} c="#343940">
                  Welcome back
                </Title>
                <Text c="#8593A6" size="sm">
                  Sign in to your dashboard
                </Text>
              </Stack>

              <form
                style={{ width: "100%" }}
                onSubmit={form.onSubmit(handleSubmit)}
              >
                <Stack gap="sm">
                  <TextInput
                    label="Email Address"
                    placeholder="johndon@example.com"
                    required
                    {...form.getInputProps("email")}
                  />
                  <PasswordInput
                    label="Password"
                    placeholder="Your password"
                    required
                    {...form.getInputProps("password")}
                  />

                  {/* Row with Remember me checkbox and Forgot password link */}
                  <Group justify="space-between" style={{ width: "100%" }}>
                    <Checkbox
                      label="Remember me"
                      size="xs"
                      styles={{ label: { fontSize: 12 } }}
                      {...form.getInputProps("remember", { type: "checkbox" })}
                    />

                    {/* <Link href="/dashboard/home"> */}
                    <Text c="#D9232D" size="xs" component="span">
                      Forgot password?
                    </Text>
                    {/* </Link> */}
                  </Group>

                  <Button
                    type="submit"
                    fullWidth
                    mt="md"
                    style={{ background: "#246F3F", height: 45 }}
                    loading={loading}
                    onClick={handleClick}
                    // size="sm"
                  >
                    Sign in
                  </Button>
                </Stack>
              </form>
            </Stack>
          </Paper>
        </Center>
      </Box>
    </>
  );
};

export default SignIn;
