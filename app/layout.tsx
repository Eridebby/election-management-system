"use client";

import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "../app/globals.css"; // make sure this file exists
import { Suspense } from "react";
import { MantineProvider, ColorSchemeScript } from "@mantine/core";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { theme } from "../theme";
import AppProvider from "contexts/AppProvider";
import store from "@/reducers";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false },
  },
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      style={{ scrollBehavior: "smooth" }}
      data-mantine-color-scheme="light"
    >
      <head>
        <ColorSchemeScript />
        <title>Tinubu Support Group Ondo</title>
        <link rel="shortcut icon" href="/images/auth/logo-icon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body className="antialiased">
        <MantineProvider theme={theme}>
          <QueryClientProvider client={queryClient}>
            <Provider store={store}>
              <AppProvider>{children}</AppProvider>
            </Provider>
            <ReactQueryDevtools initialIsOpen={false} />
          </QueryClientProvider>
        </MantineProvider>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
