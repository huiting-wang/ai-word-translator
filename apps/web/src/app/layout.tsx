import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Word Translator",
  description: "Translate English words to Chinese with AI-powered insights and TTS"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
