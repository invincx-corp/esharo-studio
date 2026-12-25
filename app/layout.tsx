import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/theme-provider';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { CartProvider } from '@/components/providers/cart-provider';
import { LoadingProvider } from '@/components/providers/loading-provider';
import { Toaster as SonnerToaster } from 'sonner';
import { Suspense } from 'react';
import Loading from './loading';
import { AuthProvider } from '@/components/providers/auth-provider';
import { TooltipProvider } from '@radix-ui/react-tooltip';

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
});

export const metadata: Metadata = {
  title: 'Esharo - One Fit for All Seasons',
  description: 'Unisex hoodies and cargos, reimagined for the new generation of creators, dreamers, and rule-breakers.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${inter.variable} font-sans`}>
        <TooltipProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
          >
            <AuthProvider>
              <LoadingProvider>
                <CartProvider>
                  <div className="flex flex-col min-h-screen">
                    <Navbar />
                    <main className="flex-grow relative">
                      <Suspense fallback={<Loading />}>
                        {children}
                      </Suspense>
                    </main>
                    <Footer />
                  </div>
                  <SonnerToaster position="top-right" richColors closeButton />
                </CartProvider>
              </LoadingProvider>
            </AuthProvider>
          </ThemeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}