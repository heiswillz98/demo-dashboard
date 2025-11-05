'use client';

import React from 'react';
import { FundraisingMetrics } from '@/lib/types/metrics';
import { formatCurrency } from '@/lib/data/mockData';
import { Card } from '@/components/ui';

interface DonationBreakdownProps {
  metrics: FundraisingMetrics;
}

export default function DonationBreakdown({ metrics }: DonationBreakdownProps) {
  const breakdownItems = [
    {
      label: 'One-Time Donations',
      amount: metrics.breakdown.oneTime,
      percentage: Math.round((metrics.breakdown.oneTime / metrics.totalRaised) * 100),
      color: 'bg-blue-500',
    },
    {
      label: 'Recurring Donations',
      amount: metrics.breakdown.recurring,
      percentage: Math.round((metrics.breakdown.recurring / metrics.totalRaised) * 100),
      color: 'bg-green-500',
    },
    {
      label: 'Multi-Campaign',
      amount: metrics.breakdown.multiCampaign,
      percentage: Math.round((metrics.breakdown.multiCampaign / metrics.totalRaised) * 100),
      color: 'bg-purple-500',
    },
    {
      label: 'Vertical Donations',
      amount: metrics.breakdown.vertical,
      percentage: Math.round((metrics.breakdown.vertical / metrics.totalRaised) * 100),
      color: 'bg-amber-500',
    },
  ];

  return (
    <Card title="Donation Breakdown" subtitle="By donation type">
      <div className="space-y-4">
        {breakdownItems.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-900">
                  {formatCurrency(item.amount)}
                </span>
                <span className="text-sm text-gray-500 w-12 text-right">{item.percentage}%</span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${item.color} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

