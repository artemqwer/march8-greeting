import type { Metadata } from "next";
import { Caveat, Montserrat } from "next/font/google";
import "./globals.css";

const sans = Montserrat({ subsets: ["cyrillic", "latin"], variable: "--font-sans" });
const cursive = Caveat({ subsets: ["cyrillic", "latin"], variable: "--font-cursive" });

export const metadata: Metadata = {
  title: "Зі святом 8 березня! 🌸",
  description: "Особливе привітання для неймовірної дівчини",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <body className={`${sans.variable} ${cursive.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
