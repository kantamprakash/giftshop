# Corporate gifting website

Quote-first website for a Chennai corporate gifting business: welcome kits, branded gifts and hampers.
Companies browse, add items to a quote, upload their logo and names list, and send a request.
The owner manages requests and the catalogue in `/admin`.

| Part | Tech | Folder |
|---|---|---|
| Website | Next.js 16 (React 19, Tailwind 4) | `frontend/` |
| API | Spring Boot 4 (Java 21), PostgreSQL, Flyway | `backend/` |
| Deploy | Docker Compose + host Nginx on the Hostinger VPS | `docker-compose.yml`, `deploy/` |

## Change the brand / contact details

- `frontend/src/lib/site.ts`: name, tagline, phone, WhatsApp number, email, areas served
- `BRAND_NAME` in `.env`: used in customer emails
- Starting prices and products: edit them in `/admin` (seed data is in `backend/src/main/resources/db/migration/V2__seed_catalog.sql`)

## Run locally

```bash
docker compose -f docker-compose.dev.yml up -d          # Postgres on port 5433
cd backend && DB_URL=jdbc:postgresql://localhost:5433/giftshop ADMIN_PASSWORD=devpass ./mvnw spring-boot:run
cd frontend && npm install && npm run dev                 # http://localhost:3000 (admin: /admin, admin / devpass)
```

Tests: `cd backend && ./mvnw test`, and `cd frontend && npm run lint && npm run build`.

## API

Public: `GET /api/kits`, `GET /api/kits/{slug}`, `GET /api/products?category=`, `GET /api/products/{slug}`,
`POST /api/quotes` (multipart: `quote` JSON, optional `logo`, `names`), `GET /api/images/{file}`.

Admin (HTTP Basic): `/api/admin/quotes` (list, get, PATCH status/notes, `/files/logo|names`),
`/api/admin/products`, `/api/admin/kits` (CRUD), `POST /api/admin/images`.

## Deploy to the VPS (gifts.tekworld.tech)

The VPS already runs a shared Caddy container (in `/opt/playwrightlabs/playwrightlabs-cert-deploy`) that serves
HTTPS for every site. This project joins its Docker network and Caddy routes the subdomain to it.

1. DNS: `gifts` A record → 189.72.181.68 (and AAAA → the VPS IPv6).
2. Copy the project to `/opt/giftshop`, create `.env` from `.env.example` with strong passwords.
3. `cd /opt/giftshop && docker compose up -d --build`
4. Append `deploy/Caddyfile.snippet` to the shared Caddyfile and reload Caddy (command in the snippet).
   Caddy gets the HTTPS certificate automatically.
5. Back up the `giftshop_db-data` and `giftshop_uploads` Docker volumes regularly.

Update later: copy the new code to `/opt/giftshop`, then `docker compose up -d --build`.
