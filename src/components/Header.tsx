'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const closeDropdown = () => setActiveDropdown(null);

  const aboutLinks = [
    { name: 'PROJECT', href: '/about-us/project' },
    { name: 'TEAM', href: '/about-us/team' },
    { name: 'FAQs', href: '/about-us/faqs' },
    { name: 'CONTACT US', href: '/about-us/contact' },
  ];

  const featuredLinks = [
    { name: 'VIDEOS, PRESENTATIONS & BLOGS', href: '/featured/videos' },
    { name: 'PRESS ARTICLES', href: '/featured/press' },
    { name: 'ANALYTICAL REPORTS', href: '/featured/reports' },
    { name: 'AWARDS', href: '/featured/awards' },
  ];

  return (
    <header className="bg-[#0b1d35] text-white w-full sticky top-0 z-50 shadow-md">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <Link href="/" className="flex items-center gap-3">
            <div className="text-3xl font-bold tracking-widest">
              <span>PORT</span>
              <span className="text-[#009ee3]">STRAITWATCH</span>
            </div>
          </Link>
          
          <div className="h-12 w-[1px] bg-gray-400 hidden sm:block"></div>
          
          <div className="hidden sm:flex flex-col text-[10px] tracking-wider font-semibold">
            <span className="text-white">A PARTNERSHIP WITH</span>
            <span className="text-[#009ee3]">OXFORD UNIVERSITY</span>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="flex flex-col gap-4 w-full md:w-auto" ref={dropdownRef}>
          {/* Top Row Links */}
          <nav className="flex flex-wrap items-center md:justify-end gap-3 sm:gap-6 text-xs font-semibold tracking-wider">
            {/* About Us Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('about')}
                className="hover:text-[#009ee3] transition-colors flex items-center gap-1 uppercase"
              >
                ABOUT US <span className={`transition-transform duration-200 ${activeDropdown === 'about' ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {activeDropdown === 'about' && (
                <div className="absolute left-0 mt-2 w-56 bg-[#0b1d35] border border-gray-700 shadow-xl rounded-md overflow-hidden z-50">
                  {aboutLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={closeDropdown}
                      className="block px-4 py-3 hover:bg-[#1a365d] hover:text-[#009ee3] transition-colors border-b border-gray-700 last:border-0"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <span className="text-gray-500 hidden sm:inline">|</span>

            {/* Featured Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('featured')}
                className="hover:text-[#009ee3] transition-colors flex items-center gap-1 uppercase"
              >
                FEATURED <span className={`transition-transform duration-200 ${activeDropdown === 'featured' ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {activeDropdown === 'featured' && (
                <div className="absolute left-0 mt-2 w-64 bg-[#0b1d35] border border-gray-700 shadow-xl rounded-md overflow-hidden z-50">
                  {featuredLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={closeDropdown}
                      className="block px-4 py-3 hover:bg-[#1a365d] hover:text-[#009ee3] transition-colors border-b border-gray-700 last:border-0"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <span className="text-gray-500 hidden sm:inline">|</span>
            <Link href="/sign-up-for-alerts" className="hover:text-[#009ee3] transition-colors">SIGN UP FOR ALERTS</Link>
            <span className="text-gray-500 hidden sm:inline">|</span>
            <Link href="/access-data" className="hover:text-[#009ee3] transition-colors">ACCESS DATA</Link>
            <span className="text-gray-500 hidden sm:inline">|</span>
            <Link href="/imf" className="hover:text-[#009ee3] transition-colors">IMF</Link>
            
            <span className="text-gray-500 hidden sm:inline">|</span>
            <div className="flex gap-4 ml-2 items-center">
              {user ? (
                <>
                  <span className="text-[#009ee3] font-bold uppercase tracking-widest">{user.name}</span>
                  {user.role === 'admin' && (
                    <Link href="/admin/dashboard" className="text-xs text-gray-400 hover:text-white transition-colors">DASHBOARD</Link>
                  )}
                  <button 
                    onClick={logout}
                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white text-[10px] font-bold transition-colors uppercase"
                  >
                    LOGOUT
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => { closeDropdown(); router.push('/login'); }}
                    className="hover:text-[#009ee3] transition-colors font-bold text-[#009ee3] cursor-pointer relative z-[60]"
                  >
                    LOGIN
                  </button>
                  <button 
                    onClick={() => { closeDropdown(); router.push('/signup'); }}
                    className="bg-[#009ee3] hover:bg-[#008bc7] px-3 py-1 rounded text-white transition-colors cursor-pointer relative z-[60]"
                  >
                    SIGN UP
                  </button>
                </>
              )}
            </div>
          </nav>

          {/* Bottom Row Links */}
          <nav className="flex flex-wrap items-center md:justify-end gap-4 sm:gap-6 text-[11px] sm:text-sm font-bold text-[#009ee3]">
            <Link href="/port-monitor" className="hover:text-white transition-colors text-right">
              PORT<br />MONITOR
            </Link>
            <Link href="/economy-monitor" className="hover:text-white transition-colors text-right">
              ECONOMY<br />MONITOR
            </Link>
            <Link href="/trade-nowcast" className="hover:text-white transition-colors text-right">
              TRADE<br />NOWCAST
            </Link>
            <Link href="/recent-disruptions" className="hover:text-white transition-colors text-right">
              RECENT<br />DISRUPTIONS
            </Link>
            <Link href="/spillover-simulator" className="hover:text-white transition-colors text-right">
              SPILLOVER<br />SIMULATOR
            </Link>
            <Link href="/climate-scenarios" className="hover:text-white transition-colors text-right">
              CLIMATE<br />SCENARIOS
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

