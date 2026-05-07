"use client";

import { Box, Container, Title, Text, Button } from "@mantine/core";
import Image from "next/image";

const AboutSection = () => {
  const boxes = [
    {
      title: "Opinion Polls",
      text: "Vote and view live feedback on public sentiment around key issues and candidates.",
      color: "#D9232D",
      borderColor: "#1CABE2",
      icon: "/images/graph.svg",
    },
    {
      title: "Sentiment Tracker ",
      text: "Track how the public feels — daily sentiment scores from social media and polls.",
      color: "#1CABE2",
      borderColor: "#246F3F",
      icon: "/images/chart.svg",
    },
    {
      title: "Policy Explainers",
      text: "Understand Tinubu’s positions on security, economy, health, and more.",
      color: "#246F3F",
      borderColor: "#D9232D",
      icon: "/images/note.svg",
    },
    {
      title: "️ Election Hub",
      text: "View INEC timelines, how-to-vote guides, and important civic updates.",
      color: "#246F3F",
      borderColor: "#D9232D",
      icon: "/images/note-2.svg",
    },
    {
      title: "Internal Dashboard Access",
      text: "Log in to see deeper analytics: regional insights, polling trends, and strategy signals. ",
      color: "#1CABE2",
      borderColor: "#1CABE2",
      icon: "/images/element.svg",
    },
    {
      title: "Resource Library",
      text: " Download campaign kits, flyers, shareables, and data sheets.",
      color: "#D9232D",
      borderColor: "#246F3F",
      icon: "/images/receipt.svg",
    },
  ];

  return (
    <>
      <Box className="w-full bg-gray-50 py-10">
        <Box className="text-center mb-6">
          <Title
            order={2}
            className="text-xl md:text-5xl font-bold text-gray-800 mb-4"
          >
            Feature Highlights
          </Title>

          {/* Separators */}
          <Box className="flex items-center justify-center gap-2 mb-4">
            <span className="w-16 h-1 bg-[#246F3F] rounded-full"></span>
            <span className="w-16 h-1 bg-[#246F3F] rounded-full"></span>
          </Box>

          {/* Subtext - added text-center */}
          <Text className="text-gray-600 mx-auto pb-8 text-center">
            our window into public opinion, sentiment, and election trends —
            built <br /> for strategy, backed by data.
          </Text>
        </Box>
        <Container pt={20}>
          <Box className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {boxes.map((box, index) => (
              <Box
                key={index}
                className="bg-white p-6 pt-8 rounded-lg shadow-md relative border-b-4"
                style={{
                  borderBottomColor: box.color,
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.2)",
                }}
              >
                {/* Circular icon badge */}
                <Box
                  className="absolute -top-6 left-4 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm"
                  style={{ border: `2px dashed ${box.borderColor}` }}
                >
                  <Image
                    src={box.icon}
                    alt={`${box.title} icon`}
                    width={24}
                    height={24}
                  />
                </Box>

                <Title order={4} className="text-lg  mb-2 text-gray-800 mt-4">
                  {box.title}
                </Title>
                <Text className="text-gray-600 text-sm">{box.text}</Text>
              </Box>
            ))}
          </Box>
        </Container>

        <Box className="w-full py-20 bg-gray-50 mt-30">
          <Container className="flex flex-col md:flex-row items-center gap-12">
            {/* Left Side — Image with corner accents */}
            <Box className="md:w-1/2 relative flex justify-center items-center">
              {/* Main Image */}
              <Image
                src="/images/tinubu.png"
                alt="TSG Image"
                width={400}
                height={400}
                className="object-cover rounded-lg shadow-lg relative z-10"
              />

              {/* Top-left accent */}
              <Box className="absolute -top-4 -left-4 w-14 h-14 bg-[#1CABE2]  z-0"></Box>

              {/* Bottom-right accent */}
              <Box className="absolute -bottom-4 -right-4 w-20 h-14 bg-[#D9232D] z-0"></Box>
            </Box>

            {/* Right Side — Text */}
            <Box className="md:w-1/2 text-left">
              <Title
                order={3}
                className="text-3xl font-semibold mb-2 text-gray-800"
              >
                About TSG
              </Title>
              {/* Separators */}
              <Box className="flex items-center gap-2 mb-4">
                <span className="w-16 h-1 bg-[#246F3F] rounded-full"></span>
                <span className="w-16 h-1 bg-[#246F3F] rounded-full"></span>
              </Box>
              <Text className="text-gray-600">
                The Tinubu Support Group (TSG) is a coalition of citizens,
                organizers, and campaign strategists committed to building a
                forward-looking Nigeria under the All-Progressives Congress
                (APC). This platform exists to help us listen better, act
                smarter, and stay connected to what people are saying in real
                time.
              </Text>
            </Box>
          </Container>
        </Box>
      </Box>
    </>
  );
};

export default AboutSection;
