export interface OutreachMetrics {
  texting: TextingMetrics;
  calling: CallingMetrics;
  digitalAds: DigitalAdsMetrics;
  socialAds: SocialAdsMetrics;
}

export interface TextingMetrics {
  messagesSent: number;
  responses: number;
  responseRate: number; // percentage
  optOuts: number;
  attributedDonations: number;
  donationAmount: number;
}

export interface CallingMetrics {
  callsAttempted: number;
  connects: number;
  connectionRate: number; // percentage
  pledges: number;
  attributedDonations: number;
  donationAmount: number;
}

export interface DigitalAdsMetrics {
  impressions: number;
  clicks: number;
  clickThroughRate: number; // percentage
  conversions: number;
  costPerDonation: number;
  totalSpend: number;
  attributedDonations: number;
  donationAmount: number;
}

export interface SocialAdsMetrics {
  postsAdUnits: number;
  engagements: number; // likes, shares, comments
  engagementRate: number; // percentage
  linkClicks: number;
  attributedDonations: number;
  donationAmount: number;
}

export interface ChannelROI {
  channel: string;
  spend: number;
  donations: number;
  roi: number; // dollars raised per dollar spent
  donationCount: number;
}

