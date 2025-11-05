'use client';

import React from 'react';
import Card from './Card';

interface LoadingStateProps {
  message?: string;
  className?: string;
}

export default function LoadingState({
  message = 'Loading data...',
  className = '',
}: LoadingStateProps) {
  return (
    <Card className={className}>
      <div className="flex flex-col items-center justify-center py-12">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
        <p className="text-sm text-gray-600">{message}</p>
      </div>
    </Card>
  );
}

