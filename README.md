# Luis Pipeline MVP v1.0

## Stack
- n8n Webhook → GPT-4o → Supabase → GitHub repo gen → Cloud Run/Vercel deploy

## Flow
```
POST /pipeline {"text": "idea"}
  → LLM decision JSON
  → Supabase log
  → IF value >= 7 → create repo + push files + deploy
  → Telegram alert
```

## Secrets requeridos (GitHub → Settings → Secrets)
- `GCP_SA_KEY` — Service Account JSON
- `GCP_PROJECT` — Google Cloud Project ID

## Test local
```bash
npm install && npm start
```

## Supabase schema
```sql
CREATE TABLE pipeline_runs(
  id serial PRIMARY KEY,
  input jsonb,
  decision jsonb,
  ts timestamptz DEFAULT now()
);
```

## n8n Webhook test
```bash
curl -X POST https://TU_N8N/webhook/pipeline -H 'Content-Type: application/json' -d '{"text": "Build Morpho yield Mini App"}'
```
