import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { APP_KEYWORDS } from "@/constants/app";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Gedeon Kakira — Software Engineer",
    template: "%s | Gedeon Kakira",
  },
  // description:
  //   "Software engineer specializing in full-stack web development, modern JavaScript and TypeScript applications, and scalable digital products.",
  // keywords: APP_KEYWORDS,
  // authors: [
  //   {
  //     name: "Gedeon Kakira",
  //   },
  // ],
  // creator: "Gedeon Kakira",
  // metadataBase: new URL("https://yourdomain.com"),
  // openGraph: {
  //   type: "website",
  //   locale: "en_US",
  //   title: "Gedeon Kakira — Software Engineer",
  //   description:
  //     "Software engineer specializing in full-stack web development, modern JavaScript and TypeScript applications, and scalable digital products.",
  //   siteName: "Gedeon Kakira",
  // },
  // twitter: {
  //   card: "summary_large_image",
  //   title: "Gedeon Kakira — Software Engineer",
  //   description:
  //     "Software engineer specializing in full-stack web development, modern JavaScript and TypeScript applications, and scalable digital products.",
  // },
  // robots: {
  //   index: true,
  //   follow: true,
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
