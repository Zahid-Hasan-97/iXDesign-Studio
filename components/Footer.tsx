'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  navigateToPage: (page: Page) => void;
}

export default function Footer({ navigateToPage }: FooterProps) {
  const navLinks = ['Projects', 'People', 'Service', 'Ideas', 'News', 'Careers', 'Contact'];
  const socialLinks = ['Instagram', 'LinkedIn', 'Vimeo', 'Pinterest'];

  return (
    <footer className="bg-[#151515] text-white pt-20 pb-12 px-6 md:px-12 mt-auto font-sans">
      <div className="max-w-[1600px] mx-auto flex flex-col">

        {/* Top Row: Logo & Navigation */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-8">
          <button onClick={() => navigateToPage('home')} className="hover:opacity-80 transition-opacity w-48 max-w-full text-left">
            <img className='w-full' src="/images/LOGO-WHITE.png" alt="iDX Studio" />
          </button>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs uppercase tracking-[0.15em] font-semibold text-gray-200">
            {navLinks.map((link) => {
              const pageName = link.toLowerCase() as Page;
              return (
                <button
                  key={link}
                  onClick={() => {
                    if (['projects', 'people', 'service', 'ideas', 'news', 'careers', 'contact'].includes(pageName)) {
                      navigateToPage(pageName);
                    }
                  }}
                  className="hover:text-white transition-colors"
                >
                  {link}
                </button>
              );
            })}
          </div>
        </div>

        {/* Middle Row: Contact Info & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">

          {/* Contact Col 1: Email */}
          <div>
            <h4 className="text-sm font-bold mb-2">Email Us</h4>
            <a href="mailto:iXDzn.Studio@gmail.com" className="text-gray-300 text-sm hover:text-white transition-colors">
              iXDzn.Studio@gmail.com
            </a>
          </div>

          {/* Contact Col 2: Phone */}
          <div>
            <h4 className="text-sm font-bold mb-2">Call Us</h4>
            <a href="tel:5735290127" className="text-gray-300 text-sm hover:text-white transition-colors">
              573 529 0127
            </a>
          </div>

          {/* Empty spacer column for larger screens to push newsletter right */}
          <div className="hidden lg:block"></div>

          {/* Newsletter & Socials */}
          <div className="flex flex-col items-start lg:items-start">
            <button className="bg-[#8c7335] hover:bg-[#735e29] text-white text-xs font-semibold tracking-[0.15em] uppercase py-3 px-6 mb-6 flex items-center gap-2 transition-colors">
              Sign up for our newsletter <ArrowRight size={14} />
            </button>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold tracking-[0.15em] uppercase text-gray-200">
              {socialLinks.map((social) => (
                <a key={social} href="#" className="hover:text-white transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end text-xs text-gray-400 pt-8 border-t border-gray-800 relative">

          {/* Left: Copyright */}
          <div className="md:col-span-1 order-2 md:order-1">
            <p className="mb-1">© {new Date().getFullYear()} iXDesign Studio. All rights reserved.</p>
            <button className="hover:text-white transition-colors">Privacy Policy</button>
          </div>

          {/* Center: Credits */}
          <div className="md:col-span-1 text-left md:text-center order-3 md:order-2">
            <p>built by Civilization</p>
          </div>

        </div>

      </div>
    </footer>
  );
}