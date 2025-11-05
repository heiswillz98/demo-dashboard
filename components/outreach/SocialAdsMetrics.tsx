'use client';

import React from 'react';
import type { SocialAdsMetrics as SocialAdsMetricsType } from '@/lib/types/outreach';
import { Card } from '@/components/ui';
import { formatCurrency, formatNumber } from '@/lib/data/mockData';

interface SocialAdsMetricsProps {
  metrics: SocialAdsMetricsType;
}

export default function SocialAdsMetrics({ metrics }: SocialAdsMetricsProps) {
  return (
    <Card title="Social Ads" subtitle="Social media engagement">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Posts/Ad Units</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatNumber(metrics.postsAdUnits)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Engagements</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatNumber(metrics.engagements)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {metrics.engagementRate}% engagement rate
            </p>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Link Clicks</span>
            <span className="text-sm font-semibold text-gray-900">
              {formatNumber(metrics.linkClicks)}
            </span>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-200 bg-amber-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Attributed Donations</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">
                {formatNumber(metrics.attributedDonations)} donations
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Amount</p>
              <p className="text-lg font-bold text-amber-600 mt-1">
                {formatCurrency(metrics.donationAmount)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

