'use client';

import React from 'react';
import type { DigitalAdsMetrics as DigitalAdsMetricsType } from '@/lib/types/outreach';
import { Card } from '@/components/ui';
import { formatCurrency, formatNumber } from '@/lib/data/mockData';

interface DigitalAdsMetricsProps {
  metrics: DigitalAdsMetricsType;
}

export default function DigitalAdsMetrics({ metrics }: DigitalAdsMetricsProps) {
  return (
    <Card title="Digital Ads" subtitle="Online advertising performance">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Impressions</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatNumber(metrics.impressions)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Clicks</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatNumber(metrics.clicks)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {metrics.clickThroughRate}% CTR
            </p>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Conversions</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">
                {formatNumber(metrics.conversions)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Spend</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">
                {formatCurrency(metrics.totalSpend)}
              </p>
            </div>
          </div>
          <div className="mt-2">
            <p className="text-xs text-gray-500">
              Cost per donation: {formatCurrency(metrics.costPerDonation)}
            </p>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-200 bg-purple-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Attributed Donations</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">
                {formatNumber(metrics.attributedDonations)} donations
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Amount</p>
              <p className="text-lg font-bold text-purple-600 mt-1">
                {formatCurrency(metrics.donationAmount)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

