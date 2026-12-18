export const colors = {
  primary: "#2563EB", // Buttons, links, active navigation
  navy: "#0F172A", // Headings, important text
  surface: "#EFF6FF", // Background sections
  white: "#FFFFFF", // Main background, cards
  accent: "#F97316", // Highlights, badges, CTA accents
  muted: "#64748B", // Paragraphs, secondary text
  border: "#E2E8F0", // Card borders, dividers
} as const;

export type ColorName = keyof typeof colors;
