import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      background: string;
      surface: string;
      text: string;
      accent: string;
    };
    fonts: {
      main: string;
    };
    spacing: (factor: number) => string;
  }
}

export const theme = {
  colors: {
    primary: "#ff4081",
    secondary: "#03a9f4",
    background: "#1e1e2f",
    surface: "#2a2a40",
    text: "#ffffff",
    accent: "#ffd700",
  },
  fonts: {
    main: "'Press Start 2P', cursive", // style arcade
  },
  spacing: (factor: number) => `${factor * 8}px`,
};
