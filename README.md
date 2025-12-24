# 🚀 AI Performance Auditor

**AI-powered website performance analysis tool built with React, TypeScript, FastAPI, and Google Gemini AI**

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Live Demo](#live-demo)
- [Local Development](#local-development)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Author](#author)

## 🎯 Overview

AI Performance Auditor is an intelligent web performance analysis tool that analyzes any website and provides AI-powered optimization recommendations. It combines traditional performance metrics with cutting-edge AI analysis to deliver actionable insights for improving website speed and user experience.

**Achievement Statement:**
> "Built an AI-powered performance auditor that analyzes any website in seconds, providing framework-specific optimizations using Google Gemini AI. The tool detects performance bottlenecks, suggests code fixes, and estimates impact - helping developers optimize load times by up to 60%!"

## ✨ Features

### Core Capabilities
- ✅ **AI-Powered Analysis** - Google Gemini 2.0 Flash provides intelligent insights
- ✅ **Performance Scoring** - 0-100 score based on multiple factors
- ✅ **Resource Analysis** - Detects bloated dependencies and unused code
- ✅ **Framework-Specific** - React/Angular/Vue optimization suggestions
- ✅ **Code Examples** - Provides exact code fixes for each issue
- ✅ **Impact Estimation** - Shows expected time/size savings
- ✅ **Beautiful UI** - Modern, responsive dashboard with visualizations
- ✅ **Real-time** - Instant analysis and results

### Analysis Categories
1. **Bundle Size Optimization** - Identifies large dependencies
2. **Image Optimization** - Suggests WebP conversion and compression
3. **CSS Optimization** - Detects unused styles
4. **JavaScript Performance** - Code splitting recommendations
5. **React-Specific** - Re-render detection, memo suggestions
6. **Quick Wins** - Easy fixes that can be done in < 1 hour

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **CSS3** - Modern styling with animations
- **SVG** - Custom gauges and visualizations

### Backend
- **Python 3.11+** - Backend language
- **FastAPI** - Modern async API framework
- **Google Gemini AI** - AI-powered analysis
- **BeautifulSoup4** - HTML parsing
- **aiohttp** - Async HTTP requests

### Deployment
- **Frontend**: GitHub Pages (Free)
- **Backend**: Render (Free tier)

## 🌐 Live Demo

- **Frontend**: [https://jiteshwarn.github.io/perf-auditor](https://jiteshwarn.github.io/perf-auditor)
- **Backend API**: [https://perf-auditor-api.onrender.com](https://perf-auditor-api.onrender.com)
- **API Docs**: [https://perf-auditor-api.onrender.com/docs](https://perf-auditor-api.onrender.com/docs)

## 💻 Local Development

### Prerequisites
- Node.js 16+ and npm
- Python 3.11+
- Google Gemini API key (free at [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey))

### Frontend Setup

```bash
cd perf-auditor-ai

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will run on [http://localhost:3000](http://localhost:3000)

### Backend Setup

```bash
cd perf-auditor-backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo "GEMINI_API_KEY=your_api_key_here" > .env

# Start server
uvicorn main:app --reload --port 8000
```

The API will run on [http://localhost:8000](http://localhost:8000)

## 🚀 Deployment

### Backend Deployment (Render)

1. **Create GitHub Repository**
   ```bash
   cd perf-auditor-backend
   git remote add origin https://github.com/YOUR_USERNAME/perf-auditor-backend.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy to Render**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `perf-auditor-api`
     - **Environment**: `Python 3`
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Add Environment Variable:
     - **Key**: `GEMINI_API_KEY`
     - **Value**: Your Gemini API key
   - Click "Create Web Service"

3. **Update Frontend API URL**
   - Edit `src/App.tsx`
   - Change API URL to your Render URL:
   ```typescript
   const response = await fetch('https://your-app.onrender.com/analyze', {
   ```

### Frontend Deployment (GitHub Pages)

1. **Create GitHub Repository**
   ```bash
   cd perf-auditor-ai
   
   # Create new repo on GitHub named "perf-auditor"
   # Then run:
   git remote add origin https://github.com/YOUR_USERNAME/perf-auditor.git
   git branch -M main
   git push -u origin main
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: `gh-pages` branch
   - Your site will be live at: `https://YOUR_USERNAME.github.io/perf-auditor`

## 📚 API Documentation

### `POST /analyze`

Analyze a website's performance.

**Request:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "success": true,
  "url": "https://example.com",
  "metrics": {
    "score": 75,
    "loadTime": 2.3,
    "resourceCount": 42,
    "htmlSize": 156.8,
    "title": "Example Domain"
  },
  "issues": [
    {
      "severity": "High",
      "category": "Image Optimization",
      "issue": "10 images in JPG/PNG format",
      "impact": "Images may be unoptimized",
      "fix": "Convert to WebP format (60-80% size reduction)"
    }
  ],
  "ai_analysis": {
    "overall_assessment": "...",
    "critical_issues": [...],
    "framework_specific": [...],
    "quick_wins": [...]
  }
}
```

### `GET /health`

Health check endpoint.

### `GET /`

API information and status.

## 📸 Screenshots

### Homepage
Beautiful landing page with feature highlights

### Analysis Form
Simple URL input with example websites

### Performance Dashboard
Comprehensive metrics and visualizations

### AI Insights
Intelligent recommendations with code examples

## 👨‍💻 Author

**Jiteshwar Nishad**
- Frontend Lead Developer & AI/ML Engineer
- 13+ years of enterprise development experience
- M.Tech in AI/ML from IIT Jodhpur (ongoing)

### Connect
- Portfolio: [https://jiteshwarn.github.io](https://jiteshwarn.github.io)
- LinkedIn: [linkedin.com/in/jiteshwar-nishad-21018517b](https://www.linkedin.com/in/jiteshwar-nishad-21018517b/)
- Email: jiteshnishad1989@gmail.com
- GitHub: [@jiteshwarn](https://github.com/jiteshwarn)

## 🎓 Learning Outcomes

This project demonstrates:
1. **Full-Stack Development** - React frontend + Python backend
2. **AI Integration** - Google Gemini API for intelligent analysis
3. **Modern Web Performance** - Understanding of performance metrics
4. **Cloud Deployment** - GitHub Pages + Render deployment
5. **TypeScript** - Type-safe React development
6. **Async Programming** - FastAPI async endpoints
7. **API Design** - RESTful API best practices
8. **UI/UX Design** - Modern, responsive interfaces

## 📝 License

MIT License - feel free to use this project for learning and portfolio purposes!

## 🙏 Acknowledgments

- Google Gemini AI for powerful language models
- FastAPI for excellent Python web framework
- React team for amazing frontend library
- Free tier providers: GitHub Pages & Render

---

**Built with ❤️ by Jiteshwar Nishad | 2025**

*Demonstrating the perfect blend of frontend expertise and AI/ML innovation*
