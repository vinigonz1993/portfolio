const shared = {
  spacing: {
    xs: "0.5rem",
    sm: "1rem",
    md: "2rem",
    lg: "4rem",
    xl: "6rem",
  },

  radius: {
    sm: "8px",
    md: "12px",
    lg: "20px",
  },

  maxWidth: "1160px",
};

export const lightTheme = {
  mode: "light" as "light" | "dark",
  colors: {
    background: "#f6f8f6",
    backgroundAlt: "#ecf1ee",
    surface: "#ffffff",
    primary: "#147d70",
    primaryDark: "#0d4f47",
    primarySoft: "#e1f0ec",
    onPrimary: "#ffffff",
    text: "#13201d",
    textSecondary: "#556862",
    border: "#dbe5df",
    accent: "#cba75c",
    navBackground: "rgba(246, 248, 246, 0.82)",
    gradient: "linear-gradient(135deg, #147d70 0%, #0d4f47 100%)",
  },
  shadows: {
    card: "0 1px 2px rgba(19, 32, 29, 0.04), 0 12px 32px rgba(19, 32, 29, 0.05)",
    cardHover: "0 2px 4px rgba(19, 32, 29, 0.05), 0 22px 48px rgba(19, 32, 29, 0.11)",
    glow: "0 24px 60px rgba(13, 79, 71, 0.25)",
  },
  ...shared,
};

export const darkTheme: typeof lightTheme = {
  mode: "dark",
  colors: {
    background: "#0b1311",
    backgroundAlt: "#0f1917",
    surface: "#131f1c",
    primary: "#3fc9b0",
    primaryDark: "#7be0cd",
    primarySoft: "#14302b",
    onPrimary: "#04201b",
    text: "#eaf2ef",
    textSecondary: "#9db1ab",
    border: "#21342f",
    accent: "#d9b45f",
    navBackground: "rgba(11, 19, 17, 0.82)",
    gradient: "linear-gradient(135deg, #1b6f63 0%, #0e3b35 100%)",
  },
  shadows: {
    card: "0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 32px rgba(0, 0, 0, 0.25)",
    cardHover: "0 2px 4px rgba(0, 0, 0, 0.35), 0 22px 48px rgba(0, 0, 0, 0.45)",
    glow: "0 24px 60px rgba(63, 201, 176, 0.18)",
  },
  ...shared,
};

export type ThemeMode = "light" | "dark";

export default lightTheme;
