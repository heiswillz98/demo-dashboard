'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import {
  MetricCards,
  GoalProgress,
  DonationBreakdown,
  TrendChart,
} from '@/components/fundraising';
import {
  TextingMetrics,
  CallingMetrics,
  DigitalAdsMetrics,
  SocialAdsMetrics,
  ChannelROI,
} from '@/components/outreach';
import { DashboardFilters, DashboardHeader } from '@/components/dashboard';
import { MetricCardSkeleton, ErrorState } from '@/components/ui';
import { useRealTimeData } from '@/lib/hooks/useRealTimeData';
import { getChannelROI } from '@/lib/data/mockOutreachData';

type DateRange = '24h' | '7d' | '30d' | 'custom';

export default function Home() {
  const [dateRange, setDateRange] = useState<DateRange>('7d');
  const [selectedCampaign, setSelectedCampaign] = useState<string | undefined>();
  const [hasError, setHasError] = useState(false);

  const {
    fundraisingMetrics,
    outreachMetrics,
    lastUpdated,
    isLoading,
    refresh,
  } = useRealTimeData({ interval: 10000, enabled: true });

  const channelROI = getChannelROI();

  const handleRetry = () => {
    setHasError(false);
    refresh();
  };

  // Get trend data based on selected date range
  const getTrendData = () => {
    switch (dateRange) {
      case '24h':
        return fundraisingMetrics.trends.daily.slice(-24);
      case '7d':
        return fundraisingMetrics.trends.daily.slice(-7);
      case '30d':
        return fundraisingMetrics.trends.daily;
      default:
        return fundraisingMetrics.trends.weekly;
    }
  };

  return (
    <DashboardLayout
      headerTitle="Blueroots Dashboard"
      headerSubtitle="Unified fundraising and outreach analytics"
    >
      <div className="space-y-6">
        {/* Dashboard Filters */}
        <DashboardFilters
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          selectedCampaign={selectedCampaign}
          onCampaignChange={setSelectedCampaign}
        />

        {/* Fundraising Section */}
        <div>
          <DashboardHeader
            title="Fundraising Overview"
            subtitle="Track your campaign performance and fundraising progress"
            lastUpdated={lastUpdated}
            onRefresh={refresh}
            isLoading={isLoading}
            showExport={true}
          />

          {/* Metric Cards */}
          {isLoading && !fundraisingMetrics ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <MetricCardSkeleton key={i} />
              ))}
            </div>
          ) : hasError ? (
            <ErrorState
              title="Failed to load fundraising data"
              message="Unable to fetch fundraising metrics. Please check your connection and try again."
              onRetry={handleRetry}
            />
          ) : (
            <MetricCards metrics={fundraisingMetrics} />
          )}

          {/* Goal Progress */}
          <GoalProgress metrics={fundraisingMetrics} />

          {/* Charts and Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <TrendChart
              data={getTrendData()}
              title="Donation Trends"
              period={dateRange === '24h' ? 'daily' : dateRange === '7d' ? 'daily' : 'weekly'}
            />
            <DonationBreakdown metrics={fundraisingMetrics} />
          </div>
        </div>

        {/* Outreach Analytics Section */}
        <div className="pt-8 border-t border-gray-200">
          <DashboardHeader
            title="Outreach Analytics"
            subtitle="See which outreach efforts are driving donations"
            lastUpdated={lastUpdated}
            onRefresh={refresh}
            isLoading={isLoading}
            showExport={true}
          />

          {/* Outreach Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            <TextingMetrics metrics={outreachMetrics.texting} />
            <CallingMetrics metrics={outreachMetrics.calling} />
            <DigitalAdsMetrics metrics={outreachMetrics.digitalAds} />
            <SocialAdsMetrics metrics={outreachMetrics.socialAds} />
          </div>

          {/* Channel ROI Comparison */}
          <div className="mt-6">
            <ChannelROI data={channelROI} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
