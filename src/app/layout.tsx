import "@mantine/core/styles.css";
import "./styles/globals.css";
import {
  ColorSchemeScript,
  mantineHtmlProps,
} from "@mantine/core";
import React, { ReactNode } from "react";
import { Providers } from "./providers";

export const metadata = {
  title: "My Mantine app",
  description: "I have followed setup instructions carefully",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}


