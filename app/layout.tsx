import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hindi Moral Stories - YouTube Channel Domination",
  description: "Complete toolkit to dominate YouTube with Hindi moral stories for sleep",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
