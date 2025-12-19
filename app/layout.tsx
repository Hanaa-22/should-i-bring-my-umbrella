import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Should I Bring My Umbrella?',
  description: 'Learn AI with Rio and Dr. Neuron!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-['var(--font-undertale)'] bg-white"> 
        {children}
      </body>
    </html>
  );
}