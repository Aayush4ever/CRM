# 🚀 Next-Gen CRM System

A modern **Customer Relationship Management (CRM)** platform built with the **MERN stack** (React, Node.js, Express) and **PostgreSQL**.  
Designed for fast-scaling startups that need real-time insights, automated follow-ups, and collaborative workflows — all in one place.

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React, React Router, Context API / Redux Toolkit |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL with Prisma ORM |
| **Real-Time** | Socket.io |
| **Authentication** | JWT + Bcrypt |
| **Analytics** | Chart.js / Recharts |
| **Testing (optional)** | Jest / Mocha |

---

## ✨ Core Features

- 🔐 **Authentication & Role Management** — Admin, Manager, and Sales roles with JWT-based login  
- 👥 **Lead Management** — Create, read, update, and delete leads with ownership tracking  
- 🕒 **Activity Timeline** — Notes, calls, meetings, and lead status changes  
- 🔔 **Real-Time Notifications** — WebSocket updates for team collaboration  
- 📊 **Dashboard & Analytics** — Visual charts to track sales performance  
- ⚙️ **Integration Ready** — REST APIs or webhooks to connect with external tools (HubSpot, Slack, etc.)

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/aayush-0811/nextgen-crm.git
cd nextgen-crm

---

## 🛠️ Installation & Setup

### 🧰 Prerequisites
- Node.js (v18+)
- PostgreSQL (installed & running locally)
- npm or yarn

---

### ⚙️ Step 1: Clone the Repository

```bash
git clone https://github.com/<your-username>/nextgen-crm.git
cd nextgen-crm

cd backend
npm init -y
npm install express cors dotenv bcryptjs jsonwebtoken prisma @prisma/client express-async-errors socket.io nodemailer

