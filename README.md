## Authentication App (Next.js + MongoDB + Cloudinary)

Production-ready authentication with user registration (with optional avatar upload), login via HTTP-only JWT cookie, protected dashboard, and profile fetch.

### Live Demo
- Deployed on Vercel: [https://authentication-in-nextjs-using-mong-xi.vercel.app](https://authentication-in-nextjs-using-mong-xi.vercel.app/)

### What you'll learn
- How to model users with `name`, `email` (unique), `password` in Mongoose
- Connecting to MongoDB with pooled connections and timeouts
- Secure password hashing with `bcryptjs`
- Creating auth with HTTP-only cookies and JWT in the Next.js App Router
- Protecting pages with `middleware` and verifying JWT on the server
- Handling multipart form uploads using `formData()` and streaming to Cloudinary
- Using `runtime = "nodejs"` and `dynamic = "force-dynamic"` for server routes
- Avoiding caching issues with `Cache-Control: no-store` on auth endpoints
- Dealing with cookies across local and production (Vercel) environments
- Adding security headers and remote image configuration in `next.config.mjs`
- Building responsive UI with Tailwind CSS in the App Router
- Common deployment gotchas (env vars on Vercel, IP whitelist for Atlas, SRV URIs)

### Requirements
- Node 18+
- MongoDB connection string
- Cloudinary account (optional but supported for avatar uploads)

### Environment Variables
Create a `.env.local` file:

```
MONGODB_URI=your-mongodb-uri
JWT_SECRET=complex-long-random-secret
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

See `.env.example` for a template.

### Install and Run
```bash
npm install
npm run dev
# build
npm run build && npm start
```

### Features
- Secure password hashing with bcrypt
- HTTP-only cookie auth with JWT (7d expiry)
- Protected routes via middleware
- Image upload to Cloudinary on register
- MongoDB/Mongoose with pooled connections

### API Endpoints
- POST `/api/auth/register` multipart form: `name`, `email`, `password`, `dob`, `mobile`, optional `image`
- POST `/api/auth/login` JSON: `email`, `password`
- GET `/api/auth/me` returns current user (no password)
- POST `/api/auth/logout` clears auth cookie

### How it works
- Register: Accepts multipart form data. If an image is provided and Cloudinary envs exist, the image is uploaded via a Node stream and a transformed avatar URL is saved.
- Login: Validates credentials and issues a JWT stored in an HTTP-only cookie with 7-day expiry. Cookie is `secure` in production and `sameSite: lax` for same-origin usage.
- Me: Verifies the cookie's JWT and returns the user document without the password.
- Middleware: Guards `/dashboard` and redirects to `/login` if no valid cookie exists.

### Deploy
- Set all environment variables in host
- Ensure `JWT_SECRET` is long and random
- Enable HTTPS; cookies use `secure` in production

### Notes
- If Cloudinary vars are missing, registration will proceed without avatar
- Error responses are JSON with `message` and optional `error`

### Troubleshooting
- `querySrv ENOTFOUND _mongodb._tcp...`: Your `MONGODB_URI` SRV string is wrong or DNS blocked. Copy the SRV URI from Atlas exactly, or use a non-SRV URI.
- Register route error `req.on is not a function`: Use `req.formData()` (already implemented) and set `export const runtime = "nodejs"` in the route.
- Cookie not set on Vercel: Ensure you are on HTTPS, use same-origin API calls, and confirm `Set-Cookie` is present in the login response. The client uses `credentials: "include"`.
