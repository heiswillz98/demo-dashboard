'use client';

import React from 'react';
import { FundraisingMetrics } from '@/lib/types/metrics';
import { formatCurrency } from '@/lib/data/mockData';

interface GoalProgressProps {
  metrics: FundraisingMetrics;
}

export default function GoalProgress({ metrics }: GoalProgressProps) {
  const progressPercentage = Math.min(metrics.goalProgress, 100);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Fundraising Goal</h3>
          <p className="text-sm text-gray-600 mt-1">
            {formatCurrency(metrics.totalRaised)} of {formatCurrency(metrics.goal)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">{metrics.goalProgress}%</p>
          <p className="text-xs text-gray-500">Complete</p>
        </div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="bg-blue-500 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-gray-600">
          {formatCurrency(metrics.goal - metrics.totalRaised)} remaining
        </span>
        <span className="text-gray-500">
          {Math.ceil((metrics.goal - metrics.totalRaised) / metrics.averageDonation)} donations needed
        </span>
      </div>
    </div>
  );
}

