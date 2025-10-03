import "@mantine/core/styles.css";
import "./styles/globals.css";
import { ColorSchemeScript } from "@mantine/core";
import React, { ReactNode } from "react";
import { Providers } from "./providers";

// Do NOT spread non-static mantineHtmlProps—this often causes hydration mismatch

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
