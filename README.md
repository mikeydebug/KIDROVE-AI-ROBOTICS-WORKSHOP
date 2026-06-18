# 🤖 Kidrove — AI & Robotics Summer Workshop

**Live Demo:** [Add Vercel link here]  
**GitHub:** github.com/mikeydebug/kidrove-workshop

## Overview
A production-quality workshop landing page for Kidrove's AI & Robotics Summer Workshop (8-14 years, 4 weeks, online, ₹2,999).

## Tech Stack
| Layer    | Tech                                          |
|----------|-----------------------------------------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS v4  |
| UI       | shadcn/ui, Framer Motion, Lucide React        |
| Custom   | cascade-text (stagger animation), ink-reveal  |
| Backend  | Express.js, TypeScript, MongoDB, Mongoose     |
| Deploy   | Vercel (frontend), Railway (backend)          |

## Setup

### Frontend
```bash
cd frontend
npm install
npm run dev     # http://localhost:5173
```

### Backend
```bash
cd backend
# Create .env with:
# MONGODB_URI=mongodb://localhost:27017/kidrove-workshop
# PORT=5000
npm install
npm run dev     # http://localhost:5000
```

## API
`POST /api/enquiry` — Register for workshop  
Body: `{ name, email, phone, age }`  
Returns: `{ success, message, data }`

## Author
Mayank Soni | cs24b1031@iiitr.ac.in | IIIT Raichur | github.com/mikeydebug
