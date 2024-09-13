# AI Legal Clause Explainer

A Legal Tech utility designed to help freelancers and small business owners decode confusing contracts. Paste in dense legalese, and our AI will translate it into plain English while explicitly highlighting potential red flags (like overly broad non-competes).

**Disclaimer: This tool is for educational purposes only and does NOT constitute professional legal advice.**

## Features
- **Plain English Translation:** Instantly demystifies complex legal jargon.
- **Red Flag Detection:** Automatically identifies aggressive or non-standard clauses that might harm you.
- **Next.js Server Actions:** Secure, direct communication with the LLM without setting up a separate API route.
- **PDF Export:** Downloads a neat summary of the translation and flagged risks using `jspdf`.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
