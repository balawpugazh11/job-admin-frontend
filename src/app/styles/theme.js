import { createTheme } from "@mantine/core";

export const theme = createTheme({
  colors: {
    brand: [
      "#00AAFF",
      "#34bfff",
      "#8B5CF6",
      "#7C3AED",
      "#A855F7",
      "#8854F7",
      "#933FFE",
      "#FEFEFD",
      "#F1F1F1",
      "#CFCFCC",
    ],
    gray: [
      "#F8F8F8",
      "#E2E8F0",
      "#CFCFCC",
      "#A0A0A0",
      "#949494",
      "#7F7F7F",
      "#5A5A5A",
      "#303030",
      "#222222",
      "#000000",
    ],
    blue: ["#00AAFF", "#E3F0FF"],
    purple: ["#8B5CF6", "#7C3AED"],
    shadow: ["rgba(211,211,211,0.15)"],
  },
  primaryColor: "brand",
  fontFamily: "'Inter', 'Montserrat', sans-serif",
  fontSizes: { xs: 12, sm: 14, md: 16, lg: 18, xl: 22 },
  radius: { sm: 8, md: 12, lg: 16, xl: 24 },
  headings: {
    fontFamily: "'Montserrat', 'Inter', sans-serif",
    sizes: {
      h1: { fontSize: 36, fontWeight: 700 },
      h2: { fontSize: 28, fontWeight: 700 },
      h3: { fontSize: 22, fontWeight: 700 },
    },
  },
  spacing: { sm: 8, md: 16, lg: 32, xl: 48 },
});
