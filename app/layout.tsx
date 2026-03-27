import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'LexAssist AI - Your AI Legal Assistant',
  description: 'AI-powered legal assistant platform for generating legal documents, chat guidance, and templates.',
  keywords: ['AI legal assistant', 'legal document generator', 'Indian legal AI', 'rent agreement generator']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
