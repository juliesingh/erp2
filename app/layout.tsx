import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Aurenza Academy | Business Portal",
  description: "Aurenza Academy quotation, invoicing and vendor management portal"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
