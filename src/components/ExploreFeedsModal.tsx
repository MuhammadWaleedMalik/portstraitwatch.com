"use client";

import React, { useEffect } from 'react';

interface ExploreFeedsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const feeds = [
  {
    name: 'RSS',
    url: 'https://portwatch.imf.org/api/feed/rss/2.0',
  },
  {
    name: 'DCAT US 1.1',
    url: 'https://portwatch.imf.org/api/feed/dcat-us/1.1.json',
  },
  {
    name: 'DCAT AP 2.1.1',
    url: 'https://portwatch.imf.org/api/feed/dcat-ap/2.1.1.json',
  },
  {
    name: 'DCAT AP 3.0.0',
    url: 'https://portwatch.imf.org/api/feed/dcat-ap/3.0.0.json',
  },
  {
    name: 'OGC API - Records',
    url: 'https://portwatch.imf.org/api/search/v1',
  },
];

export default function ExploreFeedsModal({ isOpen, onClose }: ExploreFeedsModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div 
        className="bg-white w-full max-w-3xl flex flex-col shadow-xl"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-800">Explore Feeds</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[80vh]">
          <div className="flex flex-col gap-6">
            {feeds.map((feed, index) => (
              <div key={index} className="flex flex-col gap-2">
                <label className="text-sm text-gray-700">{feed.name}</label>
                <div className="flex items-center gap-4">
                  <div className="flex flex-1 items-stretch border border-gray-300">
                    <input 
                      type="text" 
                      readOnly 
                      value={feed.url}
                      className="flex-1 px-3 py-2 text-sm text-gray-800 focus:outline-none"
                    />
                    <button 
                      className="bg-[#0070c0] w-10 flex items-center justify-center hover:bg-[#005a9c] transition-colors"
                      title="Copy to clipboard"
                      onClick={() => navigator.clipboard.writeText(feed.url)}
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                      </svg>
                    </button>
                  </div>
                  <a 
                    href={feed.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-[#3399cc] text-[#3399cc] hover:bg-[#f0f8ff] transition-colors text-sm font-medium"
                  >
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
