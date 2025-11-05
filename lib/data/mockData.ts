import { FundraisingMetrics } from '@/lib/types/metrics';
import { OutreachMetrics, ChannelROI } from '@/lib/types/outreach';

// Generate mock fundraising metrics data
export function getMockFundraisingMetrics(): FundraisingMetrics {
  const totalRaised = 125750;
  const goal = 200000;
  const uniqueDonors = 1248;
  const donationCount = 1856;
  const averageDonation = Math.round(totalRaised / donationCount);

  // Generate daily trend data (last 30 days)
  const dailyTrends = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return {
      date: date.toISOString().split('T')[0],
      amount: Math.floor(Math.random() * 5000) + 2000,
      count: Math.floor(Math.random() * 50) + 20,
    };
  });

  // Generate weekly trend data (last 12 weeks)
  const weeklyTrends = Array.from({ length: 12 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (11 - i) * 7);
    return {
      date: date.toISOString().split('T')[0],
      amount: Math.floor(Math.random() * 15000) + 8000,
      count: Math.floor(Math.random() * 200) + 100,
    };
  });

  // Generate monthly trend data (last 6 months)
  const monthlyTrends = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - i));
    return {
      date: date.toISOString().split('T')[0],
      amount: Math.floor(Math.random() * 50000) + 30000,
      count: Math.floor(Math.random() * 500) + 300,
    };
  });

  return {
    totalRaised,
    averageDonation,
    uniqueDonors,
    goal,
    goalProgress: Math.round((totalRaised / goal) * 100),
    donationCount,
    breakdown: {
      oneTime: Math.round(totalRaised * 0.65),
      recurring: Math.round(totalRaised * 0.25),
      multiCampaign: Math.round(totalRaised * 0.07),
      vertical: Math.round(totalRaised * 0.03),
    },
    trends: {
      daily: dailyTrends,
      weekly: weeklyTrends,
      monthly: monthlyTrends,
    },
  };
}

// Helper function to format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Helper function to format numbers with commas
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

