"use client";

import { Box, Container, Group, Text, Button } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Navbar = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    setLoading(true);

    // simulate delay or wait for navigation
    setTimeout(() => {
      router.push("/signin");
    }, 1000);
  };

  return (
    <>
      <Box className="w-full bg-white fixed top-0 left-0 z-50 shadow-md">
        <Box className="flex items-center justify-between py-4 px-20">
          {/* Left: Logo */}
          <Image
            src="/images/site-logo.svg"
            // src="/images/tinubu.svg"
            alt="Logo"
            width={100}
            height={40}
            className="flex-shrink-0"
          />

          {/* Middle: Navigation links */}
          <Group gap="lg" className="text-gray-700 font-medium hidden md:flex">
            <Text
              component="a"
              href="#home"
              className="hover:text-[#246F3F] cursor-pointer transition-colors"
            >
              Home
            </Text>
            <Text
              component="a"
              href="#analytics"
              className="hover:text-[#246F3F] cursor-pointer transition-colors"
            >
              Analytics
            </Text>
            <Text
              component="a"
              href="#election"
              className="hover:text-[#246F3F] cursor-pointer transition-colors"
            >
              Election Hub
            </Text>
            <Text
              component="a"
              href="#resources"
              className="text-gray-700 hover:text-[#246F3F] cursor-pointer transition-colors"
              unstyled
            >
              Resources
            </Text>

            <Text
              component="a"
              href="#about"
              className="hover:text-[#246F3F] cursor-pointer transition-colors"
            >
              About TSG
            </Text>
          </Group>

          {/* Right: Buttons */}
          <Group gap="md" className="flex-shrink-0">
            <Button
              // component={Link}
              // href="/signin"
              variant="filled"
              className="hover:bg-[#1d5a33] text-white transition-colors"
              style={{ backgroundColor: "#246F3F" }}
              loading={loading}
              onClick={handleClick}
              // size="sm"
            >
              Access Dashboard
            </Button>
            <Text
              component="a"
              href="/signup"
              className=" hover:text-[#1590bc] cursor-pointer transition-colors hidden lg:block"
              size="sm"
              c={"#1CABE2"}
              fw={500}
            >
              Register as Supporter
            </Text>
          </Group>
        </Box>
      </Box>
    </>
  );
};

export default Navbar;
