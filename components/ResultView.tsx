import React, { useState } from 'react';
import { SeoResult, PlanTier } from '../types';
import { Copy, CheckCheck, Sparkles, RefreshCw } from 'lucide-react';
import { NativeAdPlaceholder } from './NativeAdPlaceholder';

interface ResultViewProps {
  result: SeoResult;
  onClose: () => void;
  plan: PlanTier;
  onRegenerateTitles?: () => Promise<void>;
  onRegenerateDescription?: () => Promise<void>;
  onRegenerateHashtags?: () => Promise<void>;
}

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="text-xs flex items-center gap-1 px-2 py-1 bg-slate-700 hover:bg-slate-600 rounded text-gray-300 transition-colors"
    >
      {copied ? <CheckCheck size={14} className="text-green-400" /> : <Copy size={14} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
};

export const ResultView: React.FC<ResultViewProps> = ({ 
  result, 
  onClose, 
  plan,
  onRegenerateTitles,
  onRegenerateDescription,
  onRegenerateHashtags
}) => {
  const [loadingSection, setLoadingSection] = useState<'titles' | 'description' | 'hashtags' | null>(null);

  const handleRegenerate = async (section: 'titles' | 'description' | 'hashtags') => {
    setLoadingSection(section);
    try {
      if (section === 'titles' && onRegenerateTitles) await onRegenerateTitles();
      if (section === 'description' && onRegenerateDescription) await onRegenerateDescription();
      if (section === 'hashtags' && onRegenerateHashtags) await onRegenerateHashtags();
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingSection(null);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fadeIn">
      
      {/* Plan Banner */}
      <div className="w-full rounded-xl overflow-hidden mb-8">
        {plan === PlanTier.FREE && (
           <div className="bg-gradient-to-r from-gray-800 to-slate-800 p-4 border border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
             <div className="text-sm text-gray-300">
               <span className="font-bold text-white">Free Plan Active.</span> Support our AI by keeping ads enabled, or upgrade to remove them.
             </div>
             <button onClick={onClose} className="text-xs bg-white text-black px-4 py-2 rounded-full font-bold hover:bg-gray-200 transition-colors">
               Unlock Premium Feature
             </button>
           </div>
        )}
        {plan === PlanTier.STANDARD && (
           <div className="bg-gradient-to-r from-blue-900 to-indigo-900 p-4 border border-blue-700 flex justify-between items-center">
             <div className="text-sm text-blue-100">
               <span className="font-bold text-white">Standard Plan ⭐</span>
               <div className="text-xs opacity-75">Enjoying the results? You are generating 2x faster.</div>
             </div>
           </div>
        )}
        {(plan === PlanTier.PREMIUM || plan === PlanTier.PREMIUM_MAX) && (
           <div className="bg-gradient-to-r from-purple-900 to-pink-900 p-4 border border-purple-700 flex justify-between items-center">
             <div className="text-sm text-purple-100 flex items-center gap-2">
               <Sparkles className="w-5 h-5 text-yellow-300" />
               <div>
                 <span className="font-bold text-white">Premium Power Active 💎</span>
                 <div className="text-xs opacity-75">Maximum reach mode enabled.</div>
               </div>
             </div>
           </div>
        )}
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="text-3xl">🚀</span> Viral Strategy Generated
          </h2>
          <button onClick={onClose} className="text-sm text-gray-400 hover:text-white underline">
            Start New Scan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Titles */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                1️⃣ SEO Titles
                {onRegenerateTitles && (
                  <button 
                    onClick={() => handleRegenerate('titles')} 
                    disabled={loadingSection === 'titles'}
                    className={`p-1 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors ${loadingSection === 'titles' ? 'animate-spin' : ''}`}
                    title="Regenerate Titles"
                  >
                    <RefreshCw size={14} />
                  </button>
                )}
              </h3>
            </div>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3 relative min-h-[100px]">
              {loadingSection === 'titles' ? (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 z-10">
                  <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
                </div>
              ) : null}
              
              {result.titles.map((title, i) => (
                <div key={i} className="group relative">
                  <p className="text-white font-medium pr-10">{title}</p>
                  <div className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <CopyButton text={title} />
                  </div>
                </div>
              ))}
              {result.titles.length === 0 && <p className="text-gray-500 italic">No titles generated.</p>}
            </div>
          </div>

          {/* Hashtags */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-pink-400 uppercase tracking-wider flex items-center gap-2">
                3️⃣ Hashtags
                {onRegenerateHashtags && (
                  <button 
                    onClick={() => handleRegenerate('hashtags')}
                    disabled={loadingSection === 'hashtags'} 
                    className={`p-1 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors ${loadingSection === 'hashtags' ? 'animate-spin' : ''}`}
                    title="Regenerate Hashtags"
                  >
                    <RefreshCw size={14} />
                  </button>
                )}
              </h3>
              <CopyButton text={result.hashtags.join(' ')} />
            </div>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 min-h-[140px] relative">
              {loadingSection === 'hashtags' ? (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 z-10 rounded-lg">
                  <RefreshCw className="w-6 h-6 animate-spin text-pink-500" />
                </div>
              ) : null}
              <div className="flex flex-wrap gap-2 text-sm text-gray-300">
                {result.hashtags.map((tag, i) => (
                  <span key={i} className="text-blue-300 break-words">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* NATIVE AD PLACEMENT - ONLY FOR FREE USERS */}
          {plan === PlanTier.FREE && (
            <div className="md:col-span-2">
               <NativeAdPlaceholder variant="small" />
            </div>
          )}

          {/* Description */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-green-400 uppercase tracking-wider flex items-center gap-2">
                2️⃣ Description
                {onRegenerateDescription && (
                  <button 
                    onClick={() => handleRegenerate('description')}
                    disabled={loadingSection === 'description'} 
                    className={`p-1 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors ${loadingSection === 'description' ? 'animate-spin' : ''}`}
                    title="Regenerate Description"
                  >
                    <RefreshCw size={14} />
                  </button>
                )}
              </h3>
              <CopyButton text={result.description} />
            </div>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 relative min-h-[100px]">
              {loadingSection === 'description' ? (
                 <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 z-10 rounded-lg">
                   <RefreshCw className="w-6 h-6 animate-spin text-green-500" />
                 </div>
              ) : null}
              <pre className="text-gray-300 whitespace-pre-wrap font-sans text-sm">{result.description}</pre>
            </div>
          </div>

          {/* Bonus */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-yellow-400 uppercase tracking-wider mb-3">🔥 Viral Hooks (First 3 Sec)</h3>
              <ul className="space-y-2">
                {result.hooks.map((hook, i) => (
                  <li key={i} className="bg-slate-800/50 p-3 rounded text-sm text-gray-200 border-l-2 border-yellow-500">
                    "{hook}"
                  </li>
                ))}
              </ul>
              {/* Soft Upgrade Nudge for Free Users */}
              {plan === PlanTier.FREE && (
                <div className="mt-4 p-3 bg-blue-900/20 border border-blue-800 rounded-lg text-xs text-blue-300 text-center cursor-pointer hover:bg-blue-900/30 transition-colors" onClick={onClose}>
                   Unlock 3 more hooks per video with Premium
                </div>
              )}
            </div>
            <div>
              <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider mb-3">🔑 Alternative Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((kw, i) => (
                  <span key={i} className="bg-slate-800 px-3 py-1 rounded-full text-sm text-gray-300 border border-slate-700">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};