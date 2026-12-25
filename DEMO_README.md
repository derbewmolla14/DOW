# Wollo University Water Quality & Filtration Training — Executive Demo
A bilingual English/Amharic Next.js portal and Express API for a leadership demonstration of household water treatment, safe storage and WASH learning.

## Requirements
Node.js 20 LTS or later and npm. Keep two terminals open.

## Backend startup
```powershell
cd dow/backend
npm install
Copy-Item .env.example .env
```
Edit `backend/.env`. Set `JWT_SECRET` to a private random value of at least 32 characters. Local demonstration defaults:

| Variable | Default | Purpose |
|---|---|---|
| PORT | 5000 | API port |
| CLIENT_ORIGIN | http://localhost:3000 | Credentialed CORS origin |
| JWT_SECRET | Set privately | JWT signing secret, 32+ chars |
| COOKIE_SECURE | false | Set true behind HTTPS |
| ADMIN_EMAIL | admin@wu.edu.et | Seed admin |
| ADMIN_PASSWORD | WaterAdmin!2026 | Demo-only admin password |
| DEMO_EMAIL | trainee@wu.edu.et | Seed trainee |
| DEMO_PASSWORD | WaterTrainee!2026 | Demo-only temporary password |

Start:
```powershell
npm run dev
```
Health check: http://localhost:5000/api/health

## Frontend startup
Second terminal:
```powershell
cd dow/frontend
npm install
Copy-Item .env.local.example .env.local
npm run dev
```
Open http://localhost:3000. API base URL is `NEXT_PUBLIC_API_URL=http://localhost:5000/api`. Restart Next after changing env values.

## Seeded demo accounts
- Admin: `admin@wu.edu.et` / `WaterAdmin!2026`
- Demo trainee: `trainee@wu.edu.et` / `WaterTrainee!2026`

The trainee must change the temporary password at first login. Seed users are created only when the email is not already in `backend/data/db.json`.

## Five-step leadership demo
1. **Welcome and purpose:** Home page, Wollo blue/teal identity, central water-drop hero, bilingual switch and locked modules. Introduce the purpose: practical household water treatment and WASH learning.
2. **Academic context:** About Us page. Explain learning outcomes: treatment principles, safe operation/maintenance, safe storage and community practice.
3. **Controlled trainee access:** Log in as trainee using the seeded credentials. Show automatic redirect to mandatory password change. Set a new password; then the training area unlocks.
4. **Technical learning:** Open Trainings, review Biosand Filtration, Ceramic Filters, SODIS and Chlorination. Open a module to show learning steps and the public-health note. Resources is the protected space for locally approved handbooks, checklists and test protocols.
5. **Governance and approval:** Sign out and log in as admin. Open Admin. Review pending registration requests and assign a temporary password. Explain that a newly approved trainee must change the password before accessing training.

## API routes
- `POST /api/auth/register`: public pending trainee request.
- `POST /api/auth/login`: credentials check and HTTP-only JWT cookie.
- `GET /api/auth/me`: current session.
- `POST /api/auth/change-password`: authenticated password update.
- `POST /api/auth/logout`: clear session cookie.
- `GET /api/trainings`: 401 if signed out; 403 with `{ "code": "PASSWORD_CHANGE_REQUIRED" }` until password changed.
- `GET /api/admin/members`: admin-only member list.
- `POST /api/admin/provision-password`: admin-only approve and assign temporary password.

## Photos
Put approved images in `frontend/public/images/` named `biosand.jpg`, `ceramic.jpg`, `sodis.jpg` and `field-action.jpg`. `README.md` in that directory documents the slots. The UI currently uses deliberate illustrated placeholders, so missing images do not produce broken-image icons. Confirm consent and captions before use.

## Reset demo
Stop backend and delete `backend/data/db.json`; restart the API. It recreates seeded accounts from environment variables and clears test requests/password changes.

## Important scope and production safeguards
This is a local executive demo using a single-process JSON file store. It is not production-ready for real trainee records or public deployment. Before production, replace the store adapter with PostgreSQL/MongoDB; add migrations, email verification, rate limiting, CSRF protections appropriate to cookie auth, security headers, audit logs, backups, monitoring, HTTPS and secret management. Change demo credentials and review every treatment instruction with qualified WASH/public-health staff. Do not infer that any method guarantees safe drinking water without correct operation and testing.
