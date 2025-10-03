// src/pages/_app.tsx
import { MantineProvider } from "@mantine/core";
import { theme } from "../styles/theme"; // adjust path if needed

export default function App({ Component, pageProps }) {
  return (
    <MantineProvider theme={theme}>
      <Component {...pageProps} />
    </MantineProvider>
  );
}
