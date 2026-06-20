# 🚀 Kidrove AI & Robotics Workshop

<div align="center">
  <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80" alt="Kidrove AI Robotics Workshop" width="100%" style="border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
</div>

<br />

<div align="center">
  <strong>A premium, fully-animated full-stack landing page built for the Kidrove AI & Robotics Summer Workshop.</strong>
</div>

<br />

<div align="center">
  <a href="https://kidrove-ai-robotics-workshop-sepia.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/🔴_Live_Demo-View_Website-FF6B35?style=for-the-badge" alt="Live Demo" />
  </a>
</div>

<br />

<div align="center">
  <a href="#features">✨ Features</a> &nbsp;&nbsp;&bull;&nbsp;&nbsp;
  <a href="#tech-stack">💻 Tech Stack</a> &nbsp;&nbsp;&bull;&nbsp;&nbsp;
  <a href="#getting-started">🚀 Getting Started</a> &nbsp;&nbsp;&bull;&nbsp;&nbsp;
  <a href="#animations">🎨 Animations</a>
</div>

---

## ✨ Features

- **Stunning UI/UX**: Dark mode aesthetic with beautiful glassmorphism, dynamic glowing gradients, and fluid micro-interactions.
- **Framer Motion Mastery**: Complex entry staggers, scroll-triggered animations (`whileInView`), and interactive hover physics.
- **Responsive Layouts**: Flawlessly adjusts from mobile devices to ultra-wide displays using Tailwind CSS grids and flexbox.
- **Full-Stack Integration**: Connected to an Express.js & MongoDB backend to capture student enrollment leads securely.
- **Interactive FAQ**: Custom-built, animated accordion to handle customer queries efficiently.

## 💻 Tech Stack

### Frontend
- **Framework**: React 18 + Vite (TypeScript)
- **Styling**: Tailwind CSS v3 (Downgraded for stability), PostCSS
- **Animations**: Framer Motion
- **UI Components**: custom-built shadcn/ui inspired primitives
- **Icons**: Lucide React

### Backend
- **Framework**: Express.js (TypeScript)
- **Database**: MongoDB (via Mongoose)
- **Middleware**: CORS, Body Parser
- **Running**: Nodemon & ts-node

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/mikeydebug/KIDROVE-AI-ROBOTICS-WORKSHOP.git
cd KIDROVE-AI-ROBOTICS-WORKSHOP
```

### 2. Setup the Backend
```bash
cd backend
npm install
# Create a .env file with your MONGO_URI and PORT=5000
npm run dev
```

### 3. Setup the Frontend
```bash
cd frontend
npm install
npm run dev
```
The application will launch on `http://localhost:5173` (or `5174`).

## 🎨 Animations & Design Details

This project heavily utilizes advanced CSS and Framer Motion techniques:

- **Animated Gradient Borders**: Cards dynamically shift colors across blue, purple, and orange continuously using keyframe rotations.
- **InkReveal Canvas**: A custom HTML5 Canvas implementation that dynamically masks and reveals images based on programmatic brush strokes.
- **Cascade Text Reveal**: A stagger-delayed text entry animation that uses `Intl.Segmenter` to split and float individual characters into view.
- **Floating Badges**: Contextual "500+ Kids Enrolled" and "4.9/5 Rating" badges that continuously float using CSS `translateY` physics.

<br />

---
<div align="center">
  <p>Built with ❤️ for Kidrove to inspire the next generation of engineers.</p>
</div>
