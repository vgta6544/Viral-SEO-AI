import React from 'react';

interface NativeAdPlaceholderProps {
  variant?: 'small' | 'medium';
}

export const NativeAdPlaceholder: React.FC<NativeAdPlaceholderProps> = ({ variant = 'medium' }) => {
  return (
    <div className={`w-full bg-slate-900 border border-slate-800 rounded-lg overflow-hidden relative group my-4 ${variant === 'small' ? 'h-24' : 'h-64'}`}>
      <div className="absolute top-2 left-2 bg-yellow-600 text-[10px] font-bold px-1.5 py-0.5 rounded text-white z-10">
        AD
      </div>
      
      {/* Simulated Ad Content */}
      <div className="flex h-full">
        {variant === 'medium' && (
          <div className="w-1/3 bg-slate-800 flex items-center justify-center">
            <div className="w-16 h-16 bg-slate-700 rounded-full animate-pulse"></div>
          </div>
        )}
        <div className={`flex flex-col justify-center p-4 ${variant === 'medium' ? 'w-2/3' : 'w-full'}`}>
          <div className="h-4 w-3/4 bg-slate-700 rounded mb-2 animate-pulse"></div>
          <div className="h-3 w-1/2 bg-slate-800 rounded mb-4 animate-pulse"></div>
          
          <div className="flex items-center gap-2">
            <div className="h-8 w-24 bg-blue-600 rounded flex items-center justify-center text-xs font-bold text-white">
              Install
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute inset-0 bg-slate-950/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
        <span className="text-gray-400 text-sm">AdMob Native Placement</span>
      </div>
    </div>
  );
};