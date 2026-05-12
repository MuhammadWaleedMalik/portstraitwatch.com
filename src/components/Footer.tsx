"use client";

import React, { useState } from 'react';
import ExploreFeedsModal from './ExploreFeedsModal';
import PrivacyModal from './PrivacyModal';

export default function Footer() {
  const [isExploreFeedsOpen, setIsExploreFeedsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#f0f0f0] border-t border-gray-200 py-4 w-full mt-auto">
        <div className="max-w-[1400px] mx-auto px-6 flex justify-end items-center gap-8">
          <button 
            onClick={() => setIsExploreFeedsOpen(true)}
            className="text-[#4b5563] hover:text-black transition-colors text-sm font-medium"
          >
            Explore Feeds
          </button>
          <button 
            onClick={() => setIsPrivacyOpen(true)}
            className="text-[#4b5563] hover:text-black transition-colors text-sm font-medium"
          >
            Manage Privacy
          </button>
        </div>
      </footer>
      
      <ExploreFeedsModal 
        isOpen={isExploreFeedsOpen} 
        onClose={() => setIsExploreFeedsOpen(false)} 
      />
      <PrivacyModal 
        isOpen={isPrivacyOpen} 
        onClose={() => setIsPrivacyOpen(false)} 
      />
    </>
  );
}
