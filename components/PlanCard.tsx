import React from 'react';
import { PlanTier } from '../types';
import { PLAN_DETAILS } from '../constants';
import { Check } from 'lucide-react';

interface PlanCardProps {
  tier: PlanTier;
  currentTier: PlanTier;
  onSelect: (tier: PlanTier) => void;
}

export const PlanCard: React.FC<PlanCardProps> = ({ tier, currentTier, onSelect }) => {
  const details = PLAN_DETAILS[tier];
  const isSelected = tier === currentTier;
  
  let borderColor = 'border-slate-800';
  let badgeColor = 'bg-slate-700';
  let buttonStyle = 'bg-slate-800 hover:bg-slate-700 text-white';
  
  if (tier === PlanTier.STANDARD) {
    borderColor = 'border-blue-500/50 shadow-lg shadow-blue-500/10';
    badgeColor = 'bg-blue-600';
    buttonStyle = 'bg-blue-600 hover:bg-blue-500 text-white';
  } else if (tier === PlanTier.PREMIUM) {
    borderColor = 'border-purple-500/50';
    buttonStyle = 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white';
  } else if (tier === PlanTier.PREMIUM_MAX) {
    borderColor = 'border-amber-500/50';
    buttonStyle = 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white';
  }

  return (
    <div className={`relative flex flex-col p-6 bg-slate-900/50 backdrop-blur-sm rounded-2xl border ${borderColor} transition-all duration-300 hover:-translate-y-1`}>
      {details.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          MOST POPULAR 🔥
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
           {tier === PlanTier.FREE && "🆓"}
           {tier === PlanTier.STANDARD && "⭐"}
           {tier === PlanTier.PREMIUM && "💎"}
           {tier === PlanTier.PREMIUM_MAX && "👑"}
           {details.name}
        </h3>
        <p className="text-sm font-semibold text-gray-400 tracking-wide">{details.subtitle}</p>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-white">${details.price}</span>
          <span className="text-gray-500">/ month</span>
        </div>
        <p className="text-sm text-gray-400 mt-2">{details.description}</p>
      </div>

      <ul className="flex-1 space-y-3 mb-8">
        {details.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
            <Check className={`w-5 h-5 flex-shrink-0 ${tier === PlanTier.FREE ? 'text-gray-500' : 'text-green-400'}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <p className="text-xs text-center text-gray-500 mb-3">{details.footer}</p>
        <button
          onClick={() => onSelect(tier)}
          className={`w-full py-3 px-4 rounded-xl font-semibold transition-colors ${buttonStyle} ${isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 cursor-default opacity-90' : ''}`}
          disabled={isSelected}
        >
          {isSelected ? 'Current Plan' : details.buttonText}
        </button>
      </div>
    </div>
  );
};
