'use client';

import { useState, useEffect, useCallback } from 'react';
import { FundraisingMetrics } from '@/lib/types/metrics';
import { OutreachMetrics } from '@/lib/types/outreach';
import { getMockFundraisingMetrics } from '@/lib/data/mockData';
import { getMockOutreachMetrics } from '@/lib/data/mockOutreachData';

interface UseRealTimeDataOptions {
  interval?: number; // milliseconds
  enabled?: boolean;
}

interface UseRealTimeDataReturn {
  fundraisingMetrics: FundraisingMetrics;
  outreachMetrics: OutreachMetrics;
  lastUpdated: Date;
  isLoading: boolean;
  refresh: () => void;
}

export function useRealTimeData(
  options: UseRealTimeDataOptions = {}
): UseRealTimeDataReturn {
  const { interval = 10000, enabled = true } = options;

  const [fundraisingMetrics, setFundraisingMetrics] = useState<FundraisingMetrics>(
    getMockFundraisingMetrics()
  );
  const [outreachMetrics, setOutreachMetrics] = useState<OutreachMetrics>(
    getMockOutreachMetrics()
  );
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isLoading, setIsLoading] = useState(false);

  const refresh = useCallback(() => {
    setIsLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      // Generate new mock data with slight variations
      const newFundraising = getMockFundraisingMetrics();
      const newOutreach = getMockOutreachMetrics();
      
      // Add small random variations to simulate real-time updates
      const variation = 0.02; // 2% variation
      newFundraising.totalRaised = Math.round(
        newFundraising.totalRaised * (1 + (Math.random() - 0.5) * variation)
      );
      newFundraising.uniqueDonors = Math.round(
        newFundraising.uniqueDonors * (1 + (Math.random() - 0.5) * variation)
      );
      
      setFundraisingMetrics(newFundraising);
      setOutreachMetrics(newOutreach);
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const intervalId = setInterval(() => {
      setIsLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        const newFundraising = getMockFundraisingMetrics();
        const newOutreach = getMockOutreachMetrics();
        
        // Add small random variations to simulate real-time updates
        const variation = 0.02; // 2% variation
        newFundraising.totalRaised = Math.round(
          newFundraising.totalRaised * (1 + (Math.random() - 0.5) * variation)
        );
        newFundraising.uniqueDonors = Math.round(
          newFundraising.uniqueDonors * (1 + (Math.random() - 0.5) * variation)
        );
        
        setFundraisingMetrics(newFundraising);
        setOutreachMetrics(newOutreach);
        setLastUpdated(new Date());
        setIsLoading(false);
      }, 500);
    }, interval);

    return () => clearInterval(intervalId);
  }, [enabled, interval]);

  return {
    fundraisingMetrics,
    outreachMetrics,
    lastUpdated,
    isLoading,
    refresh,
  };
}

