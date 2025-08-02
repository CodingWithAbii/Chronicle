import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import PortfolioLink from '@/components/portfolio-link';
import GithubLink from '@/components/github-link';

export const metadata: Metadata = {
  title: 'Chronicle',
  description: 'Your digital journal for thoughts and memories.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;1,7..72,400&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <PortfolioLink />
        <GithubLink />
        <Toaster />
      </body>
    </html>
  );
}
