import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campus Wall",
  description: "A nostalgic campus social wall.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-brand-bg font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
