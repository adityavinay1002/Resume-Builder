<div align="center">

# ✨ Next-Gen Resume Builder ✨

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A powerful, full-stack resume builder designed to help professionals create ATS-friendly, visually stunning resumes in minutes. Features live side-by-side preview, multiple premium templates, secure authentication, and seamless high-quality PDF export.

</div>

---

## 🚀 Key Features

- **🛡️ Secure Authentication**: Full user registration and login system with JWT and bcrypt password hashing.
- **🎨 Premium Templates**: Switch instantly between 6 professionally designed templates (Atlantic Blue, Classic, Corporate, Modern Card, Split, Clean).
- **⚡ Live Preview**: Watch your resume update in real-time as you type.
- **📄 Perfect PDF Export**: Generate high-quality A4 PDFs that look exactly like the screen, optimized for ATS software.
- **💼 Comprehensive Sections**: Easily manage Personal Info, Education, Experience, Skills, Languages, Projects, and even Custom Sections for ultimate flexibility.
- **💾 Cloud Persistence**: All your resumes and progress are safely saved to your account in the cloud.

---

## 🛠️ Technology Stack

| Frontend | Backend | Tools & Utilities |
| :--- | :--- | :--- |
| React.js | Node.js | Tailwind CSS |
| React Router | Express.js | Lucide Icons |
| Context API | MongoDB (Mongoose)| jsPDF & html2canvas |
| Vite | JWT & bcryptjs | Axios & React Hot Toast |

---

## ⚙️ Quick Start & Installation

Follow these steps to get the project running locally on your machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/try/download/community) installed.

### 1. Clone the repository
```bash
git clone https://github.com/your-username/Resume-Builder.git
cd Resume-Builder
```

### 2. Setup the Backend
Open a terminal and navigate to the backend directory:
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and add your environment variables:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/resume-builder
JWT_SECRET=your_super_secret_jwt_key
```

Start the backend server:
```bash
npm run dev
# The server should start on http://localhost:5000
```

### 3. Setup the Frontend
Open a **new** terminal window and navigate to the frontend directory:
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

### 4. Open the App
The application will be running at: **[http://localhost:5173](http://localhost:5173)**

---

## 📂 Project Structure

```text
Resume-Builder/
├── backend/                  # Node.js + Express backend API
│   ├── models/               # MongoDB Database Schemas
│   ├── routes/               # API Endpoint Definitions
│   ├── middleware/           # JWT Auth Middleware
│   └── server.js             # Main Backend Entry File
│
└── frontend/                 # React frontend application
    ├── src/
    │   ├── components/       # Reusable UI elements & Forms
    │   ├── context/          # React Context (Auth & Resume Data)
    │   ├── pages/            # Main Views (Login, Dashboard, Builder)
    │   └── templates/        # The 6 Resume Template Components
    ├── tailwind.config.js    # Tailwind styling rules
    └── package.json          # Frontend dependencies
```

---

<div align="center">
  <p>Built with ❤️ for professionals everywhere.</p>
</div>
