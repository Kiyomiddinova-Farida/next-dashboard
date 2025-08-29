"use client"
import { memo } from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-lg border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Next
        </h1>
      </div>
    </header>
  );
};

export default memo(Header);