import type { Metadata } from "next";
import { Ballet, Delius } from "next/font/google";
import "./globals.css";

const ballet = Ballet({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ballet",
});

const delius = Delius({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-delius",
});

export const metadata: Metadata = {
  title: "Christmas Clicker Game",
  description: "A jolly Christmas clicker game!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ballet.variable} ${delius.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
