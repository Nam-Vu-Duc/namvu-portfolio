# 📊 Automated portfolio website powered by synchronization pipeline.
---

## 🎯 What is This?

This project combines two key components:

1. **Portfolio Website** — A responsive, component-rich portfolio built with React, TypeScript, and Tailwind CSS
2. **CV-to-Portfolio Pipeline** — An event-driven automation system that extracts CV data using AI and keeps your portfolio always in sync

**Why?** Updating a portfolio manually every time you change your CV is tedious. This system treats your CV as the single source of truth and automatically propagates updates across your entire portfolio.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    CV-to-Portfolio Pipeline                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Edit CV (Canva)                                                │
│       ↓                                                         │
│  Store on Google Drive (Source of Truth)                        │
│       ↓                                                         │
│  Google Apps Script detects changes                             │
│       ↓                                                         │
│  Google Gemini extracts & structures data                       │
│       ↓                                                         │
│  Validates JSON format & schema                                 │
│       ↓                                                         │
│  Commits to GitHub (data/data.json)                             │
│       ↓                                                         │
│  Triggers Vercel deployment                                     │
│       ↓                                                         │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│               Portfolio Website (This Repo)                     │
├─────────────────────────────────────────────────────────────────┤
│  • Reads from src/data/data.json                                │
│  • Renders components dynamically                               │
│  • Deploys automatically via Vercel                             │
│  • Built with React, TypeScript, Tailwind CSS                   │
└─────────────────────────────────────────────────────────────────┘
```
---

## 🔄 Pipeline Components

### 1️⃣ Source: Google Drive + Canva

- **Authoring Tool:** Canva (easy, visual CV editing)
- **Storage:** Google Drive (centralized, versioned)
- **Access:** Shared folder for automated retrieval

### 2️⃣ Orchestration: Google Apps Script

Detects file changes and triggers the pipeline:
- Monitors Google Drive for CV file updates
- Extracts PDF content
- Passes content to Gemini for processing
- Commits structured JSON to GitHub

### 3️⃣ Processing: Google Gemini

Converts unstructured CV text into structured JSON:

**Input (Raw CV Text):**
```
Senior Data Engineer at Acme Corp (2022-Present)
• Built ETL pipelines processing 50TB+ daily
• Led team of 3 engineers
```

**Output (Structured JSON):**
```json
{
  "role": "Senior Data Engineer",
  "company": "Acme Corp",
  "duration": "2022-Present",
  "description": [
    "Built ETL pipelines processing 50TB+ daily",
    "Led team of 3 engineers"
  ]
}
```

**Prompt Engineering:**
- Strict JSON format enforcement
- Retry mechanism on invalid output
- Schema validation against expected types

### 4️⃣ Data Validation

Ensures data integrity before committing:

✅ Valid JSON format  
✅ Required fields present  
✅ Consistent data types  
✅ No duplicate entries  

### 5️⃣ Storage & Deployment

- **Repository:** GitHub (commits via Apps Script)
- **Data File:** `src/data/data.json`
- **Deployment:** Vercel auto-rebuilds on commit
- **CDN:** Global edge distribution

---

## 🎯 Key Features

✨ **Fully Automated** — CV changes automatically propagate to portfolio  
🧠 **AI-Powered** — Gemini extracts & structures CV data  
📦 **Single Source of Truth** — CV is authoritative data source  
⚡ **Event-Driven** — Updates triggered on CV changes  
🚀 **Instant Deployment** — Vercel auto-deploys changes  
🔄 **Version Control** — All changes tracked in Git  
📱 **Responsive Design** — Works beautifully on all devices  

## 🙌 About

Created by **Namvu**  

### Get In Touch
- 💼 [LinkedIn](https://www.linkedin.com/in/nam-vu-duc/)
- 📧 [Email](mailto:namvd.dev@gmail.com)