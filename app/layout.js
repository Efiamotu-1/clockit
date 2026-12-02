import { Anton, Inter, Archivo, Permanent_Marker, Six_Caps } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-wide" });
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker" });
const caps = Six_Caps({ weight: "400", subsets: ["latin"], variable: "--font-caps" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Flytime Fest 2026 — We Own December",
  description: "Nigeria's premier indoor multi-day December music festival. December 22–24, 2026 at Eko Convention Centre, Lagos.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${wide.variable} ${marker.variable} ${caps.variable}`}>
      <body>
        <Preloader />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
