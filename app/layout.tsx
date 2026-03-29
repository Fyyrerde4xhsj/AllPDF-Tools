import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { FileText, Menu, ChevronDown } from 'lucide-react';
import ScrollToTop from '@/components/ScrollToTop';
import PageTransition from '@/components/PageTransition';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'AllPDF Tools - Free Online PDF Editor & Converter',
  description: 'Merge, compress, convert, and edit PDF files online for free. Fast, secure, and easy to use.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans" suppressHydrationWarning>
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Link href="/" className="flex items-center gap-2 text-purple-700 hover:text-purple-800 transition-colors">
                  <FileText className="h-8 w-8" />
                  <span className="font-bold text-xl tracking-tight">AllPDF Tools</span>
                </Link>
              </div>
              <nav className="hidden md:flex space-x-8">
                <Link href="/" className="text-slate-600 hover:text-purple-700 font-medium transition-colors">Home</Link>
                <Link href="/merge-pdf-online" className="text-slate-600 hover:text-purple-700 font-medium transition-colors">Merge PDF</Link>
                <Link href="/compress-pdf-online-free" className="text-slate-600 hover:text-purple-700 font-medium transition-colors">Compress PDF</Link>
                <div className="relative group">
                  <button className="flex items-center text-slate-600 hover:text-purple-700 font-medium transition-colors">
                    All PDF Tools <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-md shadow-lg border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-1 gap-1 p-2">
                    <Link href="/merge-pdf-online" className="block px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md">Merge PDF</Link>
                    <Link href="/compress-pdf-online-free" className="block px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md">Compress PDF</Link>
                    <Link href="/pdf-to-jpg" className="block px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md">PDF to JPG</Link>
                    <Link href="/jpg-to-pdf" className="block px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md">JPG to PDF</Link>
                    <Link href="/word-to-pdf" className="block px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md">Word to PDF</Link>
                    <Link href="/protect-pdf" className="block px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md">Protect PDF</Link>
                    <Link href="/unlock-pdf" className="block px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md">Unlock PDF</Link>
                    <Link href="/rotate-pdf" className="block px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md">Rotate PDF</Link>
                  </div>
                </div>
              </nav>
              <div className="md:hidden flex items-center">
                <button className="text-slate-500 hover:text-purple-700">
                  <Menu className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="w-full bg-slate-100 py-4 border-b border-slate-200">
          <div className="max-w-4xl mx-auto h-24 ad-placeholder rounded-md">
            Top Header Ad Banner (728x90)
          </div>
        </div>

        <main className="flex-grow">
          <PageTransition>
            {children}
          </PageTransition>
        </main>

        <footer className="bg-slate-900 text-slate-300 py-12 mt-16 pb-24 md:pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <Link href="/" className="flex items-center gap-2 text-white mb-4">
                  <FileText className="h-6 w-6" />
                  <span className="font-bold text-lg">AllPDF Tools</span>
                </Link>
                <p className="text-sm text-slate-400 max-w-sm mb-4">
                  Your one-stop solution for all PDF tasks. Merge, compress, convert, and edit PDFs online for free. No installation required.
                </p>
                <p className="text-xs text-slate-500">
                  Files are securely processed and automatically deleted after 1 hour.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Popular Tools</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/merge-pdf-online" className="hover:text-white transition-colors">Merge PDF</Link></li>
                  <li><Link href="/compress-pdf-online-free" className="hover:text-white transition-colors">Compress PDF</Link></li>
                  <li><Link href="/pdf-to-jpg" className="hover:text-white transition-colors">PDF to JPG</Link></li>
                  <li><Link href="/jpg-to-pdf" className="hover:text-white transition-colors">JPG to PDF</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
                  <li><Link href="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-slate-500">© {new Date().getFullYear()} AllPDF Tools. All rights reserved.</p>
            </div>
          </div>
        </footer>
        
        <ScrollToTop />
        
        {/* Mobile Sticky Ad */}
        <div className="md:hidden fixed bottom-0 w-full h-16 ad-placeholder z-40 bg-white border-t border-slate-200">
          Mobile Sticky Ad (320x50)
        </div>
      </body>
    </html>
  );
}
