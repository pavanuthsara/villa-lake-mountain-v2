/** @type {import('tailwindcss').Config} */

// Design tokens for the whole site. Colours come from the house itself:
// limewashed walls, the lake at dusk, the green roof and the teak joinery.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F7F5", // page background
        surface: "#FFFFFF", // cards, menus, inputs
        mist: "#E5ECE8", // quiet fills
        line: "#D2DCD7", // hairlines
        ink: "#10211E", // headings, body on light
        muted: "#4D605B", // secondary text on light
        lagoon: {
          DEFAULT: "#0D3F3B", // dark sections
          deep: "#082B28", // footer
          line: "#2A5B56", // hairlines on dark
        },
        roof: {
          DEFAULT: "#0A756B", // primary action
          dark: "#085E56", // primary hover
          light: "#8FD6CA", // accents on dark
        },
        foam: "#C6DBD5", // secondary text on dark
        teak: "#A8541F", // ratings and small marks
        danger: "#A32A1C",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(2.625rem, 1.5rem + 4.6vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.025em" }],
        title: ["clamp(2.125rem, 1.5rem + 2.5vw, 3.75rem)", { lineHeight: "1.04", letterSpacing: "-0.02em" }],
        heading: ["clamp(1.5rem, 1.3rem + 0.8vw, 2rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        subheading: ["1.1875rem", { lineHeight: "1.35", letterSpacing: "-0.01em" }],
        lead: ["clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)", { lineHeight: "1.55" }],
      },
      spacing: {
        gutter: "clamp(1.25rem, 5vw, 4rem)",
        section: "clamp(5rem, 10vw, 9rem)",
        header: "4.5rem",
      },
      maxWidth: { page: "84rem" },
      borderRadius: { control: "8px", photo: "12px", panel: "16px" },
      boxShadow: {
        raised: "0 1px 2px rgb(16 33 30 / 0.06), 0 8px 24px -8px rgb(16 33 30 / 0.12)",
        float: "0 2px 6px rgb(16 33 30 / 0.06), 0 24px 56px -16px rgb(16 33 30 / 0.28)",
      },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
