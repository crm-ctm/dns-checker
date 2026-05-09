import React, { useRef, useState, useEffect } from "react";

interface SearchBarProps {
  onSearch: (domain: string) => void;
  loading: boolean;
  onReset: () => void;
}

export default function SearchBar({ onSearch, loading, onReset }: SearchBarProps) {
  const [value, setValue] = useState("");
  const [shaking, setShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setValue("");
        onReset();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onReset]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const clean = value
      .replace(/^https?:\/\//, "")
      .replace(/\/.*$/, "")
      .trim()
      .toLowerCase();

    if (!clean) {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      inputRef.current?.focus();
      return;
    }
    onSearch(clean);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. example.com"
            disabled={loading}
            className={`search-input w-full px-4 py-3.5 rounded-xl text-sm bg-surface text-text-primary placeholder-text-muted font-mono transition-all duration-200 disabled:opacity-60 ${shaking ? "shake" : ""}`}
            style={{
              fontFamily: "'DM Mono', monospace",
              backgroundColor: "#12121A",
              border: "1px solid rgba(108, 99, 255, 0.3)",
              color: "#F0F0F8",
              fontSize: "14px",
            }}
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-5 py-3.5 rounded-xl font-mono text-sm font-medium transition-all duration-200 disabled:opacity-70"
          style={{
            backgroundColor: loading ? "#4A4180" : "#6C63FF",
            color: "white",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "'DM Mono', monospace",
            minWidth: "130px",
            justifyContent: "center",
          }}
          onMouseEnter={(e) => {
            if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#8B84FF";
          }}
          onMouseLeave={(e) => {
            if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#6C63FF";
          }}
        >
          {loading ? (
            <>
              <SpinnerIcon />
              <span className="scan-pulse">Scanning...</span>
            </>
          ) : (
            <>
              <RadarIcon />
              Lookup
            </>
          )}
        </button>
      </div>
      <p className="mt-2 text-center text-xs" style={{ color: "#4A4A6A", fontFamily: "'DM Mono', monospace" }}>
        Press <kbd style={{ background: "rgba(255,255,255,0.07)", padding: "1px 5px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.1)" }}>Esc</kbd> to clear results
      </p>
    </form>
  );
}

function RadarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2"/>
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/>
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className="animate-spin"
      style={{ animation: "spin 0.8s linear infinite" }}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
  );
}
