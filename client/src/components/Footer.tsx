import React, { useState } from "react";

const CTM_LOGO_URL =
  "https://domain-whisperer-tool.lovable.app/assets/clicktrack-logo-BhBErWnp.png";

export default function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer
      className="mt-20 py-10 text-center"
      style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
    >
      <div className="flex flex-col items-center gap-3">
        {logoFailed ? (
          <span
            className="text-white text-sm"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Click Track Marketing
          </span>
        ) : (
          <img
            src={CTM_LOGO_URL}
            alt="Click Track Marketing"
            className="h-6 w-auto opacity-60"
            onError={() => setLogoFailed(true)}
          />
        )}

        <p
          style={{
            fontSize: 13,
            color: "#4A4A6A",
            fontFamily: "'DM Mono', monospace",
          }}
        >
          © 2026 Click Track Marketing. All rights reserved.
        </p>

        <a
          href="https://clicktrackmarketing.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: 12,
            color: "#6C63FF",
            fontFamily: "'DM Mono', monospace",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#8B84FF")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#6C63FF")}
        >
          Powered by Click Track Marketing ↗
        </a>
      </div>
    </footer>
  );
}
