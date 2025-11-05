'use client';

import React from 'react';
import { LastUpdated, RefreshButton } from '@/components/ui';
import ExportControls from './ExportControls';

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  lastUpdated: Date;
  onRefresh: () => void;
  isLoading?: boolean;
  showExport?: boolean;
}

export default function DashboardHeader({
  title,
  subtitle,
  lastUpdated,
  onRefresh,
  isLoading = false,
  showExport = false,
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-col gap-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          {subtitle && <p className="text-gray-600 mt-1">{subtitle}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <LastUpdated timestamp={lastUpdated} />
          <RefreshButton onClick={onRefresh} isLoading={isLoading} />
          {showExport && <ExportControls />}
        </div>
      </div>
    </div>
  );
}

