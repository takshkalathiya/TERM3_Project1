import React from 'react';

function SkeletonCard() {
  return (
    <div className="border border-gray-700 rounded-xl p-4 bg-gray-800/50 animate-pulse">
      <div className="h-5 bg-gray-700 rounded w-3/4 mb-3"></div>
      <div className="flex gap-2">
        <div className="h-6 bg-gray-700 rounded-full w-16"></div>
        <div className="h-6 bg-gray-700 rounded-full w-16"></div>
      </div>
    </div>
  );
}

export default SkeletonCard;