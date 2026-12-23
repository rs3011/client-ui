import type { Metadata } from 'next';
import './globals.css';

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
    <html lang="en">
      <body suppressHydrationWarning className="bg-white text-[#111111] antialiased">
        {children}
      </body>
    </html>
  );
}
