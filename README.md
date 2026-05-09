# Domain Whisperer — DNS & Email Intelligence Tool

A full-stack DNS & Email Intelligence tool built for Click Track Marketing (CTM). Enter any domain to instantly see where it's hosted, who handles its email, and a complete breakdown of DNS records.

## Features

- DNS host / nameserver provider detection
- Email host / MX provider detection
- MX, SPF, DMARC, A, CNAME, NS, and TXT record lookup
- SPF & DMARC validation with policy badges
- Copy-to-clipboard on all record values
- Collapsible TXT records
- Skeleton loading states with shimmer animation
- Staggered result card animations
- Keyboard shortcut: `Esc` to clear results

## Tech Stack

- **Frontend:** React + Vite + TypeScript + Tailwind CSS
- **Backend:** Node.js + Express
- **DNS:** Node's built-in `dns/promises` module

## Development

```bash
# Install all dependencies
npm run install:all

# Start dev servers (client + server concurrently)
npm run dev
```

Client runs at `http://localhost:5173`, API at `http://localhost:3001`.

## Build

```bash
npm run build
```

## API

`GET /api/lookup?domain=example.com`

Returns a JSON object with DNS records, detected providers, SPF/DMARC records.
