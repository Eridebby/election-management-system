"use client";
import { Badge, Card, Group, Text, Stack, Box } from "@mantine/core";
import { RFC } from "@/types";
import { HiOutlineArrowNarrowUp } from "react-icons/hi";

export interface Growth {
  value: string;
  polarity: number;
}

export interface BarChartData {
  year: string;
  value: number;
  color: string;
}

export interface RingProgressData {
  percentage: number;
  color?: string;
  backgroundColor?: string;
}

type VisualizationType =
  | { type: "ring"; data: RingProgressData }
  | { type: "bar"; data: BarChartData[] }
  | { type: "none" };

interface Props {
  title: string;
  value: number | string;
  progress: Growth | string | number;
  icon: React.ReactNode;
  visualization?: VisualizationType;
}

const RingProgressChart: React.FC<{ data: RingProgressData }> = ({ data }) => {
  const { percentage, color = "#2f7c5f", backgroundColor = "#e9ecef" } = data;
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <Box style={{ position: "relative", width: 60, height: 60 }}>
      <svg width="60" height="60" style={{ transform: "rotate(-90deg)" }}>
        <defs>
          <linearGradient
            id={`progressGradient-${percentage}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#c8d5d0" />
          </linearGradient>
        </defs>

        <circle
          cx="30"
          cy="30"
          r={radius}
          fill="none"
          stroke={backgroundColor}
          strokeWidth="8"
        />

        <circle
          cx="30"
          cy="30"
          r={radius}
          fill="none"
          stroke={`url(#progressGradient-${percentage})`}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
      </svg>

      <Box
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "10px",
          fontWeight: 600,
          color: color,
          textAlign: "center",
        }}
      >
        {percentage}%
      </Box>
    </Box>
  );
};

const BarChartViz: React.FC<{ data: BarChartData[] }> = ({ data }) => {
  return (
    <Box
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "3px",
        height: "60px",
      }}
    >
      {data.map((item, index) => (
        <Box
          key={index}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "2px",
          }}
        >
          <Box
            style={{
              width: "12px",
              height: `${(item.value / 100) * 40}px`,
              backgroundColor: item.color,
              borderRadius: "2px",
              transition: "height 0.3s ease",
            }}
          />
          <Box
            style={{
              fontSize: "8px",
              color: "#666",
              fontWeight: 500,
            }}
          >
            {item.year}
          </Box>
        </Box>
      ))}
    </Box>
  );
};

const DashboardStatCard: RFC<Props> = ({
  title,
  value,
  progress,
  icon,
  visualization = { type: "none" },
}) => {
  return (
    <Card
      withBorder
      flex={1}
      radius={10}
      p={12}
      style={{ border: "1px solid #E4E7EC" }}
    >
      <Group align="center" gap={4} mb={12}>
        <Text size="10px" c="#667185">
          {title}
        </Text>

        <Card radius={6} p={4} style={{ border: "1px solid #F0F2F5" }}>
          {icon}
        </Card>
      </Group>

      <Group justify="space-between" align="center" style={{ width: "100%" }}>
        <Stack gap={4}>
          <Text fw={600} size="14px">
            {value ?? "----"}
          </Text>

          <Badge
            variant="light"
            bg={
              typeof progress === "object"
                ? progress.polarity === 1
                  ? "#D1FADF"
                  : "#FEE4E2"
                : "#E0E0E0"
            }
            color={
              typeof progress === "object"
                ? progress.polarity === 1
                  ? "#05603A"
                  : "#B42318"
                : "#666"
            }
            leftSection={<HiOutlineArrowNarrowUp size={12} />}
            px={4}
            styles={{ label: { fontSize: 12, fontWeight: 500 } }}
          >
            {typeof progress === "object" ? progress.value : progress}
          </Badge>
        </Stack>

        {visualization.type === "ring" && (
          <RingProgressChart data={visualization.data} />
        )}

        {visualization.type === "bar" && (
          <BarChartViz data={visualization.data} />
        )}
      </Group>
    </Card>
  );
};

export default DashboardStatCard;
