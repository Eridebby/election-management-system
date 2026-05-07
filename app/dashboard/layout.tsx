"use client";
import { RFC } from "@/types";
import Layout from "./_components/layout";
import protectedRoute from "@/utils/protectedRoute";
import DashboardProvider from "@/contexts/DashboardProvider";

const DashboardLayout: RFC = ({ children }) => {
  return (
    <DashboardProvider>
      <Layout>{children}</Layout>
    </DashboardProvider>
  );
};

// export default protectedRoute()(DashboardLayout);
export default DashboardLayout;
