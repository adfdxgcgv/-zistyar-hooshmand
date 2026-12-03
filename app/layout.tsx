
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'زیست‌یار هوشمند',
  description: 'دستیار هوشمند یادگیری زیست‌شناسی',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
