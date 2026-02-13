# WebMCP Readiness Radar

Daily Surprise MVP (2026-02-13)

A lightweight web app that scores how ready a site is for the emerging "agent-ready web" trend (WebMCP / agent integrations), then suggests practical next steps.

## Why this idea
Recent 2026 trend coverage highlights agentic AI + web interoperability (MCP/WebMCP) as a fast-moving area. This MVP turns that trend into a concrete "readiness scanner" concept teams can use today.

## Features
- Landing page with trend framing
- Core flow: input URL + capability toggles → readiness score
- Pillar breakdown: Discoverability, Actionability, Safety, Reliability
- Action plan recommendations based on weakest areas
- Mock scoring logic (no paid APIs)

## Run locally
```bash
node server.js
# then open http://localhost:3023
```

## Notes
This is intentionally scoped for demo visibility (not full production analysis).
