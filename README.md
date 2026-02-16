# 🚀 Job Scheduler & Automation System

A mini full-stack automation engine that allows users to create background jobs, run them, track their status, and trigger outbound webhooks on completion.

Built as part of Dotix Technologies Full Stack Developer Skill Test.

---

## ✨ Features

- Create jobs with task name, JSON payload, priority
- Dashboard to view all jobs
- Run jobs manually
- Status tracking (pending / running / completed)
- Manual status update from dashboard
- Webhook trigger on job completion
- MySQL database integration

---

## 🛠 Tech Stack

### Frontend
- Next.js
- React
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Integration
- Webhook.site (for outbound webhook testing)

---

## 📁 Project Structure

dotix-job-scheduler
│
├── backend
│ ├── controllers
│ ├── routes
│ ├── db.js
│ └── index.js
│
└── frontend
└── app
├── page.tsx
└── create-job
└── page.tsx


---

## ⚙️ Setup Instructions

### 1. Clone repository

```bash
git clone <your-repo-url>
cd dotix-job-scheduler
2. Backend Setup
cd backend
npm install
node index.js
Backend runs on:

http://localhost:5000
3. Frontend Setup
cd frontend
npm install
npm run dev
Frontend runs on:

http://localhost:3000
4. Database Setup (MySQL)
Create database:

CREATE DATABASE job_scheduler;
Create table:

CREATE TABLE jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  taskName VARCHAR(255),
  payload JSON,
  priority VARCHAR(50),
  status VARCHAR(50),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
Update DB credentials in:

backend/db.js
🔄 API Endpoints
POST /jobs

GET /jobs

GET /jobs/:id

POST /jobs/run-job/:id

PUT /jobs/:id/status

🌐 Webhook
On job completion, system sends POST request to webhook.site containing:

jobId

taskName

priority

payload

completedAt

🧪 How To Test
Go to http://localhost:3000

Click "Create Job"

Fill details and submit

Click "Run" on dashboard

Status changes to completed

Webhook receives payload

📌 Author
Built by Prudhvi Likhit Gangadhar
