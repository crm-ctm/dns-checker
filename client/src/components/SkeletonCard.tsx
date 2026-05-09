import React from "react";

interface SkeletonCardProps {
  index: number;
}

export default function SkeletonCard({ index }: SkeletonCardProps) {
  return (
    <div
      className="card p-5"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Icon + label row */}
      <div className="flex items-center gap-2 mb-4">
        <div
          className="shimmer rounded-lg"
          style={{ width: 32, height: 32, flexShrink: 0 }}
        />
        <div
          className="shimmer rounded"
          style={{ width: 80, height: 10, borderRadius: 4 }}
        />
      </div>

      {/* Value lines */}
      <div className="space-y-2">
        <div
          className="shimmer rounded"
          style={{ width: "85%", height: 14, borderRadius: 4 }}
        />
        <div
          className="shimmer rounded"
          style={{ width: "60%", height: 14, borderRadius: 4 }}
        />
      </div>
    </div>
  );
}
