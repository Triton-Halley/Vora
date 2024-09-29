import type { Metadata } from 'next'
import './globals.css'
import React from "react";
import Footer from '@/components/footer/Footer';
import Providers from './providers';


export const metadata: Metadata = {
  title: 'بیمارستان المهدی',
  description: 'بیمارستان فوق تخصصی المهدی',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa">
      <body >
        <Providers>
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
