# Wollo University Water Quality & Filtration Training — Executive Demo

Bilingual English/Amharic Next.js portal and Express API for household water treatment, safe storage and WASH learning. User accounts are stored in MongoDB using Mongoose.

## Requirements

- Node.js 20 LTS or later
- npm
- MongoDB Community Server locally, or a MongoDB Atlas cluster

## 1. Configure MongoDB

### Local MongoDB

Install and start MongoDB Community Server, then set this in `backend/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/dow_training
```

### MongoDB Atlas

Create a database user and allow the backend host's network access in Atlas. Copy the application's connection string and replace the placeholders:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/dow_training?retryWrites=true&w=majority
```

URL-encode special characters in the database username or password. Never commit `.env` or expose database credentials in frontend variables.

## 2. Configure and seed the initial administrator

In PowerShell:

```powershell
cd dow/backend
npm install
Copy-Item .env.example .env
```

Edit `backend/.env` and set a private JWT secret, MongoDB connection string, and a strong administrator password:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
JWT_SECRET=replace-with-a-private-random-secret-at-least-32-characters
COOKIE_SECURE=false
MONGODB_URI=mongodb://127.0.0.1:27017/dow_training
ADMIN_EMAIL=admin@wu.edu.et
ADMIN_FULL_NAME=Wollo University Administrator
ADMIN_PASSWORD=ChooseYourOwnStrongPassword123!
```

Seed the initial admin account (safe to run again; it does not reset an existing admin password):

```powershell
npm run seed
```

The default admin email is `admin@wu.edu.et`. The password is the value you set in `ADMIN_PASSWORD`; there is no production default password. Keep the password private.

## 3. Start the backend

From `dow/backend`:

```powershell
npm run dev
```

Health check: http://localhost:5000/api/health. The response should show `"status":"ok"` and `"database":"connected"`.

## 4. Start the frontend

Open a second PowerShell terminal:

```powershell
cd dow/frontend
npm install
Copy-Item .env.local.example .env.local
```

Set `NEXT_PUBLIC_API_URL=http://localhost:5000/api` in `frontend/.env.local`, then run:

```powershell
npm run dev
```

Open http://localhost:3000. Restart Next.js after changing environment variables.

## 5. End-to-end approval and trainee test

1. **Register:** Open `/register`, enter a full name and email. The request is stored in MongoDB as `role: trainee`, `status: pending`. It has no usable password yet and cannot log in.
2. **Admin login:** Sign in with the seeded administrator account and open `/admin`.
3. **Approve and provision:** Find the pending request. Enter a temporary password of at least 10 characters, or leave it blank to generate one. Select **Approve & Set Temp Password**. Share the displayed temporary password privately with the trainee.
4. **Trainee first login:** Sign out. The trainee signs in with their registered email and temporary password. The app redirects to `/change-password`.
5. **Update credentials:** Enter the temporary/current password and a new password (at least 10 characters, including letters and numbers). The backend verifies the current password, hashes the new one and clears `mustChangePassword`.
6. **Access learning:** The trainee can now access `/trainings` and `/resources`. Those API endpoints enforce the same password-change requirement server-side.
7. **Update email/profile:** Open **Profile** in the navigation, update the full name or email, and verify the current password. Email uniqueness is checked in MongoDB.
8. **Admin management:** Admin can list all statuses, edit name/email/status, reset a temporary password (which forces another password change), or delete an account. Admin routes require an authenticated user with `role: admin`.

## API routes

- `POST /api/auth/register` — public pending trainee registration.
- `POST /api/auth/login` — checks credentials and approved status; sets an HTTP-only JWT cookie.
- `GET /api/auth/me` — current approved session.
- `PUT /api/auth/profile` — self-service name/email update after current-password verification.
- `POST /api/auth/change-password` — self-service password update after current-password verification.
- `POST /api/auth/logout` — clears the session cookie.
- `GET /api/trainings` and `GET /api/resources` — approved account and completed first-login password change required.
- `GET /api/admin/users` — admin-only list of all users.
- `POST /api/admin/users/:id/approve` — admin-only approval and temporary-password provisioning.
- `PUT /api/admin/users/:id` — admin-only user update/reset.
- `DELETE /api/admin/users/:id` — admin-only account deletion.

## Render deployment

Configure the Render backend service with root directory `backend`, build command `npm install`, and start command `npm start`. Set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_ORIGIN` (the exact Vercel origin, without `/api`), and `COOKIE_SECURE=true` in Render Environment. Run `npm run seed` once against the same MongoDB database before using admin login. Keep `MONGODB_URI` and all secrets out of GitHub.

For production, use HTTPS on both sites and configure the exact Vercel origin in `CLIENT_ORIGIN`. Cross-site cookies require `SameSite=None; Secure`; browser third-party-cookie restrictions can still affect separate Vercel/Render domains, so a same-site custom domain arrangement is recommended for a reliable production login experience.

## Visual assets

Approved images belong in `frontend/public/images/`. Keep Wollo University branding and verify photo permissions, consent and captions before publishing.

## Security and operational notes

- Passwords are stored only as bcrypt hashes; API responses never include password hashes.
- New registrations are pending and cannot authenticate until approved.
- Admin credentials are provisioned from environment variables and should be unique, strong and private.
- Use a dedicated MongoDB database user with least-privilege access, network restrictions, backups and monitoring.
- Add rate limiting, CSRF protection appropriate to cookie authentication, security headers, audit logging, email verification and password-reset delivery before broad public production use.
- Do not commit `.env` files, Atlas credentials, JWT secrets or temporary passwords.
