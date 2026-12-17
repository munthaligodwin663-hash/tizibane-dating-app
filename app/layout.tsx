import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tizibane Love - Dating in Zambia",
  description: "Find real love in Zambia. Tizibane Love - Meet singles near you in Lusaka and across Zambia.",
  verification: {
    google: "cli8ewWijCla5om6qcS6wGbhSLnmnVjjqtiJXv9EybI",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
