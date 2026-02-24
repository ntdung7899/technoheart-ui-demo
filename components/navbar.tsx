'use client';

import React, { useState } from 'react';
import * as motion from 'motion/react-client';
import { Menu, X, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const navLinks = [
  { name: 'Giới thiệu', href: '/#about' },
  { 
    name: 'Sản phẩm', 
    href: '/products',
    dropdown: [
      { name: 'Thực phẩm bảo vệ sức khoẻ', href: '/products?category=health' },
      { name: 'Chăm sóc cá nhân', href: '/products?category=personal-care' },
      { name: 'Thiết bị điện tử', href: '/products?category=electronics' },
    ]
  },
  { name: 'Công nghệ', href: '/#technology' },
  { name: 'Tầm nhìn', href: '/#vision' },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 bg-[#060B19]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="https://technoheartg9.com/uploads/logo/logo-techno-web.png" alt="Logo" width={150} height={40} className="object-contain" referrerPolicy="no-referrer" />
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative group"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-yellow-400 transition-colors flex items-center gap-1 py-8"
              >
                {link.name}
                {link.dropdown && <ChevronDown className="w-4 h-4" />}
              </Link>
              
              {link.dropdown && activeDropdown === link.name && (
                <div className="absolute top-full left-0 w-64 bg-[#0a1128] border border-slate-800 rounded-xl shadow-2xl py-2 overflow-hidden">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-yellow-400 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors flex items-center gap-2">
            Hợp tác với chúng tôi
          </button>
        </div>

        <button 
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-[#060B19] border-b border-slate-800/50 p-6 flex flex-col gap-4 shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto"
        >
          {navLinks.map((link) => (
            <div key={link.name}>
              <div className="flex items-center justify-between">
                <Link 
                  href={link.href}
                  className="text-lg font-medium text-slate-300 hover:text-yellow-400 transition-colors"
                  onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
                {link.dropdown && (
                  <button 
                    onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                    className="p-2 text-slate-400"
                  >
                    <ChevronDown className={`w-5 h-5 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>
              {link.dropdown && activeDropdown === link.name && (
                <div className="mt-2 ml-4 flex flex-col gap-3 border-l border-slate-800 pl-4">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-base text-slate-400 hover:text-yellow-400 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button className="bg-yellow-400 text-slate-950 px-5 py-3 rounded-xl text-base font-semibold mt-4">
            Hợp tác với chúng tôi
          </button>
        </motion.div>
      )}
    </nav>
  );
}
