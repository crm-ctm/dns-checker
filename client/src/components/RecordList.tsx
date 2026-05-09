import React, { useState } from "react";

interface RecordListProps {
  items: string[];
  collapsible?: boolean;
  collapseAfter?: number;
  emptyText?: string;
  emptyColor?: string;
}

export default function RecordList({
  items,
  collapsible = false,
  collapseAfter = 3,
  emptyText = "None",
  emptyColor = "#8888AA",
}: RecordListProps) {
  const [expanded, setExpanded] = useState(false);

  if (items.length === 0) {
    return (
      <span style={{ color: emptyColor, fontFamily: "'DM Mono', monospace", fontSize: 13 }}>
        {emptyText}
      </span>
    );
  }

  const visible = collapsible && !expanded ? items.slice(0, collapseAfter) : items;
  const hiddenCount = items.length - collapseAfter;

  return (
    <div className="space-y-1">
      {visible.map((item, i) => (
        <RecordRow key={i} value={item} />
      ))}
      {collapsible && !expanded && hiddenCount > 0 && (
        <button
          onClick={() => setExpanded(true)}
          className="text-xs mt-1 transition-colors"
          style={{
            color: "#6C63FF",
            fontFamily: "'DM Mono', monospace",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#8B84FF")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#6C63FF")}
        >
          Show {hiddenCount} more record{hiddenCount > 1 ? "s" : ""} ↓
        </button>
      )}
      {collapsible && expanded && items.length > collapseAfter && (
        <button
          onClick={() => setExpanded(false)}
          className="text-xs mt-1 transition-colors"
          style={{
            color: "#6C63FF",
            fontFamily: "'DM Mono', monospace",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#8B84FF")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#6C63FF")}
        >
          Show less ↑
        </button>
      )}
    </div>
  );
}

function RecordRow({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="record-row flex items-start gap-2 group">
      <span
        className="flex-1 break-all"
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 12,
          color: "#F0F0F8",
          lineHeight: "1.6",
        }}
      >
        {value}
      </span>
      <button
        onClick={handleCopy}
        className="copy-btn flex-shrink-0 mt-0.5 transition-colors"
        title="Copy to clipboard"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "1px 3px",
          color: copied ? "#22D3A5" : "#4A4A6A",
        }}
      >
        {copied ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        )}
      </button>
    </div>
  );
}
