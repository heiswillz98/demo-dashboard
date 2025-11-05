'use client';

import React from 'react';
import type { CallingMetrics as CallingMetricsType } from '@/lib/types/outreach';
import { Card } from '@/components/ui';
import { formatCurrency, formatNumber } from '@/lib/data/mockData';

interface CallingMetricsProps {
  metrics: CallingMetricsType;
}

export default function CallingMetrics({ metrics }: CallingMetricsProps) {
  return (
    <Card title="Calling" subtitle="Phone outreach performance">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Calls Attempted</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatNumber(metrics.callsAttempted)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Connects</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatNumber(metrics.connects)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {metrics.connectionRate}% connection rate
            </p>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Pledges</span>
            <span className="text-sm font-semibold text-gray-900">
              {formatNumber(metrics.pledges)}
            </span>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-200 bg-green-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Attributed Donations</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">
                {formatNumber(metrics.attributedDonations)} donations
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Amount</p>
              <p className="text-lg font-bold text-green-600 mt-1">
                {formatCurrency(metrics.donationAmount)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

