import type { Metadata } from "next";
import {Poppins} from "next/font/google";
import "./globals.css";
import {LoadingProvider} from "@/context/LoadingContext";
import NavbarHandler from "@/app/NavbarHandler";
import FooterHandler from "@/app/FooterHandler";

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-poppins',
    display: 'swap',
});

export const metadata: Metadata = {
  title: "Ma Nodath MalPetha",
  description: "A platform for sharing and discovering folk tales and stories from around the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={poppins.variable}
      >
      <LoadingProvider>
          <NavbarHandler/>
          {children}
          <FooterHandler/>
      </LoadingProvider>
      </body>
    </html>
  );
}


