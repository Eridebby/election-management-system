"use client";
import {
  Button,
  createTheme,
  PasswordInput,
  Select,
  Text,
} from "@mantine/core";
import { Inter } from "next/font/google";
// import { PiCaretDownBold } from "react-icons/pi"
// import VisibilityToggleIcon from "./components/shared/VisibilityToggleIcon"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const theme = createTheme({
  primaryColor: "green",
  primaryShade: 8,
  fontFamily: "Inter, sans-serif",
  colors: {
    green: [
      "#ecfbec",
      "#dcf3dc",
      "#b7e5b7",
      "#8fd78e",
      "#6ecb6c",
      "#58c457",
      "#4cc04b",
      "#3da93c",
      "#339633",
      "#258228",
    ],
  },
  components: {
    Button: Button.extend({
      defaultProps: {
        radius: "md",
        // styles: {
        //   loader: {
        //     scale: 2,
        //   },
        // },
      },
    }),
    Select: Select.extend({
      defaultProps: {
        // rightSection: <PiCaretDownBold size={20} />,
      },
    }),
    PasswordInput: PasswordInput.extend({
      defaultProps: {
        // visibilityToggleIcon: VisibilityToggleIcon,
      },
    }),
    Text: Text.extend({
      defaultProps: {
        fz: "inherit",
      },
    }),
  },
});
