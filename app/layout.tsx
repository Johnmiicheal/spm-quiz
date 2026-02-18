import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SPM Quiz",
  description: "Software Project Management quiz app for ISYS 40261",
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    title: "SPM Quiz",
    description: "Software Project Management quiz app for ISYS 40261",
    images: [
      {
        url: "/og.png",
        width: 1602,
        height: 938,
        type: "image/png",
      },
    ],
  },
};
  
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased`}>
        <Analytics />
        {children}
      </body>
    </html>
  );
}
