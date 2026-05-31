# Job Application Tracker Portal 💼📈

A modern, industry-oriented Full Stack Web Application designed for job seekers, graduates, placement cells, and recruiters to organize, visualize, and manage the lifecycle of job applications. Built using the **MERN Stack** (MongoDB, Express, React, Node.js), styled with **Tailwind CSS**, and equipped with secure **JWT Authentication** and interactive analytics powered by **Recharts**.

---

## 🚀 Key Features

- 🔐 **Secure User Authentication**: Sign up and Sign in options featuring password encryption (`bcryptjs`) and stateless token sessions (`JSON Web Tokens`).
- 📊 **Visual Analytics Dashboard**: Responsive charts (`Recharts`) showing pipeline stages breakdown (Bar Chart) and monthly application volume trends (Area Chart).
- 🛠️ **Full CRUD Job Management**: Add, view, edit, and delete job applications with fields for Position, Company, Location, Salary, Job Type, and Dates.
- 📆 **Interview Pipeline Tracking**: Highlight and set scheduled interview dates dynamically when transitioning statuses.
- 🔍 **Real-Time Client Filters**: Search instantly by company/position and filter listings by Status (Applied, Interview, Offer, Rejected) or Job Type (Full-time, Internship, etc.).
- 📱 **Premium UI Aesthetics**: High-end dark theme design with glassmorphism panels, micro-animations, and responsive grid layouts.

---

## 💡 The Problem & The Solution

### The Problem
During job hunting seasons, applicants submit dozens of resumes on LinkedIn, Indeed, and directly to company websites. Keeping track of deadlines, follow-ups, interview rounds, and offers in unorganized spreadsheets or sticky notes leads to missed calls, scheduling clashes, and poor preparation.

### The Solution
The **Job Application Tracker Portal** provides a consolidated personal hub. It visualizes the current pipeline, tracks interview dates, filters search results instantly, and provides analytics to help applicants understand their success rates.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Frontend** | React.js (Vite) | Single Page Application framework |
| **Styling** | Tailwind CSS | Modern utility-first stylesheet layouts |
| **Routing** | React Router v6 | Client-side page routes navigation |
| **Charts** | Recharts | SVG/Canvas visual analytics widgets |
| **Backend** | Node.js + Express.js | RESTful HTTP API services layer |
| **Database** | MongoDB Atlas | Cloud-hosted document database |
| **ODM** | Mongoose | Object Document Mapper schemas |
| **Auth** | JWT + BcryptJS | Secure password hashing & stateless auth |
| **HTTP Client**| Axios | Centralized request configuration |

---

## 📐 Architecture & Flows

### System Architecture
```
┌────────────────────────────────────────────────────────┐
│                     Client Browser                     │
│    (React SPA, Tailwind CSS CSS-Grid, Recharts)        │
└───────────┬────────────────────────────────▲───────────┘
            │                                │
            │ HTTP Request                   │ JSON Response
            │ (JWT in Authorization Header)  │
            ▼                                │
┌────────────────────────────────────────────┴───────────┐
│                     Express Server                     │
│       (CORS, BodyParsers, Route Handlers, Controllers) │
└───────────┬────────────────────────────────────────────┘
            │
            │ Query / Save
            ▼
┌────────────────────────────────────────────────────────┐
│                        Database                        │
│                 (MongoDB Cloud Atlas)                  │
└────────────────────────────────────────────────────────┘
```

### Relational Schema Design
The portal maps a **One-to-Many Relationship** between Users and Job Applications:
- A **User** has many **Job Applications**.
- Each **Job Application** contains a `createdBy` field referencing the owner user's ObjectId.

---

## 📂 Project Directory Structure

