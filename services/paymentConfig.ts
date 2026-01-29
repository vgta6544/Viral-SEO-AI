// Configuration for EasyPaisa Payment Gateway
// You will get these values from the EasyPaisa Merchant Portal

export const EASYPAISA_CONFIG = {
  // 'SANDBOX' for testing, 'LIVE' for production
  env: 'SANDBOX', 
  
  // Credentials (Replace these with real values from EasyPaisa)
  storeId: process.env.EP_STORE_ID || '123456',
  hashKey: process.env.EP_HASH_KEY || 'YOUR_SECRET_HASH_KEY',
  
  // URLs
  sandboxUrl: 'https://easypay.easypaisa.com.pk/easypay/Index.jsf',
  liveUrl: 'https://easypay.easypaisa.com.pk/easypay/Index.jsf',
  
  // Redirect Links
  successUrl: typeof window !== 'undefined' ? `${window.location.origin}?payment=success` : '',
  cancelUrl: typeof window !== 'undefined' ? `${window.location.origin}?payment=cancel` : '',
};

export const getEasyPaisaUrl = () => {
  return EASYPAISA_CONFIG.env === 'SANDBOX' ? EASYPAISA_CONFIG.sandboxUrl : EASYPAISA_CONFIG.liveUrl;
};

// In a real app, this function should call your BACKEND to generate the secure hash/checksum
// Doing this on the client-side exposes your Hash Key, which is insecure.
export const generatePaymentRequest = (amount: string, orderId: string) => {
  const timestamp = new Date().toISOString();
  
  // This is the payload EasyPaisa expects
  return {
    storeId: EASYPAISA_CONFIG.storeId,
    amount: amount,
    postBackURL: EASYPAISA_CONFIG.successUrl,
    orderRefNum: orderId,
    paymentMethod: 'MA_PAYMENT_METHOD', // Mobile Account
    merchantHashedReq: 'GENERATED_HASH_FROM_BACKEND', // Needs backend generation
    autoRedirect: '1',
    timestamp: timestamp
  };
};