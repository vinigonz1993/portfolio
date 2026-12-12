import "styled-components";
import type { lightTheme } from "./theme";

declare module "styled-components" {
  export interface DefaultTheme extends Omit<typeof lightTheme, "mode"> {
    mode: "light" | "dark";
  }
}
