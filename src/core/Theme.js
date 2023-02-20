import { DefaultTheme } from "react-native-paper";

export const theme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: "rgb(252,136,32)",
    background: "rgba(24,21,21,1)",
    text: "rgb(255,255,255)",
    secondary: "#6f6e6e",
    error: "#f13a59",
  },
};
