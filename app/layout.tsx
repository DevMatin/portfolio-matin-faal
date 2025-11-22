import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matin Faal - Developer & Designer Portfolio",
  description: "Portfolio von Matin Faal - Developer und Designer mit Fokus auf moderne Web-Technologien und beeindruckende User Experiences",
  keywords: ["Matin Faal", "Portfolio", "Web Developer", "Designer", "Next.js", "React"],
  authors: [{ name: "Matin Faal" }],
  openGraph: {
    title: "Matin Faal - Developer & Designer",
    description: "Portfolio showcasing modern web development and design work",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
