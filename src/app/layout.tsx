import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import InlineScript from "./components/global/InlineScript";
import IntroScreen from "./components/global/IntroScreen";
import ViewCounter from "./components/global/ViewCounter";
import { siteUrl } from "./lib/metadata";
import { themeScript } from "./lib/theme";
import "./globals.css";

const franklin = Libre_Franklin({
  variable: "--font-franklin",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: {
    default: "Iftech Solusindo",
    template: "%s | Iftech Solusindo",
  },
  description:
    "IFTECH SOLUSINDO - Solusi teknologi dan pengembangan perangkat lunak untuk kebutuhan bisnis Anda.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${franklin.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="flex min-h-full flex-col">
        <IntroScreen />
        {children}
        <ViewCounter />
      </body>
    </html>
  );
}
