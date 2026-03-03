# HRMS Lite – Full-Stack Coding Assignment

## 📌 Project Overview

HRMS Lite is a lightweight **Human Resource Management System (HRMS)** built as a full-stack web application.

This project was developed to demonstrate end-to-end full-stack development skills including:

- Frontend development (clean UI, reusable components, UX states)
- Backend REST API design
- Database modeling & persistence
- Server-side validation & error handling
- Deployment & production readiness

The system simulates a basic internal HR tool that allows an admin to manage employees and track daily attendance in a simple, professional interface.

---

## 🚀 Live Deployment

Frontend (Public URL):  
👉 https://ethera-lite-hms.netlify.app/

Backend API (Public URL):  
👉 https://sublime-reflection-production-1246.up.railway.app

GitHub Repository:  
👉 https://github.com/ManishDev78/hms-fullstack.git

---

## 🛠 Tech Stack Used

### Frontend
- Next.js (React Framework)
- TailwindCSS
- Axios

### Backend
- FastAPI (Python)
- Pydantic


### Database
- MongoDB
- PyMongo

### Deployment
- Netlify (Frontend)
- Railway (Backend)

---

## ✅ Functional Requirements Implemented

### 1️⃣ Employee Management

Admin can:

- Add a new employee
  - Employee ID (Unique)
  - Full Name
  - Email Address (Validated)
  - Department
- View all employees
- Delete an employee
- Prevent duplicate Employee IDs
- Validate required fields


---

### 2️⃣ Attendance Management

Admin can:

- Mark attendance
  - Date
  - Status (Present / Absent)
- View attendance records
- Filter attendance by:
  - Date range
  - Employee
  - Status


---

## 🧠 Backend Features

- RESTful API architecture
- Proper HTTP status codes
- Meaningful error messages
- Duplicate employee handling
- Required field validation
- Graceful error handling
- Modular service-based structure

---

## 🎨 UI & UX Considerations

- Clean and professional layout
- Proper spacing and typography
- Reusable UI components
- Responsive design
- Loading states
- Empty states
- Error states


---

## 📦 Steps to Run the Project Locally

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/ManishDev78/ethera_full_stack
```

## Backend Setup

```bash
cd backend
python -m venv venv

```
Activate Virtual Environment

```bash

in Linux / Mac:

source venv/bin/activate


and in window

venv\Scripts\activate

```


Install dependencies:


```bash
pip install -r requirements.txt

```

Create a .env file inside the backend folder:

```bash
MONGO_URI="your_mongodb_connection_string"
```

Run backend:

```bash
fastapi dev main.py
```

Backend will run at:


```

http://127.0.0.1:8000

```


## Frontend Setup

```bash

cd ../frontend
npm install

```


Create .env file in frontend folder and add:



```bash

NEXT_PUBLIC_BACKEND_URL="http://127.0.0.1:8000/"

```

Run frontend:

```bash

npm run dev

```

open in the browser

```
http://localhost:3000
```

## project structure
```

HRMS_FULLSTACK_ETHRA/
│
├── backend/
│   ├── src/
│   │   ├── config.py                
│   │   │   
│   │   │   
│   │   │
│   │   ├── db/                  
│   │   │   ├── client.py
│   │   │   └── collections.py
│   │   │
│   │   ├── management/             
│   │   │   ├── services/
│   │   │   │   ├── attenadance.py
│   │   │   │   ├── dashboard.py
│   │   │   │   ├── employee.py
│   │   │   │   
│   │   │   │
│   │   │   ├
│   │   │   │── api.py
│   │   │   ├── responses.py
│   │   │   ├── models.py
│   │   │   └── schemas.py       
│   │   │   ├── responses.py
│   │   │   └── exceptions.py
│   │   │
│   │   └── main.py             
│   │
│   ├── .env
│   ├── requirements.txt
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── app/                 
│   │   │   ├── employee/
│   │   │   │   └── page.tsx
│   │   │   ├── attendance/
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── globals.css
│   │   │
│   │   ├── components/          
│   │   │
│   │   ├── services/            
│   │   │   ├── employee.service.ts
│   │   │   └── attendance.service.ts
│   │   │
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── lib/                 
│   │   └── config/
│   │
│   ├── .env
│   ├── next.config.ts
│   ├── package.json
│   └── .gitignore
│
└── README.md


```



