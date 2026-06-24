# Sales Call Coaching Dashboard POC

Static Salesforce-style dashboard for call coaching metrics.

## What It Shows

- Next-step clarity as a binary yes/no metric.
- Discovery quality, objection handling, and value articulation as 1-5 scores.
- Talk-listen ratio as a coaching flag.
- Dashboard cards, tables, and right-side drilldowns with sample evidence and coaching recommendations.

## Run Locally

From this folder:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/
```

## Test

```bash
node --test tests/*.test.mjs
```

## POC Limits

The scoring data is static sample data. Transcript upload, AI scoring, Salesforce authentication, and record persistence are intentionally out of scope for this first POC.
