import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "王国东 · 硅基大宗 | 关键矿产跨境供应链与产业研究",
  description: "深耕大宗商品矿产二十余载，构建涵盖国际贸易货物流转、金融结算风控与实体矿冶综合运营的复合壁垒。坚持第一性原理与数据建模，赋能关键矿产物理供应链的系统性升级。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#F8F6F1] text-[#181A1F]" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
