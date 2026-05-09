const express = require("express");
const dns = require("dns/promises");
const { detectDnsProvider, detectEmailProvider } = require("../utils/providers");

const router = express.Router();

function extractSpf(txtRecords) {
  for (const record of txtRecords) {
    const joined = Array.isArray(record) ? record.join("") : record;
    if (joined.startsWith("v=spf1")) return joined;
  }
  return null;
}

function extractDmarc(txtRecords) {
  for (const record of txtRecords) {
    const joined = Array.isArray(record) ? record.join("") : record;
    if (joined.startsWith("v=DMARC1")) return joined;
  }
  return null;
}

router.get("/", async (req, res) => {
  const { domain } = req.query;

  if (!domain || typeof domain !== "string") {
    return res.status(400).json({ error: "Domain parameter is required" });
  }

  const clean = domain
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .trim()
    .toLowerCase();

  if (!clean || !/^[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?(\.[a-z]{2,})+$/.test(clean)) {
    return res.status(400).json({ error: "Invalid domain name" });
  }

  try {
    const [aResult, mxResult, txtResult, nsResult, cnameResult, dmarcResult] =
      await Promise.allSettled([
        dns.resolve4(clean),
        dns.resolveMx(clean),
        dns.resolveTxt(clean),
        dns.resolveNs(clean),
        dns.resolveCname(clean),
        dns.resolveTxt(`_dmarc.${clean}`),
      ]);

    const aRecords = aResult.status === "fulfilled" ? aResult.value : [];
    const mxRecords = mxResult.status === "fulfilled" ? mxResult.value : [];
    const txtRecordsRaw = txtResult.status === "fulfilled" ? txtResult.value : [];
    const nsRecords = nsResult.status === "fulfilled" ? nsResult.value : [];
    const cnameRecords = cnameResult.status === "fulfilled" ? cnameResult.value : [];
    const dmarcRaw = dmarcResult.status === "fulfilled" ? dmarcResult.value : [];

    const spfRecord = extractSpf(txtRecordsRaw);
    const dmarcRecord = extractDmarc(dmarcRaw) || extractDmarc(txtRecordsRaw);

    const txtRecords = txtRecordsRaw.map((r) =>
      Array.isArray(r) ? r.join("") : r
    );

    const dnsProvider = detectDnsProvider(nsRecords);
    const emailProvider = detectEmailProvider(mxRecords);

    if (
      aRecords.length === 0 &&
      mxRecords.length === 0 &&
      nsRecords.length === 0 &&
      txtRecords.length === 0
    ) {
      return res.status(404).json({ error: "Domain not found or no DNS records exist" });
    }

    return res.json({
      domain: clean,
      aRecords,
      mxRecords,
      txtRecords,
      nsRecords,
      cnameRecords,
      dmarcRecord,
      spfRecord,
      dnsProvider,
      emailProvider,
    });
  } catch (err) {
    return res.status(500).json({ error: "DNS lookup failed", details: err.message });
  }
});

module.exports = router;
