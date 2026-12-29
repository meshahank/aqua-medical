import type { Metadata } from "next";
import { Italiana, Karla } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const italiana = Italiana({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-italiana",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-karla",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Stillwater House — Lakeside Retreat, Est. 1926",
    template: "%s · Stillwater House",
  },
  description:
    "A quiet lakeside house from 1926, restored in 2019: twelve rooms and suites, wood-fired dining in the glasshouse, and a spa built into the hillside. A design demonstration — nothing is booked or sent.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${italiana.variable} ${karla.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
