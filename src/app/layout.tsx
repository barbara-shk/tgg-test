'use client';

import { FormProvider } from '@/context/FormContext';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Subheader from '@/components/Subheader';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />
        <title>PCP Pal</title>
      </head>
      <body className="bg-gray-100 min-h-screen">
        <FormProvider>
          <div className="max-w-md mx-auto bg-white min-h-screen">
            <Header />
            <Subheader />
            {children}
            <Footer />
          </div>
        </FormProvider>
      </body>
    </html>
  );
}
