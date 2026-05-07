"use client";

import { Box, Container, Group, Text, Divider } from "@mantine/core";
import {
  IconBrandFacebook,
  IconBrandTwitter,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <Box className="w-full bg-[#343940] text-gray-300 mt-10">
        {/* Top Section */}
        <Box className="py-10 px-20 ">
          <Box className="flex flex-col md:flex-row justify-between items-start gap-10">
            {/* Left Section */}
            <Box className="md:w-[50%] flex flex-col items-center md:items-start text-center md:text-left">
              <Image
                src="/images/site-logo.svg"
                alt="Logo"
                width={100}
                height={100}
              />
              <Text className="text-sm text-gray-400 leading-relaxed max-w-md mt-5">
                Built for insight. Backed by data. Focused on progress.
              </Text>
            </Box>

            {/* Right Section Group */}
            <Box className="flex flex-col sm:flex-row gap-10 md:gap-16 text-center sm:text-left w-full md:w-auto justify-center md:justify-end">
              {/* Support */}
              <Box className="flex flex-col items-center sm:items-start">
                <Text className="text-md font-semibold text-white mb-3">
                  Support
                </Text>
                <Link
                  href="#contact"
                  className="hover:text-white transition text-gray-400"
                >
                  Contact Us
                </Link>
              </Box>

              {/* Contact Info */}
              <Box className="flex flex-col items-center sm:items-start">
                <Text className="text-md font-semibold text-white mb-3">
                  Contact Info
                </Text>
                <Link
                  href="mailto:support@tsg.com"
                  className="hover:text-white transition text-gray-400"
                >
                  support@tsg.com
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Divider */}
        <Divider color="#555" className="opacity-50" />

        {/* Bottom Bar */}
        <Container className="py-6 px-4 md:px-8">
          <Box className="flex flex-col lg:flex-row justify-between items-center gap-6 text-sm text-gray-400">
            {/* Copyright */}
            <Text className="text-center lg:text-left">
              © {new Date().getFullYear()} Powered by Tinubu Support Group
              (TSG).
            </Text>

            {/* Policy Links */}
            <Group className="flex flex-wrap justify-center gap-4 order-3 lg:order-2">
              <Link href="#terms" className="hover:text-white transition">
                Terms of Use
              </Link>
              <span className="text-gray-600">|</span>
              <Link href="#privacy" className="hover:text-white transition">
                Privacy Policy
              </Link>
              <span className="text-gray-600">|</span>
              <Link href="#cookie" className="hover:text-white transition">
                Cookie Policy
              </Link>
            </Group>

            {/* Social Icons */}
            <Group className="justify-center gap-4 order-2 lg:order-3">
              <Link
                href="https://facebook.com"
                target="_blank"
                aria-label="Facebook"
              >
                <IconBrandFacebook
                  size={20}
                  className="text-gray-400 hover:text-blue-500 transition"
                />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                aria-label="Twitter/X"
              >
                <IconBrandX
                  size={20}
                  className="text-gray-400 hover:text-blue-400 transition"
                />
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                aria-label="Instagram"
              >
                <IconBrandInstagram
                  size={20}
                  className="text-gray-400 hover:text-pink-500 transition"
                />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                aria-label="LinkedIn"
              >
                <IconBrandLinkedin
                  size={20}
                  className="text-gray-400 hover:text-blue-600 transition"
                />
              </Link>
            </Group>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default Footer;
