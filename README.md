# 🌌 AI Galaxy Universe

An advanced interactive space simulation project built using **Vite + JavaScript + WebGL concepts**.  
This project simulates galaxies, stars, planets, meteors, nebula effects, mouse interactions, voice control, and AI-based commands.

---


## 🧠 Project Overview

AI Galaxy Universe is a **real-time space simulation engine** where users can interact with a dynamic galaxy environment using mouse, scroll, voice commands, and AI logic.

It includes:
- Galaxy formation system
- Particle-based star field
- Planet orbit simulation
- Meteor shower effects
- Nebula cloud rendering
- Mouse interaction physics
- Voice command system
- AI API integration (optional backend)

---

## ⚙️ Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Vite (Frontend build tool)
- Canvas / WebGL concepts
- GSAP (animations)
- Node.js (optional backend integration)

---

## ✨ Features

### 🌌 Space Simulation
- Realistic galaxy generation
- Star field animation system
- Nebula cloud effects

### 🪐 Planet System
- Orbiting planets
- Gravity-based movement simulation

### 🌠 Effects System
- Meteor showers
- Particle explosions
- Mouse trail effects

### 🎮 Interactions
- Mouse movement controls galaxy flow
- Scroll-based camera zoom
- Click-to-create stars

### 🎤 Voice Control
- Voice commands like:
  - "create star"
  - "start galaxy"
  - "explode meteor"

### 🤖 AI Integration
- AI command system (optional backend)
- Dynamic response-based animation control

---

## 🏗️ Project Architecture
User Interaction Layer
↓
Event System (Mouse / Scroll / Voice)
↓
AI Command Processor (optional)
↓
Galaxy Engine Core
↓
Modules:
├── Stars System
├── Planets System
├── Meteors System
├── Nebula System
├── Particles System
↓
Rendering Engine (Canvas / WebGL)
↓

## 📁 Folder Structure


AI_Galaxy_Universe
│
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json
│
├── assets/
│ ├── images
│ ├── textures
│ └── preview.png
│
├── css/
│ └── style.css
│
├── js/
│ ├── main.js
│ ├── galaxy.js
│ ├── gsapAnimation.js
│ ├── meteor.js
│ ├── mouseEffect.js
│ ├── nebula.js
│ ├── particles.js
│ ├── planets.js
│ ├── scroll.js
│ ├── voice.js
│ └── ollamaAPI.js
│
├── backend/
│ └── api.js
│
└── node_modules
