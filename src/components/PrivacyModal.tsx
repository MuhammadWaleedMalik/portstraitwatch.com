"use client";

import React, { useEffect } from 'react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <div 
        className="bg-white w-full max-w-3xl flex flex-col shadow-xl"
        role="dialog"
        aria-modal="true"
      >
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Privacy settings</h2>
        </div>
        
        <div className="p-6 overflow-y-auto">
          <p className="text-gray-600 mb-4 text-base leading-relaxed">
            This site was built with ArcGIS Hub and uses anonymous tracking to improve performance and analyze site usage in accordance with Esri's Privacy Statement. Additional third-party tracking systems may monitor your usage of the site.
          </p>
          
          <div className="flex flex-col gap-3">
            <a 
              href="https://trust.arcgis.com/en/privacy/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#3399cc] hover:underline flex items-center gap-1.5 w-fit text-sm"
            >
              Esri privacy center
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
              </svg>
            </a>
            <a 
              href="https://doc.arcgis.com/en/hub/get-started/manage-privacy.htm" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#3399cc] hover:underline flex items-center gap-1.5 w-fit text-sm"
            >
              More information
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
              </svg>
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border-t border-gray-200">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm text-[#0070c0] border border-[#0070c0] hover:bg-[#f0f8ff] transition-colors"
          >
            Review settings
          </button>
          
          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm text-[#0070c0] border border-[#0070c0] hover:bg-[#f0f8ff] transition-colors"
            >
              Accept only necessary cookies
            </button>
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm text-white bg-[#0070c0] hover:bg-[#005a9c] transition-colors"
            >
              Accept all cookies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
