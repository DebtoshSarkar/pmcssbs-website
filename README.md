# Patanda Chandimangal Seva O Siksha Bikash Samiti (PCMSBS) Website

A SvelteKit website for the Patanda Chandimangal Seva O Siksha Bikash Samiti organization (Birbhum, West Bengal).

## Features
- Public website: organization info, school, departments, gaushala, products, contact
- Online forms (saved to database): school admission, public registration, eye camp registration, contact messages, product order requests
- Staff/Admin dashboard (`/admin`) behind login: review/approve applications, view messages/orders, submit daily reports
- SQLite database via Drizzle ORM (local `local.db` by default)
- Session-based auth with hashed passwords (PBKDF2-SHA256, Web Crypto)

## Tech stack
- SvelteKit (Svelte 5) + Vite
- Tailwind CSS
- Drizzle ORM + libSQL/SQLite

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Create env file:
   ```sh
   cp .env.example .env
   ```
   (On Windows PowerShell: `Copy-Item .env.example .env`)

3. (Optional) Push schema to the DB (tables are also auto-created on server start):
   ```sh
   npm run db:push
   ```

4. Run dev server:
   ```sh
   npm run dev
   ```

## First admin account
For a fresh database with no users, the **first successful login** at `/staff-login` creates the admin account using the email and password you enter. Use a strong password (8+ characters).

## Important security/production notes
- Set a strong `DATABASE_URL`/Turso credentials in production (do not commit `.env`).
- Serve over HTTPS in production (session cookies are `secure` in production).
- The "first login creates admin" bootstrap is convenient for setup; for hardened production, disable it after initial setup or seed an admin via a controlled script.
- This app stores submissions in the database; ensure you have appropriate access controls and data-handling policies for personal/health-related information.
- For a fully production-grade deployment, also add: rate limiting, CSRF strategy review for your deployment, audit logging, backups, and monitored hosting.
