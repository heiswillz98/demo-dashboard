'use client';

import React from 'react';
import { ExportButton } from '@/components/ui';

interface ExportControlsProps {
  className?: string;
}

export default function ExportControls({ className = '' }: ExportControlsProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <ExportButton format="CSV" />
      <ExportButton format="PDF" />
    </div>
  );
}