```
Job-Application-Tracker-Portal/
├── client/                     # React Frontend Application
│   ├── public/                 # Favicons and static assets
│   ├── src/
│   │   ├── components/         # Layout, Navbar, StatCard, Analytics Charts
│   │   ├── context/            # AuthContext managing user sessions
│   │   ├── pages/              # Login, Register, Dashboard, JobForm
│   │   ├── services/           # Axios API Client with JWT interceptors
│   │   ├── App.jsx             # React routing configurations
│   │   └── index.css           # Tailwind custom classes & gradients
│   ├── vite.config.js          # Vite build parameters
│   └── package.json            # Frontend dependency specifications
│
├── server/                     # Express Node.js Backend API
│   ├── config/                 # Mongoose DB connector
│   ├── controllers/            # Auth and Job controllers (business rules)
│   ├── middleware/             # Route interceptors (JWT guard, Error boundary)
│   ├── models/                 # User and Job Mongoose schemas
│   ├── routes/                 # Express API endpoints declaration
│   ├── server.js               # Application startup entry point
│   └── package.json            # Backend dependency specifications
│
├── .gitignore                  # Prevents uploading credentials or node modules
└── README.md                   # Project landing presentation
```

---

## 🔌 API Endpoints Reference

### Authentication Routes (Public)
- `POST /api/auth/register` - Registers a new user. Returns a signed JWT.
- `POST /api/auth/login` - Validates credentials. Returns a signed JWT.

### Job Management Routes (Protected by JWT Auth)
- `GET /api/jobs` - Retrieves all job applications for the logged-in user.
- `POST /api/jobs` - Records a new job application.
- `PUT /api/jobs/:id` - Updates an existing job application.
- `DELETE /api/jobs/:id` - Removes a job application.
- `GET /api/jobs/stats` - Returns aggregated metrics grouped by status and monthly application timelines.

---

## ⚙️ Installation & Running Guide

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org) (v16+) installed. You also need a MongoDB database (either a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud cluster or local database instance).

### 2. Backend Server Configuration
1. Open a terminal and navigate to the server folder:
   ```bash
   cd server
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `server/` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_token_signature_key
   NODE_ENV=development
   ```
4. Start the backend in development hot-reload mode:
   ```bash
   npm run dev
   ```
   *The server will spin up on: `http://localhost:5000`*

### 3. Frontend Client Configuration
1. Open a separate terminal and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Launch the Vite React development server:
   ```bash
   npm run dev
   ```
   *The client will spin up on: `http://localhost:5173`*

---

## 🎮 Simulation: A Day in the Life of a Job Seeker

Simulate the tracker portal workflow:
1. **User Setup**: Go to the browser at `http://localhost:5173/register` and sign up.
2. **First Application**: Click **Add Application** and log your first job:
   - *Position*: `Frontend Developer`
   - *Company*: `Netflix`
   - *Status*: `Applied`
   - *Salary*: `115000`
   - *Location*: `Los Gatos, CA (Hybrid)`
   - Save the record. You will see it listed on the Dashboard, and the "Total Applications" count increments to 1.
3. **Updating Status (Pipeline Progress)**: You receive an email requesting a screening call. Click the **Edit** icon on the Netflix card.
   - Change Status to: `Interview`.
   - A calendar input appears. Set the interview date.
   - Save. Note that the **Interview Stages** stat card changes from `0` to `1` and the dashboard bar chart updates.
4. **Handling Multiple Targets**: Add two more jobs:
   - *Google* (SDE-1, Status: `Offer`)
   - *Meta* (React Intern, Status: `Rejected`)
5. **Searching & Filtering**:
   - In the search bar, type `Google`. The dashboard filters immediately to show only the Google offer.
   - Set the Status filter dropdown to `Interview`. Only Netflix is shown.

---

## 🎓 Learning Outcomes Demonstrated

- **Secure REST API Development**: Learned to structure API folders using Controller-Model-Route architectures.
- **Stateless Session Guarding**: Implemented JWT authorization headers to protect private routes.
- **Relational Databases with NoSQL**: Used MongoDB ObjectIds as foreign keys to query database relations.
- **MongoDB Aggregation Framework**: Used `$group`, `$match`, and date accumulators to compute dashboard numbers directly from the database.
- **Interactive Component Engineering**: Integrated Recharts libraries with responsive SVG layouts and customized CSS theme tooltips.
