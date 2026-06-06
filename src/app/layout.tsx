import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wujiajun-portfolio.edgeone.app"),
  title: {
    default: "吴佳俊 | 运营求职作品集",
    template: "%s | 吴佳俊",
  },
  description:
    "吴佳俊的个人求职网站，聚焦内容运营、用户运营与电商运营，展示真实项目经历与增长成果。",
  keywords: ["吴佳俊", "运营实习生", "内容运营", "用户运营", "电商运营", "求职作品集"],
  authors: [{ name: "吴佳俊" }],
  creator: "吴佳俊",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    title: "吴佳俊 | 把用户洞察变成增长结果",
    description: "内容、用户与电商运营求职作品集。",
    siteName: "吴佳俊个人求职网站",
  },
  twitter: {
    card: "summary_large_image",
    title: "吴佳俊 | 运营求职作品集",
    description: "把用户洞察变成增长结果。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
