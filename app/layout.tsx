import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Baribaba — Immersive Onboarding UI Template',
  description:
    'Immersive scene-based onboarding UI template for Baribaba proptech marketplace across Buyer/Tenant, Owner/Landlord, and Builder/Developer journeys.',
  openGraph: {
    title: 'Baribaba — Immersive Onboarding UI Template',
    description:
      'Immersive scene-based onboarding UI template for Baribaba proptech marketplace across Buyer/Tenant, Owner/Landlord, and Builder/Developer journeys.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Baribaba — Immersive Onboarding UI Template',
    description:
      'Immersive scene-based onboarding UI template for Baribaba proptech marketplace across Buyer/Tenant, Owner/Landlord, and Builder/Developer journeys.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body suppressHydrationWarning className="bg-white text-[#111111] antialiased">
        {children}
      </body>
    </html>
  );
}
