# SecureDesk 🔐
### Authentication & User Dashboard

A clean, responsive full-stack authentication application built to practise and demonstrate a complete React + Express authentication workflow.

> **Portfolio project:** SecureDesk demonstrates user registration, login, JWT authentication, protected routes, and a personal dashboard.

## 📸 Screenshots

Add screenshots of your **running application** to the `screenshots/` folder in the project root. Once you add the files with the exact names below, GitHub will display them here.

| Login | Register |
|:---:|:---:|
| ![SecureDesk Login](screenshots/login.png) | ![SecureDesk Register](screenshots/register.png) |

| Dashboard | Profile |
|:---:|:---:|
| ![SecureDesk Dashboard](screenshots/dashboard.png) | ![SecureDesk Profile](screenshots/profile.png) |

**Screenshot checklist**
- Capture the real application in your browser (not code or DevTools).
- Use consistent browser zoom and crop unrelated desktop content.
- Save clear PNG images using the exact filenames above.
- Do not include real passwords, private emails, tokens, or personal information.

## ✨ Features

- User registration and login
- Password hashing with `bcrypt`
- JWT-based authentication
- Shared authentication state with React Context
- Protected routes for authenticated pages
- Guest-only routes for login and registration
- Dashboard and user profile
- Logout and session restoration
- Axios API client with Bearer token support
- Form validation and helpful error messages
- Loading states and responsive interface
- MongoDB persistence with Mongoose

## 🧰 Tech Stack

**Frontend:** React 18, Vite, React Router, Axios, Lucide React, CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB, Mongoose  
**Authentication:** JSON Web Token (`jsonwebtoken`), `bcrypt`

## 🗂️ Project Structure

```text
securedesk-auth/
├── client/
│   └── src/
│       ├── components/  # Layout, Navbar, route guards
│       ├── context/     # AuthContext
│       ├── pages/       # Login, Register, Dashboard, Profile
│       ├── services/    # Axios API client
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Authentication logic
│   ├── middleware/      # JWT verification
│   ├── models/          # Mongoose User model
│   ├── routes/          # API routes
│   └── server.js
├── screenshots/          # Project screenshots for this README
├── .gitignore
└── README.md
```

## 🔐 Authentication Flow

1. User submits the registration form.
2. Express validates input and hashes the password with bcrypt.
3. User details are saved in MongoDB.
4. During login, the backend verifies the email and password.
5. The backend signs and returns a JWT.
6. React updates authentication state through Context and persists the token.
7. Protected React routes check authentication.
8. Axios sends the token in the `Authorization: Bearer <token>` header.
9. Express middleware verifies the JWT before returning protected data.
10. Logout clears the client-side authentication state and token.

## 🔌 API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create an account |
| `POST` | `/api/auth/login` | Public | Sign in and receive a token |
| `GET` | `/api/auth/me` | JWT required | Get current user details |
| `GET` | `/api/health` | Public | Check API status |

## 🚀 Run Locally

### Prerequisites
- Node.js (LTS recommended)
- npm
- MongoDB running locally or a MongoDB Atlas connection string

### 1. Clone the repository

```bash
git clone https://github.com/Hharan03/securedesk-auth.git
cd securedesk-auth
```

Replace the URL if your repository uses a different name.

### 2. Start the backend

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and configure:

```env
PORT=3002
MONGODB_URI=mongodb://127.0.0.1:27017/securedesk
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start the API:

```bash
npm run dev
```

Backend: `http://localhost:3002`

### 3. Start the frontend

Open a **second terminal** at the project root:

```bash
cd client
npm install
```

Copy `client/.env.example` to `client/.env` if you need to change the API URL.

```bash
npm run dev
```

Open the Vite URL shown in your terminal (usually `http://localhost:5173`).

### 4. Test the application

1. Register a test account.
2. Log in.
3. Visit Dashboard and Profile.
4. Refresh the page to test session restoration.
5. Log out.
6. Try accessing a protected page while logged out.

## 🧪 What I Practised

- React components, hooks, and Context API
- React Router and protected routes
- REST API requests with Axios
- Express routes, controllers, and middleware
- MongoDB schemas and Mongoose
- Password hashing and JWT verification
- Environment variables and full-stack project structure

## 🛡️ Security Notes

This learning project stores its JWT in `localStorage` to make authentication easier to understand. JavaScript can access localStorage, so an XSS vulnerability could expose the token.

For production, assess HttpOnly secure cookies, HTTPS, CSRF protection where applicable, rate limiting, input validation, and security monitoring. Never commit `.env` files or real secrets. JWT payloads are signed, **not encrypted**; do not put secrets or sensitive personal information in them.

## 👨‍💻 Author

**Hariharan V**  
GitHub: [@Hharan03](https://github.com/Hharan03)

---

⭐ If you find this project useful, feel free to star the repository!
"# securedesk-authentication" 
