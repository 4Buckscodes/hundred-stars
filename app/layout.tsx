import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hundred Stars | Transform Your Space",
  description: "Premium PVC wall and ceiling panels. Walls that breathe elegance. Ceilings that command attention. Proudly made in Nigeria.",
  metadataBase: new URL("https://hundred-stars.vercel.app"),
  openGraph: {
    title: "Hundred Stars — Transform Your Space",
    description: "Premium PVC panels for beautiful, lasting spaces.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}