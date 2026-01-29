import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, Youtube, Instagram, Video, Loader2, Sparkles, AlertCircle, Facebook, CheckCircle2 } from 'lucide-react';
import { PlanTier, Platform, SeoResult } from './types';
import { PlanCard } from './components/PlanCard';
import { PaymentModal } from './components/PaymentModal';
import { Footer } from './components/Footer';
import { generateSeoStrategy, generateTitles, generateDescription, generateHashtags, fileToBase64 } from './services/geminiService';
import { ResultView } from './components/ResultView';
import { NativeAdPlaceholder } from './components/NativeAdPlaceholder';

function App() {
  const [plan, setPlan] = useState<PlanTier>(PlanTier.FREE);
  const [file, setFile] = useState<File | null>(null);
  const [platform, setPlatform] = useState<Platform>('YouTube');
  const [language, setLanguage] = useState<string>('English');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<SeoResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Payment State
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedTierForPayment, setSelectedTierForPayment] = useState<PlanTier | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'cancel' | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);

  // Check for Payment Redirects (Success/Cancel links from Gateway)
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const status = query.get('payment');
    const upgradedTier = query.get('tier') as PlanTier;

    if (status === 'success') {
      setPaymentStatus('success');
      if (upgradedTier && Object.values(PlanTier).includes(upgradedTier)) {
        setPlan(upgradedTier);
      } else {
        // Default upgrade if tier param missing
        setPlan(PlanTier.PREMIUM); 
      }
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (status === 'cancel') {
      setPaymentStatus('cancel');
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      // Limit file size to approx 500MB
      if (selectedFile.size > 500 * 1024 * 1024) {
        setError("File too large. Please use videos under 500MB.");
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setError(null);
    }
  };

  const handleGenerate = async () => {
    if (!file) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const base64 = await fileToBase64(file);
      const seoData = await generateSeoStrategy(base64, file.type, platform, language);
      setResult(seoData);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerateTitles = async () => {
    if (!file || !result) return;
    try {
      const base64 = await fileToBase64(file);
      const newTitles = await generateTitles(base64, file.type, platform, language);
      setResult({ ...result, titles: newTitles });
    } catch (e) {
      console.error("Failed to regenerate titles", e);
    }
  };

  const handleRegenerateDescription = async () => {
    if (!file || !result) return;
    try {
      const base64 = await fileToBase64(file);
      const newDesc = await generateDescription(base64, file.type, platform, language);
      setResult({ ...result, description: newDesc });
    } catch (e) {
      console.error("Failed to regenerate description", e);
    }
  };

  const handleRegenerateHashtags = async () => {
    if (!file || !result) return;
    try {
      const base64 = await fileToBase64(file);
      const newTags = await generateHashtags(base64, file.type, platform, language);
      setResult({ ...result, hashtags: newTags });
    } catch (e) {
      console.error("Failed to regenerate hashtags", e);
    }
  };

  const scrollToPricing = () => {
    setResult(null); // Return to main view
    pricingRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const reset = () => {
    setResult(null);
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePlanSelect = (tier: PlanTier) => {
    if (tier === PlanTier.FREE) {
      setPlan(PlanTier.FREE);
    } else {
      setSelectedTierForPayment(tier);
      setIsPaymentOpen(true);
    }
  };

  const handlePaymentSuccess = (tier: PlanTier) => {
    setPlan(tier);
    setIsPaymentOpen(false);
    setSelectedTierForPayment(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500 selection:text-white flex flex-col">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-6 flex-grow w-full">
        
        {/* Navbar */}
        <nav className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight">ViralSEO<span className="text-blue-400">AI</span></span>
          </div>
          <div className="flex gap-4">
             {plan === PlanTier.FREE && (
               <button onClick={scrollToPricing} className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">Pricing</button>
             )}
             <button onClick={scrollToPricing} className="bg-white text-slate-900 px-5 py-2 rounded-full font-bold hover:bg-gray-200 transition-colors">
               {plan === PlanTier.FREE ? 'Upgrade' : 'Manage Plan'}
             </button>
          </div>
        </nav>

        {/* Payment Status Notifications */}
        {paymentStatus === 'success' && (
          <div className="mb-8 p-4 bg-green-900/30 border border-green-500/50 rounded-xl flex items-center gap-3 animate-in slide-in-from-top-4">
            <CheckCircle2 className="text-green-400 w-6 h-6" />
            <div>
              <p className="font-bold text-green-100">Payment Successful!</p>
              <p className="text-sm text-green-200/80">Your plan has been automatically upgraded.</p>
            </div>
            <button onClick={() => setPaymentStatus(null)} className="ml-auto text-sm text-green-400 hover:text-white">Dismiss</button>
          </div>
        )}

        {paymentStatus === 'cancel' && (
           <div className="mb-8 p-4 bg-red-900/30 border border-red-500/50 rounded-xl flex items-center gap-3 animate-in slide-in-from-top-4">
             <AlertCircle className="text-red-400 w-6 h-6" />
             <div>
               <p className="font-bold text-red-100">Payment Cancelled</p>
               <p className="text-sm text-red-200/80">No charges were made. You can try again anytime.</p>
             </div>
             <button onClick={() => setPaymentStatus(null)} className="ml-auto text-sm text-red-400 hover:text-white">Dismiss</button>
           </div>
        )}

        {/* Main Content Area */}
        <main className="mb-20">
          {result ? (
            <ResultView 
              result={result} 
              onClose={reset} 
              plan={plan}
              onRegenerateTitles={handleRegenerateTitles}
              onRegenerateDescription={handleRegenerateDescription}
              onRegenerateHashtags={handleRegenerateHashtags}
            />
          ) : (
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              
              {/* Left Column: Hero Copy */}
              <div className="lg:w-1/2 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-sm font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  AI Model 2.5 Flash Active
                </div>
                <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight">
                  Turn every video into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">growth machine.</span>
                </h1>
                <p className="text-xl text-gray-400 leading-relaxed max-w-lg">
                  Upload your video. Our AI strategist generates viral titles, optimized descriptions, and trending hashtags in seconds.
                </p>
                
                <div className="flex gap-6 pt-4">
                  <div className="flex items-center gap-2 text-gray-500">
                    <Youtube className="w-5 h-5 text-red-500" />
                    <span>YouTube</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Instagram className="w-5 h-5 text-pink-500" />
                    <span>Reels</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Video className="w-5 h-5 text-cyan-500" />
                    <span>TikTok</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Facebook className="w-5 h-5 text-blue-600" />
                    <span>Facebook</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Upload Card */}
              <div className="lg:w-1/2 w-full">
                <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl shadow-2xl">
                  
                  {/* Step 1: Platform & Language */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Platform</label>
                      <select 
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value as Platform)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      >
                        <option value="YouTube">YouTube</option>
                        <option value="YouTube Shorts">YouTube Shorts</option>
                        <option value="Instagram Reels">Instagram Reels</option>
                        <option value="TikTok">TikTok</option>
                        <option value="Facebook">Facebook</option>
                        <option value="Facebook Reels">Facebook Reels</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Language</label>
                      <select 
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      >
                        <option value="English">English</option>
                        <option value="Spanish">Spanish</option>
                        <option value="French">French</option>
                        <option value="German">German</option>
                        <option value="Urdu">Urdu</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Arabic">Arabic</option>
                        <option value="Chinese">Chinese</option>
                        <option value="Portuguese">Portuguese</option>
                      </select>
                    </div>
                  </div>

                  {/* Step 2: File Upload */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Upload Video</label>
                    <div 
                      className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all ${
                        file ? 'border-green-500/50 bg-green-500/5' : 'border-slate-700 hover:border-slate-500 bg-slate-800/50'
                      }`}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        className="hidden" 
                        accept="video/*"
                        onChange={handleFileChange}
                      />
                      
                      {file ? (
                        <div className="animate-in fade-in zoom-in duration-300">
                          <Video className="w-10 h-10 text-green-500 mb-2 mx-auto" />
                          <p className="font-medium text-white">{file.name}</p>
                          <p className="text-xs text-green-400 mt-1">Ready to analyze</p>
                          <button 
                            onClick={(e) => { e.stopPropagation(); setFile(null); }}
                            className="mt-3 text-xs text-red-400 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="cursor-pointer">
                          <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <UploadCloud className="w-6 h-6 text-blue-400" />
                          </div>
                          <p className="text-gray-300 font-medium">Click to upload video</p>
                          <p className="text-xs text-gray-500 mt-2">MP4, MOV, AVI (Max 500MB)</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="mb-6 p-4 bg-red-900/20 border border-red-800 rounded-xl flex items-center gap-3 text-red-200 text-sm">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      {error}
                    </div>
                  )}

                  {/* Generate Button */}
                  <button
                    onClick={handleGenerate}
                    disabled={!file || isGenerating}
                    className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing Video...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Generate Viral SEO
                      </>
                    )}
                  </button>
                  
                  <p className="text-center text-xs text-gray-600 mt-4">
                    By uploading, you agree to our Terms of Service.
                  </p>
                  
                  {/* NATIVE AD PLACEMENT - ONLY FOR FREE USERS */}
                  {plan === PlanTier.FREE && !isGenerating && (
                    <div className="mt-6">
                      <NativeAdPlaceholder variant="medium" />
                    </div>
                  )}

                </div>
              </div>
            </div>
          )}
        </main>

        {/* Pricing Section */}
        {!result && (
          <section ref={pricingRef} className="py-20 border-t border-slate-900/50">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl font-bold">Go Viral with ViralSEO AI 🚀</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Turn every video into a growth machine. Choose a plan and unlock powerful AI-driven SEO that helps your videos rank, reach & convert.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {[PlanTier.FREE, PlanTier.STANDARD, PlanTier.PREMIUM, PlanTier.PREMIUM_MAX].map((tier) => (
                <PlanCard
                  key={tier}
                  tier={tier as PlanTier}
                  currentTier={plan}
                  onSelect={handlePlanSelect}
                />
              ))}
            </div>
          </section>
        )}

        {/* Payment Modal */}
        {isPaymentOpen && selectedTierForPayment && (
          <PaymentModal 
            tier={selectedTierForPayment}
            onClose={() => setIsPaymentOpen(false)}
            onSuccess={handlePaymentSuccess}
          />
        )}

      </div>
      
      <Footer />
    </div>
  );
}

export default App;