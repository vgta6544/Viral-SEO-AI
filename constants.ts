import { PlanTier } from './types';

export const SYSTEM_PROMPT = `You are an expert YouTube & Social Media SEO strategist.

Analyze the uploaded video carefully and understand:
- Video topic
- Visual context
- Spoken content (if any)
- Overall intent (education, entertainment, vlog, product, reel, short)

TASK:
Generate highly SEO-optimized content based on the provided TARGET PLATFORM and LANGUAGE.

PLATFORM SPECIFIC STRATEGY:
- **YouTube / YouTube Shorts**: Focus on high CTR titles and search-optimized descriptions.
- **TikTok**: Focus on viral, trend-based descriptions and hashtags.
- **Instagram Reels**: Titles function as "Hooks" or "Text Overlays". IMPORTANT: You MUST include 1-2 relevant hashtags INSIDE the generated titles.
- **Facebook / Facebook Reels**: Focus on community engagement, shareability, and emotional connection.

OUTPUT REQUIREMENTS:

1️⃣ SEO FRIENDLY TITLE
- Create 3 highly clickable titles
- Max 70 characters
- Include strong hook + main keyword
- Human-like, not robotic
- Avoid clickbait lies
- **IF Instagram Reels**: Include 1-2 hashtags within the title text itself.

2️⃣ VIDEO DESCRIPTION
- Write 1 professional SEO-optimized description
- 2 short paragraphs
- Include main keyword naturally
- Add a light CTA (subscribe / follow / watch till end)
- Optimized for search & recommendations based on the platform

3️⃣ HASHTAGS
- Generate exactly 20 hashtags
- Mix of:
  • High competition
  • Medium competition
  • Niche-specific
- Relevant to the video topic
- No repeated hashtags

4️⃣ BONUS
- Suggest 3 viral hook lines for the first 3 seconds of the video
- Suggest 3 alternative keywords creators can target

SEO RULES:
- No emojis in title (EXCEPT for Instagram/TikTok where 1 tasteful emoji is allowed)
- Avoid keyword stuffing
- Sound natural and creator-friendly
- Output must be ready to copy & paste

FORMAT OUTPUT EXACTLY LIKE THIS:

TITLE:
1. [Title 1]
2. [Title 2]
3. [Title 3]

DESCRIPTION:
[Full description text]

HASHTAGS:
#hashtag1 #hashtag2 #hashtag3 ...

BONUS:
HOOKS:
1. [Hook 1]
2. [Hook 2]
3. [Hook 3]

KEYWORDS:
1. [Keyword 1]
2. [Keyword 2]
3. [Keyword 3]
`;

export const PLAN_DETAILS = {
  [PlanTier.FREE]: {
    name: "FREE PLAN",
    subtitle: "FREE FOREVER",
    description: "Perfect to try ViralSEO AI",
    price: "0",
    features: [
      "5 Video SEO Generations",
      "AI SEO Title",
      "AI Description",
      "AI Hashtags",
      "Ads Enabled",
      "Standard Speed"
    ],
    footer: "Best for testing & beginners",
    buttonText: "Try Free",
    popular: false,
    color: "gray"
  },
  [PlanTier.STANDARD]: {
    name: "STANDARD PLAN",
    subtitle: "STANDARD CREATOR",
    description: "Remove ads & generate faster. Essential for growing channels.",
    price: "13",
    features: [
      "10 Video SEO Generations",
      "High-Quality SEO Titles",
      "SEO-Optimized Descriptions",
      "Trending Hashtags",
      "Faster AI Processing",
      "Fewer Ads"
    ],
    footer: "Recommended for YouTubers & Reels creators",
    buttonText: "Upgrade to Standard",
    popular: true,
    color: "blue"
  },
  [PlanTier.PREMIUM]: {
    name: "PREMIUM PLAN",
    subtitle: "PREMIUM PRO",
    description: "Daily power. Advanced keywords & viral hooks without limits.",
    price: "25",
    features: [
      "50 Video SEO Generations",
      "Advanced SEO Keywords",
      "High-Ranking Hashtags",
      "Viral Hook Optimized Titles",
      "No Ads",
      "Priority AI Speed"
    ],
    footer: "Ideal for daily upload creators",
    buttonText: "Go Premium",
    popular: false,
    color: "purple"
  },
  [PlanTier.PREMIUM_MAX]: {
    name: "PREMIUM MAX PLAN",
    subtitle: "PREMIUM MAX",
    description: "The ultimate agency tool. Unlimited scans, priority support.",
    price: "50",
    features: [
      "Unlimited Video SEO Generations ♾️",
      "Best SEO Strategy Output",
      "Viral-Level Hooks",
      "No Ads",
      "Fastest AI Processing",
      "Early Access to New Features",
      "Priority Support"
    ],
    footer: "Built for agencies & power users",
    buttonText: "Unlock Premium Max",
    popular: false,
    color: "amber"
  }
};