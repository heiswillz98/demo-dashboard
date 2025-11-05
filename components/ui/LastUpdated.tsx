'use client';

import React from 'react';

interface LastUpdatedProps {
  timestamp: Date;
  className?: string;
}

export default function LastUpdated({ timestamp, className = '' }: LastUpdatedProps) {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diff < 10) return 'Just now';
    if (diff < 60) return `${diff} seconds ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const isStale = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    return diff > 30;
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`w-2 h-2 rounded-full ${isStale(timestamp) ? 'bg-amber-500' : 'bg-green-500'}`} />
      <span className="text-xs text-gray-600">
        Last updated: {formatTime(timestamp)}
      </span>
    </div>
  );
}

