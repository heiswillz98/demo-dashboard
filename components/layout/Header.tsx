import React from 'react';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export default function Header({ title = "Blueroots Dashboard", subtitle }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">{title}</h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-gray-600 mt-1 truncate">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-2 sm:gap-4 ml-4">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-semibold">CM</span>
              </div>
              <span className="text-sm text-gray-700 whitespace-nowrap">Campaign Manager</span>
            </div>
            <div className="sm:hidden w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
              <span className="text-white text-xs font-semibold">CM</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

