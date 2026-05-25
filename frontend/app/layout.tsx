import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VGMS - Visitor & Gate Pass Management',
  description: 'Secure institutional access management system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}