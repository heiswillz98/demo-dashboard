'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { ChannelROI as ChannelROIType } from '@/lib/types/outreach';
import { Card } from '@/components/ui';
import { formatCurrency } from '@/lib/data/mockData';

interface ChannelROIProps {
  data: ChannelROIType[];
}

const COLORS = ['#60A5FA', '#10B981', '#A78BFA', '#F59E0B'];

export default function ChannelROI({ data }: ChannelROIProps) {
  const chartData = data.map((item) => ({
    channel: item.channel,
    roi: parseFloat(item.roi.toFixed(2)),
    donations: item.donations,
    spend: item.spend,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">
            {data.channel}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">ROI:</span> ${data.roi.toFixed(2)} per $1 spent
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Donations:</span> {formatCurrency(data.donations)}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Spend:</span> {formatCurrency(data.spend)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card title="Channel ROI Comparison" subtitle="Dollars raised per dollar spent">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="channel"
              stroke="#6B7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#6B7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="roi" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.map((item, index) => (
          <div key={item.channel} className="text-center">
            <p className="text-xs text-gray-600 mb-1">{item.channel}</p>
            <p className="text-lg font-bold" style={{ color: COLORS[index % COLORS.length] }}>
              ${item.roi.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500">per $1 spent</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

