'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { TrendData } from '@/lib/types/metrics';
import { formatCurrency } from '@/lib/data/mockData';
import { Card } from '@/components/ui';

interface TrendChartProps {
  data: TrendData[];
  title: string;
  period: 'daily' | 'weekly' | 'monthly';
}

export default function TrendChart({ data, title, period }: TrendChartProps) {
  // Format data for chart
  const chartData = data.map((item) => ({
    date: new Date(item.date).toLocaleDateString('en-US', {
      month: 'short',
      day: period === 'daily' ? 'numeric' : undefined,
    }),
    amount: item.amount,
    count: item.count,
    fullDate: item.date,
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">
            {new Date(payload[0].payload.fullDate).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Amount:</span>{' '}
            {formatCurrency(payload[0].value)}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Donations:</span> {payload[1].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card title={title} subtitle={`${period} trends`}>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="date"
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
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
              iconType="line"
            />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#60A5FA"
              strokeWidth={2}
              dot={{ fill: '#60A5FA', r: 4 }}
              activeDot={{ r: 6 }}
              name="Amount ($)"
            />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#10B981"
              strokeWidth={2}
              dot={{ fill: '#10B981', r: 4 }}
              activeDot={{ r: 6 }}
              name="Donations"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

