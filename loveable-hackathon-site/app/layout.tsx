import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "האקתון Loveable – אוניברסיטה",
  description: "האקתון בין-מחלקתי: מדעי המידע/בינה מלאכותית יישומית וניהול",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
