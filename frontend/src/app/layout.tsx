import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "천사주",
  description: "당신의 운명을 이야기하다",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

