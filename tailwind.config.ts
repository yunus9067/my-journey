import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)", surface: "var(--surface)", ink: "var(--ink)",
        muted: "var(--muted)", line: "var(--line)", sage: "var(--sage)",
        peach: "var(--peach)", lavender: "var(--lavender)", butter: "var(--butter)",
      },
    },
  },
  plugins: [],
};
export default config;
