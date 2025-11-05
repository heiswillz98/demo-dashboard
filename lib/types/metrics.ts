export interface FundraisingMetrics {
  totalRaised: number;
  averageDonation: number;
  uniqueDonors: number;
  goal: number;
  goalProgress: number; // percentage
  donationCount: number;
  breakdown: {
    oneTime: number;
    recurring: number;
    multiCampaign: number;
    vertical: number;
  };
  trends: {
    daily: TrendData[];
    weekly: TrendData[];
    monthly: TrendData[];
  };
}

export interface TrendData {
  date: string;
  amount: number;
  count: number;
}

export interface DonationType {
  type: 'one-time' | 'recurring' | 'multi-campaign' | 'vertical';
  amount: number;
  percentage: number;
}

