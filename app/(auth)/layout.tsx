"use client";
import Layout from "./_components/Layout";
import VerificationProvider from "contexts/VerificationProvider";
import { RFC } from "types";

const AuthLayout: RFC = ({ children }) => {
  return (
    <Layout>
      <VerificationProvider>{children}</VerificationProvider>
    </Layout>
  );
};

export default AuthLayout;
