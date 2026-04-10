import React from 'react';
import { BarChart3 } from 'lucide-react';

const Statistics = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col items-center justify-center py-20">
        <BarChart3 size={64} className="text-[#888888] mb-6" />
        <h1 className="font-heading text-4xl sm:text-5xl tracking-tighter uppercase font-black text-white mb-4">
          STATISTICS
        </h1>
        <p className="text-[#888888] text-center max-w-md">
          Advanced statistics and analytics features coming soon.
        </p>
      </div>
    </div>
  );
};

export default Statistics;
