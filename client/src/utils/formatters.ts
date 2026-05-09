export function parseDmarcPolicy(dmarc: string | null): "reject" | "quarantine" | "none" | "missing" {
  if (!dmarc) return "missing";
  const match = dmarc.match(/p=([a-z]+)/i);
  if (!match) return "missing";
  const policy = match[1].toLowerCase();
  if (policy === "reject") return "reject";
  if (policy === "quarantine") return "quarantine";
  return "none";
}

export function dmarcBadgeVariant(policy: ReturnType<typeof parseDmarcPolicy>): "green" | "amber" | "red" {
  if (policy === "reject") return "green";
  if (policy === "quarantine") return "amber";
  return "red";
}

export function dmarcBadgeLabel(policy: ReturnType<typeof parseDmarcPolicy>): string {
  if (policy === "missing") return "MISSING";
  return `p=${policy}`;
}

export function formatMxRecord(priority: number, exchange: string): string {
  return `[${priority}] ${exchange}`;
}

export function cleanDomain(input: string): string {
  return input
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .trim()
    .toLowerCase();
}
