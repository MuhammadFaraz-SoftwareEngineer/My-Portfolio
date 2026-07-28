# Muhammad Faraz Khan — Personal Portfolio

A full stack personal portfolio website built with the MERN Stack. Visitors can explore my skills, projects, and background — and send me a message directly through the contact form which is saved to MongoDB and delivered to my Gmail inbox.

---

## Live Preview

**Portfolio:** [my-portfolio-two-beige-17.vercel.app](https://my-portfolio-two-beige-17.vercel.app)
**Backend API:** [my-portfolio-ahsv.vercel.app](https://my-portfolio-ahsv.vercel.app)

---

## Tech Stack

### Frontend
- React.js + Vite
- CSS3 (custom design system with CSS variables)
- Space Grotesk + Space Mono fonts

### Backend
- Node.js + Express.js
- MongoDB Atlas + Mongoose
- Nodemailer (Gmail)
- REST API

---

## 📁 Project Structure

```
MY_PORTFOLIO/
├── frontend/               # React.js app
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
|   |   ├── pages/
│   │   │   ├── Home.jsx
|   |   |   ├── Home.css
│   │   │   ├── About.jsx
│   │   │   ├── About.css
│   │   │   ├── Skills.jsx
|   |   |   ├── Skills.css
|   |   |   ├── Projects.jsx
│   │   │   ├── Projects.css
|   |   |   ├── Contact.jsx
│   │   │   └── Contact.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── backend/                # Node.js + Express API
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── contact.controller.js
│   │   ├── models/
│   │   │   └── contact.model.js
│   │   ├── routes/
│   │   │   └── contact.routes.js
│   │   └── app.js
│   ├── server.js
│   └── package.json
|
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account
- Gmail account with App Password enabled

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`

---

### Backend Setup

**1. Create a `.env` file inside the `backend` folder:**

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```

**2. Install and run:**

```bash
cd backend
npm install
npm run dev
```

Runs on `http://localhost:5000`

---

### Gmail App Password Setup

1. Go to your Google Account → Security
2. Enable 2-Step Verification
3. Search "App Passwords"
4. Generate a password for Mail
5. Copy the 16-character password into `EMAIL_PASS` in your `.env`

---

## How the Contact Form Works

```
Visitor fills form → clicks Send
        ↓
POST /api/contact
        ↓
✅ Message saved to MongoDB Atlas
✅ Email delivered to Gmail inbox
✅ Reply-To set to visitor's email
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Save message to DB + send email |
| GET | `/` | Health check |