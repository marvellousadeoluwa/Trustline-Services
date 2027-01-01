"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import * as RadixDialog from '@radix-ui/react-dialog';
import NavigationMenu from '@/components/ui/NavigationMenu';
import Dialog, { DialogContent, DialogTrigger } from '@/components/ui/Dialog';
import HrAuthModal from '@/components/hr/HrAuthModal';
import TrustlineLogo from '@/icon_1.png';

const navLinks: { href: string; label: string; external?: boolean }[] = [
  { href: '/', label: 'Home' },
  { href: '/#who-we-serve', label: 'Clients' },
  { href: '/#practice-areas', label: 'Services' },
  { href: '/recruitment', label: 'Recruitment' },
  { href: '/people-shield', label: 'People Shield' },
  { href: '/blog', label: 'Blog' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHrModalOpen, setIsHrModalOpen] = useState(false);
  const [hrModalTab, setHrModalTab] = useState<'signup' | 'login'>('signup');

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] transition-all duration-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main">
        <div className="flex items-center justify-between h-20 gap-3 sm:gap-4">
          {/* Logo & Brand Name */}
          <div className="flex-shrink-0 flex items-center min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
              aria-label="Trustline Professional Services Ltd - Home"
            >
              <Image
                src={TrustlineLogo}
                alt="Trustline Professional Services Ltd logo"
                width={40}
                height={40}
                className="h-9 w-9 sm:h-10 sm:w-10 object-contain flex-shrink-0"
                priority
              />
              <span className="text-base sm:text-lg xl:text-xl font-display font-bold text-trust-blue group-hover:text-brand-gold transition-colors tracking-tight truncate">
                <span className="hidden xl:inline">Trustline Professional Services Ltd</span>
                <span className="hidden sm:inline xl:hidden">Trustline Services</span>
                <span className="sm:hidden">Trustline</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links & Action Buttons */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7 flex-1 justify-end">
            <NavigationMenu links={navLinks} />
            <div className="flex items-center gap-3 border-l border-gray-200 pl-5 ml-1">
              <Link
                href="/login"
                className="text-xs sm:text-sm font-semibold text-trust-blue hover:text-brand-gold transition-colors"
              >
                Log In
              </Link>
              <button
                onClick={() => {
                  setHrModalTab('signup');
                  setIsHrModalOpen(true);
                }}
                className="px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-full bg-trust-blue text-white hover:bg-trust-blue/90 transition-all shadow-sm flex items-center gap-1.5"
              >
                <span>HR Center</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Trigger & Quick Login */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/login"
              className="px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-trust-blue hover:bg-slate-50 transition-colors"
            >
              Log In
            </Link>
            <Dialog open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <DialogTrigger asChild>
                <button
                  className="text-trust-blue p-2 rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </DialogTrigger>

              <DialogContent className="z-50 border border-slate-200/90">
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <Link
                      href="/"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-2.5"
                    >
                      <Image src={TrustlineLogo} alt="logo" width={32} height={32} className="h-8 w-8 object-contain" />
                      <span className="font-display font-bold text-trust-blue text-base">Trustline</span>
                    </Link>
                    <RadixDialog.Close asChild>
                      <button
                        aria-label="Close menu"
                        className="p-1 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </RadixDialog.Close>
                  </div>

                  <div className="space-y-1">
                    {navLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2.5 rounded-lg text-slate-800 font-medium hover:bg-slate-50 hover:text-trust-blue transition-colors text-sm"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center text-trust-blue font-semibold py-2.5 border border-slate-200 rounded-full text-sm hover:bg-slate-50 transition-colors"
                    >
                      Log In
                    </Link>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setHrModalTab('signup');
                        setIsHrModalOpen(true);
                      }}
                      className="block w-full text-center bg-trust-blue text-white font-semibold py-2.5 rounded-full shadow-sm text-sm hover:bg-trust-blue/90 transition-colors"
                    >
                      Register Company (HR Center)
                    </button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </nav>

      <HrAuthModal
        isOpen={isHrModalOpen}
        onClose={() => setIsHrModalOpen(false)}
        initialTab={hrModalTab}
      />
    </header>
  );
}
