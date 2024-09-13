# Product Requirements Document (PRD)

**Project Title:** AI Legal Clause Explainer
**Category:** React/Next.js - Web Applications
**Target Audience:** Freelancers, Small Business Owners.

## 1. Executive Summary & Objective
Contracts are designed to be confusing. The "AI Legal Clause Explainer" is a web app where a user pastes a dense block of legalese (e.g., a Non-Compete clause). The React frontend triggers a Next.js Server Action, calling the LLM to translate the text into "Plain English" and highlighting potential "Red Flags" (e.g., overly broad geographic restrictions).

## 2. Core Features & Capabilities
- **Server Actions:** Uses Next.js 14 Server Actions (`"use server"`) to securely call the OpenAI API without building a dedicated `/api` route.
- **Split-Pane Viewer:** A responsive UI displaying the original text on the left and the plain English translation/red flags on the right.
- **PDF Export:** Allows the user to download a summary report of all flagged clauses in the document.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** NLP Translation SaaS.
- **Dependencies:** `openai`, `jspdf`.

### 3.1 Required Directory Structure
```text
AI_Legal_Clause_Explainer/
├── AI_Legal_Clause_Explainer_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── actions.ts
├── components/
│   ├── LegaleseInput.tsx
│   ├── PlainEnglishOutput.tsx
│   └── RedFlagAlerts.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Legal Tech Utility" style. Includes a disclaimer that this is not legal advice.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init AI Legal Clause Explainer`.
  - **Commit 2:** Message: `Build responsive split-pane UI for document comparison`.
  - **Commit 3:** Message: `Add Next.js Server Actions for LLM processing and red flag detection`.

## 5. Security & Edge Cases
- **Liability Disclaimer:** The LLM might misinterpret a clause, leading a user to sign a bad contract. The UI MUST display a persistent, non-dismissible banner stating "AI translations are estimates and do not replace professional legal counsel."
