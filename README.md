# Campus Facility Complaint Management System (`fsd3-mt2`)

A full-stack web application that enables students to submit campus facility complaints and allows complaints to be viewed, searched, filtered, updated, and deleted. Built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

**Live Deployed Link:** https://campus-complaint-api-ttrf.onrender.com/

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

```terminal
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

```terminal
npm run dev
# or
npm start
```

The API will run at `http://localhost:5000`.

### 2. Frontend Setup

```terminal
cd frontend
npm install
```

Optionally create a `.env` file in `frontend/` (based on `frontend/.env.example`):

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```terminal
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

---

## Production Build & Deployment on Render (Single Link)

Deploy the entire full-stack app as **one Render Web Service** (Express serves both `/api/*` and the built React app from `frontend/dist`):

1. Push your repo (`fsd3-mt2`) to GitHub.
2. On Render, click **New → Web Service** and connect `fsd3-mt2`.
3. Configure:
   - **Root Directory:** *(leave blank)*
   - **Runtime:** `Node`
   - **Build Command:** `npm --prefix backend install && npm --prefix frontend install && npm --prefix frontend run build`
   - **Start Command:** `npm --prefix backend start`
4. Add **Environment Variable**:
   - `MONGODB_URI` = `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusComplaintDB?retryWrites=true&w=majority`
5. Click **Deploy Web Service**.

After deployment, your single Render URL serves both the React frontend and the `/api` backend: https://campus-complaint-api-ttrf.onrender.com/

---

## Student Details

- **Name:** Abu Bakar
- **Roll Number:** 2500320100057
- **Repository:** `fsd3-mt2`
- **Deployed Link:** https://campus-complaint-api-ttrf.onrender.com/

