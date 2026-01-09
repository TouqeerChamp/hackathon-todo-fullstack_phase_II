# 🚀 Touqeer Todo App Dashboard

> A modern, AI-powered task management application with a royal purple aesthetic.

---

## 👤 Author

**Mohammad Touqeer**

---

## ✨ Core Highlights

| Feature | Description |
|---------|-------------|
| **🎨 Royal Purple Theme** | A custom vibrant purple UI (`#996eff`) for a premium, elegant look. |
| **📱 Responsive Design** | Fully optimized for mobile (1 column) and desktop (2 columns) layouts. |
| **⚡ WSL Migration** | Migrated from Windows to WSL Native for 10x faster performance. |
| **🎯 Personalized Branding** | Features "Touqeer Todo app dashboard" branding and personalized greetings. |
| **🤖 AI-Powered** | Built-in AI agents for smart task suggestions and natural language commands. |

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **UI Components**: Shadcn/ui

### Backend
- **Framework**: FastAPI
- **Database**: SQLite (Neon DB ready)
- **ORM**: SQLModel
- **Authentication**: JWT with python-jose

### AI Features
- **Task Analysis**: AI-powered insights and recommendations
- **Natural Language Commands**: Execute tasks using plain English
- **Smart Suggestions**: Automated task optimization

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.12+
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at `http://localhost:8000`

### API Documentation

Once the backend is running, visit `http://localhost:8000/docs` to explore the interactive API documentation (Swagger UI).

---

## 📸 Screenshots

### Dashboard View
- Vibrant purple background (`#996eff`)
- Personalized greeting: "Manage your tasks efficiently, Mohammad Touqeer"
- 2-column grid layout for tasks
- AI-powered suggestions and analysis

---

## 🎨 Features

- **Task Management**: Create, edit, delete, and toggle tasks
- **Real-time Updates**: Optimistic UI updates with instant feedback
- **Search & Filter**: Quickly find tasks by title or description
- **AI Assistant**: Natural language task commands
- **Task Analysis**: Get insights, patterns, and recommendations
- **Responsive UI**: Seamless experience across all devices
- **Toast Notifications**: Beautiful feedback for all actions

---

## 📁 Project Structure

```
hackathon_final/
├── frontend/                 # Next.js 15 Application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # React components
│   │   ├── lib/             # API client & utilities
│   │   └── types/           # TypeScript definitions
│   └── package.json
├── backend/                  # FastAPI Application
│   ├── src/
│   │   ├── models/          # SQLModel database models
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── routers/         # API route handlers
│   │   ├── auth/            # JWT authentication
│   │   ├── agent/           # AI agent skills
│   │   └── main.py          # Application entry point
│   └── requirements.txt
└── README.md                 # This file
```

---

## 🤝 Contributing

This project is part of a hackathon submission. Feel free to explore the code and provide feedback!

---

## 📄 License

This project is created for hackathon purposes.

---

## 💡 Future Enhancements

- [ ] OAuth2 social login integration
- [ ] Task categories and tags
- [ ] Team collaboration features
- [ ] Dark mode toggle
- [ ] Export tasks to CSV/PDF

---

**Designed and Developed by Mohammad Touqeer 🛡️🚀**
# hackathon-todo-fullstack_phase_II
