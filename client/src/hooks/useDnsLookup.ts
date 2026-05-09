import { useState, useCallback } from "react";

export interface MxRecord {
  priority: number;
  exchange: string;
}

export interface DnsResult {
  domain: string;
  aRecords: string[];
  mxRecords: MxRecord[];
  txtRecords: string[];
  nsRecords: string[];
  cnameRecords: string[];
  dmarcRecord: string | null;
  spfRecord: string | null;
  dnsProvider: string;
  emailProvider: string;
}

export type LookupStatus = "idle" | "loading" | "success" | "error";

export function useDnsLookup() {
  const [status, setStatus] = useState<LookupStatus>("idle");
  const [data, setData] = useState<DnsResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const lookup = useCallback(async (domain: string) => {
    const clean = domain
      .replace(/^https?:\/\//, "")
      .replace(/\/.*$/, "")
      .trim()
      .toLowerCase();

    if (!clean) return;

    setStatus("loading");
    setData(null);
    setError(null);

    try {
      const res = await fetch(`/api/lookup?domain=${encodeURIComponent(clean)}`);
      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Lookup failed");
        setStatus("error");
        return;
      }

      setData(json as DnsResult);
      setStatus("success");
    } catch (err) {
      setError("Network error — could not reach the API");
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setData(null);
    setError(null);
  }, []);

  return { status, data, error, lookup, reset };
}
