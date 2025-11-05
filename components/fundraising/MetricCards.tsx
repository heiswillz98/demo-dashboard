'use client';

import React from 'react';
import { StatCard } from '@/components/ui';
import { FundraisingMetrics } from '@/lib/types/metrics';
import { formatCurrency, formatNumber } from '@/lib/data/mockData';

interface MetricCardsProps {
  metrics: FundraisingMetrics;
}

export default function MetricCards({ metrics }: MetricCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Raised"
        value={formatCurrency(metrics.totalRaised)}
        subtitle={`of ${formatCurrency(metrics.goal)} goal`}
        trend={{
          value: 12.5,
          label: 'vs last month',
          isPositive: true,
        }}
        icon={
          <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
            <span className="text-2xl">💰</span>
          </div>
        }
      />
      
      <StatCard
        title="Average Donation"
        value={formatCurrency(metrics.averageDonation)}
        subtitle={`per donation`}
        trend={{
          value: 5.2,
          label: 'vs last month',
          isPositive: true,
        }}
        icon={
          <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
            <span className="text-2xl">📊</span>
          </div>
        }
      />
      
      <StatCard
        title="Unique Donors"
        value={formatNumber(metrics.uniqueDonors)}
        subtitle={`${metrics.donationCount} total donations`}
        trend={{
          value: 8.3,
          label: 'vs last month',
          isPositive: true,
        }}
        icon={
          <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
            <span className="text-2xl">👥</span>
          </div>
        }
      />
      
      <StatCard
        title="Goal Progress"
        value={`${metrics.goalProgress}%`}
        subtitle={`${formatCurrency(metrics.goal - metrics.totalRaised)} remaining`}
        trend={{
          value: 15.8,
          label: 'completion',
          isPositive: true,
        }}
        icon={
          <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center">
            <span className="text-2xl">🎯</span>
          </div>
        }
      />
    </div>
  );
}

