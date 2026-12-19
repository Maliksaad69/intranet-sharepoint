import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'B&E Home Care | Employee Resource Center',
  description: 'B&E Home Care internal employee resource center, application directory, onboarding centers, and admin panel.'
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
