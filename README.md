## Authentication App (Next.js + MongoDB + Cloudinary)

Production-ready authentication with user registration (with optional avatar upload), login via HTTP-only JWT cookie, protected dashboard, and profile fetch.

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

### Deploy
- Set all environment variables in host
- Ensure `JWT_SECRET` is long and random
- Enable HTTPS; cookies use `secure` in production

### Notes
- If Cloudinary vars are missing, registration will proceed without avatar
- Error responses are JSON with `message` and optional `error`
