# Splitwise Clone

## Overview

This repository contains a Splitwise clone split into two parts:

- `backend/` — Node.js + Express API with MongoDB
- `frontend/` — React + Vite client application

The backend provides authentication, group management, expense handling, and settlement tracking. The frontend consumes the backend API and renders the user interface for login, groups, and expenses.

---

## Backend

### Location

`backend/`

### Tech stack

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- CORS support
- dotenv for environment configuration

### Setup

1. Navigate to the backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file with values like:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/splitwise
   PORT=5000
   ```

4. Start in development mode:

   ```bash
   npm run dev
   ```

### Available scripts

- `npm run dev` — Start the backend with `nodemon`
- `npm start` — Start the backend with Node

### Notes

- If `MONGO_URI` is missing, the backend falls back to `mongodb://127.0.0.1:27017/splitwise`.
- The backend listens on `PORT` or `5000` by default.
- API routes are mounted under `/api`

---

## Frontend

### Location

`frontend/`

### Tech stack

- React 19
- Vite
- React Router DOM
- Axios
- Tailwind CSS

### Setup

1. Navigate to the frontend folder:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the frontend development server:

   ```bash
   npm run dev
   ```

4. Open the app in a browser at the URL shown by Vite (usually `http://localhost:5173`).

### Available scripts

- `npm run dev` — Start the Vite dev server
- `npm run build` — Build the production bundle
- `npm run preview` — Preview the production build
- `npm run lint` — Run ESLint

### Backend integration

The frontend API client is configured in `src/utils/api.js` with base URL:

```js
baseURL: "http://localhost:5000/api"
```

Update this URL if your backend is hosted elsewhere.

---

## Running the application

1. Start MongoDB.
2. Run the backend:

   ```bash
   cd backend
   npm run dev
   ```

3. Run the frontend in a second terminal:

   ```bash
   cd frontend
   npm run dev
   ```

4. Open the frontend URL and use the app.

---

## Folder structure

- `backend/`
  - `server.js`
  - `config/`
  - `controllers/`
  - `routes/`
  - `models/`
  - `middleware/`
- `frontend/`
  - `src/`
  - `public/`
  - `vite.config.js`

---

## Notes

- Keep both backend and frontend running simultaneously during development.
- Use the backend's JWT authentication routes to register and login users.
- The frontend depends on the backend API for data and authentication.
