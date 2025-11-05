'use client';

import React from 'react';
import { DateRangeFilter } from '@/components/ui';
import { CampaignSelector } from '@/components/ui';

type DateRange = '24h' | '7d' | '30d' | 'custom';

interface Campaign {
  id: string;
  name: string;
}

interface DashboardFiltersProps {
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  selectedCampaign?: string;
  onCampaignChange: (campaignId: string | undefined) => void;
  campaigns?: Campaign[];
}

export default function DashboardFilters({
  dateRange,
  onDateRangeChange,
  selectedCampaign,
  onCampaignChange,
  campaigns = [],
}: DashboardFiltersProps) {
  // Mock campaigns for demo
  const mockCampaigns: Campaign[] = campaigns.length > 0 ? campaigns : [
    { id: '1', name: '2024 Primary Campaign' },
    { id: '2', name: 'General Election Fund' },
    { id: '3', name: 'Voter Outreach Initiative' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-white rounded-lg border border-gray-200">
      <DateRangeFilter value={dateRange} onChange={onDateRangeChange} />
      <CampaignSelector
        campaigns={mockCampaigns}
        selectedCampaign={selectedCampaign}
        onSelect={onCampaignChange}
      />
    </div>
  );
}

