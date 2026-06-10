# 🎓 CTDT-Galgotias-Batch No:5-Task 3- Waterfall models and product development

<div align="center">

![Task Badge](https://img.shields.io/badge/Task-03-7c3aed?style=for-the-badge&logo=notion)
![Course Badge](https://img.shields.io/badge/Course-CTDT-06b6d4?style=for-the-badge)
![Batch Badge](https://img.shields.io/badge/Batch-5-f59e0b?style=for-the-badge)
![Model Badge](https://img.shields.io/badge/Model-Waterfall-10b981?style=for-the-badge)

**Critical Thinking, Design Thinking, Leadership and Teamwork**  
Galgotias University · Batch No: 5 · Task #03

</div>

---

## 📌 Task Overview

> **Imagine you need to develop a product for a new startup company. Initially you are going with the Waterfall model for Product Development.**

This repository contains the complete **Waterfall Development Model** for **EduNest** — a Smart Campus App designed to revolutionize how college students manage their academic life.

---

## 🚀 Product Concept — EduNest: Smart Campus App

**EduNest** is an all-in-one mobile application for college students that provides:

| Feature | Description |
|---|---|
| 📅 Smart Timetable | Auto-synced class schedules with real-time updates |
| ✅ Attendance Tracker | Track per-subject attendance with shortage alerts |
| 📝 Assignment Hub | Submit, track, and collaborate on assignments |
| 💬 Campus Connect | Peer messaging and college notice board |
| 📊 Grade Analytics | Visual grade reports and CGPA projections |
| 🎯 Placement Prep | Resources, mock tests, and company shortlists |

---

## 💧 Waterfall Development Model

The Waterfall model follows a **sequential, linear approach** where each phase must be completed before the next begins.

```
┌─────────────────────────────────────────────────┐
│         WATERFALL DEVELOPMENT MODEL              │
│              for EduNest App                     │
└─────────────────────────────────────────────────┘

  ┌──────────────────────────────────────┐
  │  🔍 Phase 1: Requirements Analysis   │ ── 2 Weeks
  └──────────────┬───────────────────────┘
                 │ ▼
  ┌──────────────────────────────────────┐
  │  🏗️  Phase 2: System Design          │ ── 3 Weeks
  └──────────────┬───────────────────────┘
                 │ ▼
  ┌──────────────────────────────────────┐
  │  💻 Phase 3: Implementation          │ ── 8 Weeks
  └──────────────┬───────────────────────┘
                 │ ▼
  ┌──────────────────────────────────────┐
  │  🧪 Phase 4: Testing & Integration   │ ── 3 Weeks
  └──────────────┬───────────────────────┘
                 │ ▼
  ┌──────────────────────────────────────┐
  │  🚀 Phase 5: Deployment              │ ── 1 Week
  └──────────────┬───────────────────────┘
                 │ ▼
  ┌──────────────────────────────────────┐
  │  🔧 Phase 6: Maintenance             │ ── Ongoing
  └──────────────────────────────────────┘
```

---

## 📋 Phase Breakdown

### 🔍 Phase 1 — Requirements Analysis *(2 Weeks)*
Gather and document all functional and non-functional requirements.

**Activities:**
- Stakeholder interviews & surveys (students, faculty, admin)
- Software Requirements Specification (SRS) document
- Feasibility study (technical, financial, operational)
- Risk identification and mitigation planning

**Deliverable:** SRS Document, Risk Register

---

### 🏗️ Phase 2 — System Design *(3 Weeks)*
Translate requirements into architecture blueprints and wireframes.

**Activities:**
- High-Level Design (HLD) — System architecture overview
- Low-Level Design (LLD) — Module-level design
- UI/UX wireframes & interactive prototypes
- Database schema design (Entity Relationship Diagram)

**Deliverable:** HLD Document, LLD Document, Wireframes, ERD

---

### 💻 Phase 3 — Implementation *(8 Weeks)*
Developers write and integrate code based on approved design documents.

**Tech Stack:**

| Layer | Technology |
|---|---|
| Mobile Frontend | React Native (iOS & Android) |
| Backend API | Node.js + Express.js |
| Database | MongoDB + Redis (cache) |
| Cloud | AWS (EC2, S3, Lambda) |
| CI/CD | GitHub Actions |

**Deliverable:** Source Code, API Documentation, Build Artifacts

---

### 🧪 Phase 4 — Testing & Integration *(3 Weeks)*
Rigorous testing to ensure quality and reliability.

**Testing Types:**
- ✅ Unit Testing — Individual component testing
- ✅ Integration Testing — Module interaction testing
- ✅ User Acceptance Testing (UAT) — With real students
- ✅ Performance & Load Testing — 10,000+ concurrent users
- ✅ Security Testing — Penetration and vulnerability testing

**Deliverable:** Test Reports, Bug Reports, QA Sign-off

---

### 🚀 Phase 5 — Deployment *(1 Week)*
Release EduNest to production and onboard the first campus.

**Activities:**
- App Store & Google Play submission and approval
- Cloud infrastructure configuration (AWS setup)
- Campus administrator onboarding
- Go-live monitoring with rollback plan

**Deliverable:** Live Application, Deployment Report

---

### 🔧 Phase 6 — Maintenance *(Ongoing)*
Continuous support, updates, and enhancements.

**Activities:**
- Bug fixes & security patches
- Feature enhancements (v2.0 roadmap)
- 24/7 technical support
- Monthly performance reviews

**Deliverable:** Patch Notes, Monthly Reports

---

## 📅 Project Timeline (18 Weeks)

```
Phase             │ Wk 1-2 │ Wk 3-5 │ Wk 6-13 │ Wk 14-16 │ Wk 17 │ Wk 18+
──────────────────┼────────┼────────┼─────────┼──────────┼───────┼───────
🔍 Requirements   │ ██████ │        │         │          │       │
🏗️  System Design  │        │ ██████ │         │          │       │
💻 Implementation  │        │        │ ████████│          │       │
🧪 Testing        │        │        │         │ ████████ │       │
🚀 Deployment     │        │        │         │          │ █████ │
🔧 Maintenance    │        │        │         │          │       │ ████
```

---

## ⚖️ Waterfall Model — Pros & Cons

| ✅ Advantages | ⚠️ Limitations |
|---|---|
| Clear phase structure | Inflexible to requirement changes |
| Easy to manage | Testing happens late in cycle |
| Strong documentation | No working software until end |
| Predictable cost & timeline | High risk if requirements unclear |
| Works well for stable requirements | Not ideal for complex/large projects |

---

## 🗂️ Repository Structure

```
CTDT-Galgotias-Batch No:5-Task 3/
│
├── 📄 README.md      ← This file (with Lucid Chart link)
├── 🌐 index.html     ← Interactive Waterfall Model Web Visualization
├── 🎨 style.css      ← Styles for the web visualization
└── ⚡ script.js      ← Animations and interactivity
```

---

## 🔗 Lucid Chart — Waterfall Model

> 📊 **[View Waterfall Model on Lucid Chart](https://lucid.app/lucidchart/14ca882f-373b-4d34-8533-0e6cba2bca1a/edit?viewport_loc=-4199%2C-249%2C6542%2C4538%2C0_0&invitationId=inv_25db9fe7-bb96-4b11-b7ab-27329195a714)**
>
> Click the link above to view the full interactive Waterfall Development Model for EduNest created in Lucid Chart.

---

## 🌐 Interactive Web Visualization

Open `index.html` in your browser to view the full interactive Waterfall Model with:
- 💜 Animated phase cards with scroll reveal
- 📊 Interactive Gantt chart
- 🌟 Parallax orb effects
- 📋 Complete submission details

---

## 📬 Submission Details

| Field | Details |
|---|---|
| **Course** | Critical Thinking, Design Thinking, Leadership & Teamwork |
| **College** | Galgotias University |
| **Batch** | Batch No: 5 |
| **Task** | Task #03 — Waterfall Models and Product Development |
| **Product** | EduNest — Smart Campus App |
| **Model** | Waterfall Development Model |
| **Path** | `CTDT-Galgotias-Batch No:5-Task 3- Waterfall models and product development` |

---

<div align="center">

Made with ❤️ for the Critical Thinking, Design Thinking, Leadership & Teamwork Course  
**Galgotias University · Batch 5 · Task #03**

</div>
