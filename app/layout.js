import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const head = Fraunces({ subsets: ["latin"], variable: "--font-head", weight: ["600", "700", "800"] });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Sunlight Ink Publisher | Educational Books & School Solutions",
  description: "Quality curriculum books, assessment, teacher training and digital learning for schools.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
