import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ibrahima fall",
  description: "Randonneur à ses heures perdues",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header style={{backgroundColor : "tomato", padding : "1rem"}}>
          HEADER
        </header>
        <main style={{padding : "1rem"}}>
            {children}
        </main>
        <footer style={{backgroundColor : "green", padding : "1rem"}}>
          FOOTER
        </footer>
      </body>
    </html>
  );
}
