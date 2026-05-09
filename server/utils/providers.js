const dnsProviders = {
  "cloudflare": "Cloudflare",
  "awsdns": "AWS Route 53",
  "domaincontrol": "GoDaddy",
  "googledomains": "Google Domains",
  "google.com": "Google Domains",
  "registrar-servers": "Namecheap",
  "name.com": "Name.com",
  "nsone": "NS1",
  "ultradns": "UltraDNS",
  "dnsmadeeasy": "DNS Made Easy",
  "azure-dns": "Azure DNS",
  "dnsimple": "DNSimple",
  "hover": "Hover",
  "wpengine": "WP Engine",
  "siteground": "SiteGround",
  "digitalocean": "DigitalOcean",
  "linode": "Akamai/Linode",
  "squarespace": "Squarespace",
  "wixdns": "Wix",
};

const emailProviders = {
  "google": "Google Workspace",
  "googlemail": "Google Workspace",
  "outlook": "Microsoft 365",
  "hotmail": "Microsoft 365",
  "microsoft": "Microsoft 365",
  "protection.outlook": "Microsoft 365",
  "zoho": "Zoho Mail",
  "mailgun": "Mailgun",
  "sendgrid": "SendGrid",
  "proofpoint": "Proofpoint",
  "pphosted": "Proofpoint",
  "mimecast": "Mimecast",
  "mailchimp": "Mailchimp Transactional",
  "amazonses": "Amazon SES",
  "messagelabs": "Symantec Email Security",
  "yahoodns": "Yahoo Mail",
  "icloud": "Apple iCloud Mail",
  "fastmail": "Fastmail",
  "mailhostbox": "MailHostBox",
  "bluehost": "Bluehost",
  "hostgator": "HostGator",
  "godaddy": "GoDaddy Email",
  "secureserver": "GoDaddy Email",
  "rackspace": "Rackspace Email",
  "emailsrvr": "Rackspace Email",
  "shopify": "Shopify",
  "hubspot": "HubSpot",
};

function detectDnsProvider(nsRecords) {
  if (!nsRecords || nsRecords.length === 0) return "Unknown";
  const ns = nsRecords[0].toLowerCase();
  for (const [key, value] of Object.entries(dnsProviders)) {
    if (ns.includes(key)) return value;
  }
  return "Unknown";
}

function detectEmailProvider(mxRecords) {
  if (!mxRecords || mxRecords.length === 0) return "No Email Host";
  const sortedMx = [...mxRecords].sort((a, b) => a.priority - b.priority);
  const primaryMx = sortedMx[0].exchange.toLowerCase();
  for (const [key, value] of Object.entries(emailProviders)) {
    if (primaryMx.includes(key)) return value;
  }
  return "Unknown";
}

module.exports = { detectDnsProvider, detectEmailProvider };
