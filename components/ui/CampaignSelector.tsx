'use client';

import React from 'react';

interface Campaign {
  id: string;
  name: string;
}

interface CampaignSelectorProps {
  campaigns: Campaign[];
  selectedCampaign?: string;
  onSelect: (campaignId: string | undefined) => void;
  className?: string;
}

export default function CampaignSelector({
  campaigns,
  selectedCampaign,
  onSelect,
  className = '',
}: CampaignSelectorProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-sm text-gray-600">Campaign:</span>
      <select
        value={selectedCampaign || 'all'}
        onChange={(e) => onSelect(e.target.value === 'all' ? undefined : e.target.value)}
        className="px-3 py-1.5 text-sm border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="all">All Campaigns</option>
        {campaigns.map((campaign) => (
          <option key={campaign.id} value={campaign.id}>
            {campaign.name}
          </option>
        ))}
      </select>
    </div>
  );
}

