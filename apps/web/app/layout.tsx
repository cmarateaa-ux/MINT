import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MINT | Solana Token Intelligence",
  description: "Solana token discovery, risk intelligence, and paper trading."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
