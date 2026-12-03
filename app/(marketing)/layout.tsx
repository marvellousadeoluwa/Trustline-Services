import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/sections/Footer';
import WhatsAppFloat from '@/components/ui/WhatsAppFloat';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
