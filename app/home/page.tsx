"use client";
import {
  Box,
  Button,
  Container,
  Text,
  Title,
  Group,
  Stack,
} from "@mantine/core";
import Image from "next/image";
import AboutSection from "../../app/dashboard/_components/AboutSection";
import Navbar from "../dashboard/_components/Navbar";
import Footer from "../dashboard/_components/Footer";
import { useRouter } from "next/navigation";
import { useState } from "react";

const HeroPage = () => {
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
    <Box className="w-full min-h-screen bg-gray-50">
      <Navbar />
      {/* Hero Section */}
      <Box className="w-full h-screen flex items-center justify-center pt-20">
        <Box className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left side — Text */}
          <Box className="text-center md:text-left md:w-5/12">
            <Title order={1} size={50} className="font-bold text-gray-800 mb-4">
              Welcome to the <br />
              <span className="text-blue-600">TSG</span> Insight Hub
            </Title>

            <Box mt={10} mb={6}>
              <Text className="text-gray-600">
                our window into public opinion, sentiment, and <br /> election
                trends — built for strategy, backed by data.
              </Text>
            </Box>

            <Button
              variant="filled"
              className="hover:bg-blue-700 text-white"
              bg="#246F3F"
              size="sm"
              h={45}
              mt={20}
              loading={loading}
              onClick={handleClick}
            >
              Access Dashboard
            </Button>
          </Box>

          {/* Right side — Image */}
          <Box className="md:w-7/12 flex justify-center">
            <Image
              src="/images/map.png"
              alt="Shopping illustration"
              width={600}
              height={600}
              className="object-contain"
            />
          </Box>
        </Box>
      </Box>

      <AboutSection />
      <Footer />
    </Box>
  );
};

export default HeroPage;
