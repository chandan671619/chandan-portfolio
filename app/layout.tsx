import type { Metadata } from "next";
import { Outfit , Ovo } from "next/font/google";
import "./globals.css";

const geistSans = Outfit({
  subsets: ["latin"],weight: ["400", "500", "600", "700"],
});

const ovo = Ovo({
  subsets: ["latin"],weight: ["400"],
})

export const metadata: Metadata = {
  title: "Chandan-Portfolio",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.className} ${ovo.className}  scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
