import React, { useState } from 'react';
import { PlanTier } from '../types';
import { PLAN_DETAILS } from '../constants';
import { EASYPAISA_CONFIG, getEasyPaisaUrl, generatePaymentRequest } from '../services/paymentConfig';
import { X, CheckCircle, Smartphone, Copy, Globe, ArrowRight, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  tier: PlanTier;
  onClose: () => void;
  onSuccess: (tier: PlanTier) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ tier, onClose, onSuccess }) => {
  const [method, setMethod] = useState<'manual' | 'online'>('manual');
  const [trxId, setTrxId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [step, setStep] = useState<'details' | 'verifying' | 'success'>('details');
  
  const details = PLAN_DETAILS[tier];

  // Placeholder details for Manual Transfer
  const manualDetails = {
    title: "ViralSEO Business",
    number: "0300-1234567"
  };

  const handleManualVerify = () => {
    if (trxId.length < 5) return;
    
    setIsVerifying(true);
    setStep('verifying');

    // Simulate API verification delay for manual check
    setTimeout(() => {
      setIsVerifying(false);
      setStep('success');
      setTimeout(() => {
        onSuccess(tier);
      }, 2000);
    }, 2500);
  };

  const handleOnlinePayment = () => {
    setIsRedirecting(true);
    
    // 1. Generate Order ID
    const orderId = `ORDER-${Date.now()}`;
    
    // 2. Get Request Data (In real app, fetch signed params from backend)
    const requestData = generatePaymentRequest(details.price, orderId);
    
    // 3. Simulate Redirection to Gateway
    // In a real implementation, you would submit a hidden HTML form to EASYPAISA_CONFIG.sandboxUrl
    console.log("Redirecting to EasyPaisa with params:", requestData);
    
    setTimeout(() => {
        // For demo purposes, we just simulate success coming back from gateway
        setIsRedirecting(false);
        // Normally the gateway redirects back to your URL, and App.tsx handles the success state
        // Here we simulate that flow:
        const url = new URL(window.location.href);
        url.searchParams.set('payment', 'success');
        url.searchParams.set('tier', tier);
        window.location.href = url.toString(); 
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden relative">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950">
          <h3 className="text-xl font-bold text-white">Secure Payment</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          
          {step === 'details' && (
            <div className="space-y-6">
              
              {/* Plan Summary */}
              <div className="flex items-center justify-between p-4 bg-blue-900/20 border border-blue-800 rounded-xl">
                <div>
                  <p className="text-sm text-gray-400">Upgrade to</p>
                  <p className="text-lg font-bold text-white">{details.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">Total Amount</p>
                  <p className="text-2xl font-bold text-green-400">${details.price}</p>
                </div>
              </div>

              {/* Method Toggle */}
              <div className="flex bg-slate-800 p-1 rounded-lg">
                <button 
                    onClick={() => setMethod('manual')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${method === 'manual' ? 'bg-slate-700 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
                >
                    Manual Transfer
                </button>
                <button 
                    onClick={() => setMethod('online')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${method === 'online' ? 'bg-green-600 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
                >
                    Pay Online
                </button>
              </div>

              {/* MANUAL FLOW */}
              {method === 'manual' && (
                <div className="space-y-4 animate-in slide-in-from-left-4 fade-in duration-300">
                    <div className="bg-slate-800 p-4 rounded-xl space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
                        <Smartphone size={16} />
                        <span>Send to EasyPaisa / JazzCash:</span>
                    </div>
                    
                    <div className="flex justify-between items-center bg-slate-900 p-3 rounded-lg border border-slate-700">
                        <div>
                        <p className="text-xs text-gray-500">Account Number</p>
                        <p className="font-mono text-lg text-white font-bold">{manualDetails.number}</p>
                        </div>
                        <button onClick={() => copyToClipboard(manualDetails.number)} className="p-2 hover:bg-slate-800 rounded-md text-blue-400">
                        <Copy size={18} />
                        </button>
                    </div>

                    <div className="flex justify-between items-center bg-slate-900 p-3 rounded-lg border border-slate-700">
                        <div>
                        <p className="text-xs text-gray-500">Account Title</p>
                        <p className="text-white font-medium">{manualDetails.title}</p>
                        </div>
                    </div>
                    </div>

                    <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Enter Transaction ID (Trx ID)
                    </label>
                    <input
                        type="text"
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        placeholder="e.g. 1234567890"
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-green-500 outline-none transition-all placeholder:text-slate-600"
                    />
                    </div>

                    <button
                        onClick={handleManualVerify}
                        disabled={!trxId}
                        className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/20"
                    >
                    Verify ID
                    </button>
                </div>
              )}

              {/* ONLINE FLOW */}
              {method === 'online' && (
                  <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
                      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-center space-y-4">
                        <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                            <Globe className="w-8 h-8 text-green-400" />
                        </div>
                        <div>
                            <h4 className="font-bold text-white text-lg">EasyPaisa Checkout</h4>
                            <p className="text-sm text-gray-400">You will be redirected to the secure EasyPaisa payment page to complete your transaction.</p>
                        </div>
                      </div>

                      <button
                        onClick={handleOnlinePayment}
                        disabled={isRedirecting}
                        className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-900/20 flex items-center justify-center gap-2"
                      >
                        {isRedirecting ? (
                            <>
                                <Loader2 className="animate-spin w-5 h-5" />
                                Connecting Gateway...
                            </>
                        ) : (
                            <>
                                Pay Securely <ArrowRight size={18} />
                            </>
                        )}
                      </button>
                  </div>
              )}
            </div>
          )}

          {step === 'verifying' && (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Verifying Transaction...</h4>
                <p className="text-gray-400 mt-2">Checking with the network.</p>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-in zoom-in">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-green-500/20">
                <CheckCircle size={40} strokeWidth={3} />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white">Payment Successful!</h4>
                <p className="text-gray-400 mt-2">Your plan has been upgraded to {details.name}.</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};