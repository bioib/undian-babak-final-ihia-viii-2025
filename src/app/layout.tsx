import type { Metadata } from 'next';
import { Roboto, Roboto_Mono } from 'next/font/google';
import './globals.css';

const robotoSans = Roboto({
  variable: '--font-roboto-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
});

const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'Undian Nomor Urut Finalis - IHIA VIII-2025',
  description:
    'Website undian nomor urut tampil presentasi finalis IHIA VIII-2025',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${robotoSans.variable} ${robotoMono.variable} antialiased min-h-screen flex items-center justify-center w-full`}
      >
        {children}
      </body>
    </html>
  );
}
