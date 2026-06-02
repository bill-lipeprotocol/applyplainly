import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: 'ApplyPlainly',
  description: 'AI resume and cover letter rewriting for job applications.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
