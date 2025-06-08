"use client"

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';


const NavigationBar = () => {
  const pathname = usePathname()
  
  const isActiveLink = (path: string) => {
    return pathname === path ? "text-brand-green" : "text-gray-300 hover:text-brand-green";
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-brand-green/20">
      <div className="container mx-auto flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-3xl font-bold">
            <span className="text-brand-purple">EP</span>
            <span className="text-brand-green">G</span>
          </div>
        </Link>
        
        <div className="hidden md:flex items-center space-x-4">
          <Link href="/stock-market" className={`nav-link ${isActiveLink('/stock-market')}`}>Live Market</Link>
          <Link href="/unlisted-shares" className={`nav-link ${isActiveLink('/unlisted-shares')}`}>Unlisted Shares</Link>
          <Link href="/about" className={`nav-link ${isActiveLink('/about')}`}>About</Link>
          <Link href="/features" className={`nav-link ${isActiveLink('/features')}`}>Features</Link>
          <Link href="/blogs" className={`nav-link ${isActiveLink('/blogs')}`}>Blogs</Link>
          <Link href="/news" className={`nav-link ${isActiveLink('/news')}`}>News</Link>
          <Link href="/faq" className={`nav-link ${isActiveLink('/faq')}`}>FAQ</Link>
          <Link href="/channel-partner" className={`nav-link ${isActiveLink('/channel-partner')}`}>Channel Partner</Link>
          <Link href="/contact-us" className={`nav-link ${isActiveLink('/contact-us')}`}>Contact Us</Link>
        </div>
        
        <Button className="rounded-full px-8 py-2 bg-brand-green hover:bg-brand-lightgreen text-white">
          LOGIN
        </Button>
      </div>
    </nav>
  );
};

export default  NavigationBar;