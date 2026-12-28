import type { Metadata } from "next";
import "./actions.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Huddle Duck",
  description: "Find the Huddle Duck website.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="astra-hd">{children}</body>
    </html>
  );
}
