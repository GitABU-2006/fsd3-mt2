# Campus Facility Complaint Management System (`fsd3-mt2`)

A full-stack web application that enables students to submit campus facility complaints and allows complaints to be viewed, searched, filtered, updated, and deleted. Built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

---

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## Features

- **Dashboard:** Displays live counts for Total, Pending, In Progress, and Resolved complaints along with resolution rate and recent complaints.
- **Submit Complaint:** Validated form for students to submit complaints with initial status automatically set to `Pending`.
  - Categories: `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`
- **All Complaints:** Displays all submitted complaints with:
  - Search by roll number
  - Filter by category
  - Filter by status
  - Quick status update (`In Progress`, `Resolved`)
  - Delete complaint with confirmation
- **Complaint Details:** Shows complete complaint information (`studentName`, `rollNumber`, `email`, `category`, `location`, `description`, `status`, timestamps) with status update and delete controls.
- **Footer:** Displays student name and roll number across every frontend page.

---

## Database Configuration

- **Database Name:** `CampusComplaintDB`
- **Collection Name:** `complaints`
- **Schema Fields:**
  - `studentName` (String, required)
  - `rollNumber` (String, required)
  - `email` (String, required, validated)
  - `category` (String, required, enum)
  - `location` (String, required)
  - `description` (String, required)
  - `status` (String, enum: `Pending` | `In Progress` | `Resolved`, default: `Pending`)
  - `createdAt`, `updatedAt` (managed via `timestamps: true`)

---

## REST API Endpoints

### Complaints API

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/complaints` | Submit a new complaint |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=&category=&status=`) |
| `GET` | `/api/complaints/:id` | Get details of a specific complaint |
| `PUT` | `/api/complaints/:id` | Update complaint details or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |

### Dashboard API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Get `{ total, pending, inProgress, resolved }` counts |

---

## Local Setup & Execution Instructions

### Prerequisites

- Node.js (v20.19+ or v22+ recommended)
- A MongoDB Atlas cluster (or local MongoDB running on `mongodb://127.0.0.1:27017`)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (based on `backend/.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusComplaintDB?retryWrites=true&w=majority
```

*(For local MongoDB, use `MONGODB_URI=mongodb://127.0.0.1:27017/CampusComplaintDB`.)*

Start the backend server:

```bash
npm run dev
# or
npm start
```

The API will run at `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Optionally create a `.env` file in `frontend/` (based on `frontend/.env.example`):

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

---

## Production Build & Deployment (Render)

- **Backend (Web Service):**
  - Root Directory: `backend`
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Environment Variable: `MONGODB_URI` (your MongoDB Atlas URI ending with `/CampusComplaintDB`)
- **Frontend (Static Site):**
  - Root Directory: `frontend`
  - Build Command: `npm install && npm run build`
  - Publish Directory: `dist`
  - Environment Variable: `VITE_API_BASE_URL` (e.g., `https://<your-backend>.onrender.com/api`)
  - Redirects/Rewrites Rule: Source `/*`, Destination `/index.html`, Action `Rewrite` (required for `BrowserRouter` deep links like `/complaints/:id`)

---

## Student Details

- **Name:** Abu Bakar
- **Roll Number:** 2500320100057
- **Repository:** `fsd3-mt2`

> **Note:** Never commit `.env`, `node_modules/`, or database credentials to GitHub.
