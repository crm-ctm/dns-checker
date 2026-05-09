import React from "react";

interface ResultCardProps {
  index: number;
  icon: React.ReactNode;
  iconColor: string;
  label: string;
  children: React.ReactNode;
  badge?: React.ReactNode;
}

export default function ResultCard({
  index,
  icon,
  iconColor,
  label,
  children,
  badge,
}: ResultCardProps) {
  return (
    <div
      className="card p-5 fade-slide-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="flex items-center justify-center rounded-lg flex-shrink-0"
            style={{
              width: 32,
              height: 32,
              backgroundColor: `${iconColor}18`,
              color: iconColor,
            }}
          >
            {icon}
          </div>
          <span
            className="uppercase tracking-widest"
            style={{
              fontSize: 10,
              color: "#4A4A6A",
              fontFamily: "'DM Mono', monospace",
              letterSpacing: "0.12em",
            }}
          >
            {label}
          </span>
        </div>
        {badge && <div className="flex-shrink-0">{badge}</div>}
      </div>

      <div className="mt-1">{children}</div>
    </div>
  );
}
