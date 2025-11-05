import { OutreachMetrics, ChannelROI } from '@/lib/types/outreach';

// Generate mock outreach analytics data
export function getMockOutreachMetrics(): OutreachMetrics {
  const textingDonations = 12500;
  const textingSpend = 2500;
  
  const callingDonations = 8500;
  const callingSpend = 3200;
  
  const digitalAdsDonations = 18500;
  const digitalAdsSpend = 4500;
  
  const socialAdsDonations = 9800;
  const socialAdsSpend = 1800;

  return {
    texting: {
      messagesSent: 45230,
      responses: 8920,
      responseRate: 19.7,
      optOuts: 450,
      attributedDonations: 156,
      donationAmount: textingDonations,
    },
    calling: {
      callsAttempted: 12340,
      connects: 3420,
      connectionRate: 27.7,
      pledges: 890,
      attributedDonations: 98,
      donationAmount: callingDonations,
    },
    digitalAds: {
      impressions: 1250000,
      clicks: 12450,
      clickThroughRate: 1.0,
      conversions: 234,
      costPerDonation: 19.23,
      totalSpend: digitalAdsSpend,
      attributedDonations: 234,
      donationAmount: digitalAdsDonations,
    },
    socialAds: {
      postsAdUnits: 45,
      engagements: 5670,
      engagementRate: 12.5,
      linkClicks: 2340,
      attributedDonations: 187,
      donationAmount: socialAdsDonations,
    },
  };
}

// Calculate ROI for each channel
export function getChannelROI(): ChannelROI[] {
  const metrics = getMockOutreachMetrics();
  
  return [
    {
      channel: 'Texting',
      spend: 2500,
      donations: metrics.texting.donationAmount,
      roi: metrics.texting.donationAmount / 2500,
      donationCount: metrics.texting.attributedDonations,
    },
    {
      channel: 'Calling',
      spend: 3200,
      donations: metrics.calling.donationAmount,
      roi: metrics.calling.donationAmount / 3200,
      donationCount: metrics.calling.attributedDonations,
    },
    {
      channel: 'Digital Ads',
      spend: metrics.digitalAds.totalSpend,
      donations: metrics.digitalAds.donationAmount,
      roi: metrics.digitalAds.donationAmount / metrics.digitalAds.totalSpend,
      donationCount: metrics.digitalAds.attributedDonations,
    },
    {
      channel: 'Social Ads',
      spend: 1800,
      donations: metrics.socialAds.donationAmount,
      roi: metrics.socialAds.donationAmount / 1800,
      donationCount: metrics.socialAds.attributedDonations,
    },
  ];
}

