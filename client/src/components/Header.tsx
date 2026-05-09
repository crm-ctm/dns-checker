import React, { useState } from "react";

const CTM_LOGO_URL =
  "https://domain-whisperer-tool.lovable.app/assets/clicktrack-logo-BhBErWnp.png";

export default function Header() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        backgroundColor: "rgba(10,10,15,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          {logoFailed ? (
            <span
              className="text-white text-sm font-mono"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Click Track Marketing
            </span>
          ) : (
            <img
              src={CTM_LOGO_URL}
              alt="Click Track Marketing"
              className="h-7 w-auto"
              onError={() => setLogoFailed(true)}
            />
          )}
        </div>

        {/* Center badge */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <span
            className="badge badge-violet"
            style={{ letterSpacing: "0.15em", fontSize: "11px" }}
          >
            Domain Intelligence
          </span>
        </div>
      </div>
    </header>
  );
}
