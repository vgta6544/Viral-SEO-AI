export enum PlanTier {
  FREE = 'FREE',
  STANDARD = 'STANDARD',
  PREMIUM = 'PREMIUM',
  PREMIUM_MAX = 'PREMIUM_MAX'
}

export type Platform = 'YouTube' | 'YouTube Shorts' | 'Instagram Reels' | 'TikTok' | 'Facebook' | 'Facebook Reels';

export interface SeoResult {
  titles: string[];
  description: string;
  hashtags: string[];
  hooks: string[];
  keywords: string[];
  rawOutput: string;
}

export interface UserState {
  plan: PlanTier;
  generationsUsed: number;
}

export type PaymentMethod = 'EasyPaisa' | 'JazzCash';

export interface PaymentDetails {
  method: PaymentMethod;
  accountName: string;
  accountNumber: string;
}