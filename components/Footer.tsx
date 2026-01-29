import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-900/50 mt-20 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-6">
        <div className="text-center space-y-2">
            <p className="text-gray-600 text-xs">
                This app is supported by ads to keep the basic version free for everyone.<br/>
                We respect your experience; ads are designed to be non-intrusive. Upgrading supports our development and removes all advertising.
            </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-6">
            <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} ViralSEO AI. All rights reserved.
            </div>
            
            <div className="flex gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            </div>
        </div>
      </div>
    </footer>
  );
};