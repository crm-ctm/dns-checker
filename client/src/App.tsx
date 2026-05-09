import React, { useRef, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ResultCard from "./components/ResultCard";
import SkeletonCard from "./components/SkeletonCard";
import RecordList from "./components/RecordList";
import Footer from "./components/Footer";
import { useDnsLookup } from "./hooks/useDnsLookup";
import {
  parseDmarcPolicy,
  dmarcBadgeVariant,
  dmarcBadgeLabel,
  formatMxRecord,
} from "./utils/formatters";

export default function App() {
  const { status, data, error, lookup, reset } = useDnsLookup();
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success" && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [status]);

  const dmarcPolicy = data ? parseDmarcPolicy(data.dmarcRecord) : "missing";

  const mxDisplay = data
    ? data.mxRecords
        .slice()
        .sort((a, b) => a.priority - b.priority)
        .map((r) => formatMxRecord(r.priority, r.exchange))
    : [];

  const nonSpfTxt = data
    ? data.txtRecords.filter((r) => !r.startsWith("v=spf1"))
    : [];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#0A0A0F" }}>
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-10">
          <p
            className="mb-3 uppercase tracking-widest"
            style={{
              fontSize: 12,
              color: "#6C63FF",
              fontFamily: "'DM Mono', monospace",
              letterSpacing: "0.15em",
            }}
          >
            Where is this domain hosted?
          </p>
          <h1
            className="font-syne font-bold mb-4"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(36px, 6vw, 52px)",
              color: "#F0F0F8",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Domain Whisperer
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "#8888AA",
              fontFamily: "'DM Mono', monospace",
              maxWidth: 580,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Enter any domain to reveal its DNS provider, email host, MX records,
            SPF, DMARC, and full record breakdown.
          </p>
        </div>

        {/* Search */}
        <div className="mb-12">
          <SearchBar onSearch={lookup} loading={status === "loading"} onReset={reset} />
        </div>

        {/* Loading skeletons */}
        {status === "loading" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <SkeletonCard key={i} index={i} />
            ))}
          </div>
        )}

        {/* Error state */}
        {status === "error" && (
          <div
            className="card p-6 flex items-start gap-4 max-w-lg mx-auto fade-slide-up"
            style={{ borderColor: "rgba(240, 82, 82, 0.3)" }}
          >
            <div
              className="flex items-center justify-center rounded-lg flex-shrink-0"
              style={{ width: 36, height: 36, backgroundColor: "rgba(240,82,82,0.12)", color: "#F05252" }}
            >
              <AlertIcon />
            </div>
            <div>
              <p
                className="font-medium mb-1"
                style={{ color: "#F05252", fontFamily: "'DM Mono', monospace", fontSize: 14 }}
              >
                Lookup Failed
              </p>
              <p style={{ color: "#8888AA", fontFamily: "'DM Mono', monospace", fontSize: 13 }}>
                {error}
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        {status === "success" && data && (
          <div ref={resultsRef}>
            <div className="flex items-center gap-3 mb-6">
              <span
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 18,
                  color: "#F0F0F8",
                  fontWeight: 700,
                }}
              >
                {data.domain}
              </span>
              <span className="badge badge-green">Resolved</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* 1. DNS Host */}
              <ResultCard
                index={0}
                icon={<GlobeIcon />}
                iconColor="#6C63FF"
                label="DNS Host"
              >
                <ProviderValue value={data.dnsProvider} />
              </ResultCard>

              {/* 2. Email Host */}
              <ResultCard
                index={1}
                icon={<EnvelopeIcon />}
                iconColor="#22D3A5"
                label="Email Host"
              >
                <ProviderValue value={data.emailProvider} />
              </ResultCard>

              {/* 3. MX Records */}
              <ResultCard
                index={2}
                icon={<AtSignIcon />}
                iconColor="#F5A623"
                label="MX Records"
              >
                {mxDisplay.length > 0 ? (
                  <RecordList items={mxDisplay} />
                ) : (
                  <span style={{ color: "#F5A623", fontFamily: "'DM Mono', monospace", fontSize: 13 }}>
                    No MX records found
                  </span>
                )}
              </ResultCard>

              {/* 4. SPF */}
              <ResultCard
                index={3}
                icon={<ShieldCheckIcon />}
                iconColor={data.spfRecord ? "#22D3A5" : "#F05252"}
                label="SPF"
                badge={
                  <span className={`badge ${data.spfRecord ? "badge-green" : "badge-red"}`}>
                    {data.spfRecord ? "PASS" : "MISSING"}
                  </span>
                }
              >
                {data.spfRecord ? (
                  <RecordList items={[data.spfRecord]} />
                ) : (
                  <span style={{ color: "#F05252", fontFamily: "'DM Mono', monospace", fontSize: 13 }}>
                    No SPF record found
                  </span>
                )}
              </ResultCard>

              {/* 5. DMARC */}
              <ResultCard
                index={4}
                icon={<ShieldIcon />}
                iconColor={
                  dmarcPolicy === "reject"
                    ? "#22D3A5"
                    : dmarcPolicy === "quarantine"
                    ? "#F5A623"
                    : "#F05252"
                }
                label="DMARC"
                badge={
                  <span
                    className={`badge badge-${dmarcBadgeVariant(dmarcPolicy)}`}
                  >
                    {dmarcBadgeLabel(dmarcPolicy)}
                  </span>
                }
              >
                {data.dmarcRecord ? (
                  <RecordList items={[data.dmarcRecord]} />
                ) : (
                  <span style={{ color: "#F05252", fontFamily: "'DM Mono', monospace", fontSize: 13 }}>
                    No DMARC record found
                  </span>
                )}
              </ResultCard>

              {/* 6. A Records */}
              <ResultCard
                index={5}
                icon={<ServerIcon />}
                iconColor="#8888AA"
                label="A Records (IP)"
              >
                <RecordList items={data.aRecords} emptyText="No A records found" emptyColor="#F5A623" />
              </ResultCard>

              {/* 7. CNAME */}
              <ResultCard
                index={6}
                icon={<ArrowRightIcon />}
                iconColor="#8888AA"
                label="CNAME"
              >
                <RecordList items={data.cnameRecords} emptyText="None" />
              </ResultCard>

              {/* 8. TXT Records */}
              <ResultCard
                index={7}
                icon={<FileTextIcon />}
                iconColor="#8888AA"
                label="TXT Records"
              >
                <RecordList
                  items={nonSpfTxt}
                  collapsible
                  collapseAfter={3}
                  emptyText="No additional TXT records"
                />
              </ResultCard>

              {/* 9. NS Records */}
              <ResultCard
                index={8}
                icon={<NetworkIcon />}
                iconColor="#6C63FF"
                label="Nameservers"
              >
                <RecordList items={data.nsRecords} emptyText="No NS records found" emptyColor="#F5A623" />
              </ResultCard>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

function ProviderValue({ value }: { value: string }) {
  const isUnknown = value === "Unknown" || value === "No Email Host";
  return (
    <span
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: 15,
        color: isUnknown ? "#4A4A6A" : "#F0F0F8",
        fontWeight: isUnknown ? 400 : 500,
      }}
    >
      {value}
    </span>
  );
}

// --- Icons (inline SVGs) ---

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}

function AtSignIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
      <line x1="6" y1="6" x2="6.01" y2="6"/>
      <line x1="6" y1="18" x2="6.01" y2="18"/>
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  );
}

function FileTextIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  );
}

function NetworkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="6" rx="1"/>
      <rect x="16" y="16" width="6" height="6" rx="1"/>
      <rect x="2" y="16" width="6" height="6" rx="1"/>
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  );
}
