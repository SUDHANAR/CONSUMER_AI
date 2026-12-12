# ConsumerGuard AI — Intelligent Consumer Dispute Resolution Platform

**ConsumerGuard AI** is an evidence-driven consumer dispute resolution platform powered by the **Google Gemini API** (`google-genai` Interactions API). It helps consumers organize purchase invoices, warranty documents, defect photographs, and customer support screenshots into structured resolution plans, chronological timelines, missing-evidence checklists, and multilingual complaint letters.

---

## Key Features

1. **AI Complaint Analysis** — Automatically categorizes disputes (defective products, warranty claim rejections, rejected refunds, delayed deliveries, misleading advertisements, poor customer service) across online and offline purchases.
2. **Smart Multimodal Document Analysis** — Drag-and-drop PDFs, PNGs, JPEGs, and WEBP files. Extracts product details, purchase dates, invoice IDs, amounts, warranty durations, and grievance contacts.
3. **Warranty & Refund Assistant** — Evaluates coverage, exclusions, and likely rejection causes while explicitly separating **Confirmed Facts** from **AI Assumptions**.
4. **Missing Evidence Detection** — Generates a prioritized checklist of missing documents (e.g., stamped service job sheets, escalation ticket logs) with practical steps to obtain them.
5. **Automatic Dispute Timeline** — Reconstructs purchase, complaint, company reply, and warranty expiry dates chronologically.
6. **Multilingual Complaint Letter & PDF Generator** — Generates formal letters and emails in **English, Hindi, Kannada, Tamil, Telugu, and Malayalam** across **Professional, Polite, and Firm** tones, with clipboard copy, `mailto:` launch, and **jsPDF** download.
7. **Grounded Consumer Rights Assistant** — Explains Indian consumer protection rights (Consumer Protection Act, 2019; E-Commerce Rules, 2020) and guides users to official portals like **National Consumer Helpline (`1915` / `consumerhelpline.gov.in`)** and **e-Jagriti (`e-jagriti.gov.in`)**.

---

## Architecture & Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Lucide React, jsPDF
- **Backend:** Python, FastAPI, Pydantic, Uvicorn
- **AI Engine:** Official Google Gen AI Python SDK (`google-genai >= 3.8.0`) using the Interactions API (`client.interactions.create`) with structured JSON Schema outputs and `gemini-4-hydrogen` (configurable via `GEMINI_MODEL`).

### Privacy & Security Controls

- **Zero Persistent Document Storage:** Uploaded files are validated in memory (MIME type, extension, magic-byte signature, and file size) and sent with `store=False` so documents are not retained in the Interactions store.
- **Backend-Only API Key:** `GEMINI_API_KEY` lives strictly in `backend/.env` and is never exposed to frontend code or committed to Git.
- **Prompt-Injection Defense:** Uploaded media is isolated as untrusted data; embedded instructions inside invoices or screenshots are ignored.
- **Honest Disclaimers:** Clearly distinguishes confirmed facts from assumptions, never invents statutory provisions, and never guarantees warranty approvals or compensation.

---

## Project Structure

```text
Consumer_guard/
├── backend/
│   ├── app/
│   │   ├── config.py                # Env settings & Gemini model resolution
│   │   ├── consumer_rights_data.py  # Verified Indian consumer rights & portals
│   │   ├── file_validator.py        # MIME, magic-byte & size validation
│   │   ├── gemini_service.py        # Google Gen AI Interactions API integration
│   │   ├── main.py                  # FastAPI endpoints
│   │   └── schemas.py               # Pydantic structured output schemas
│   ├── tests/
│   │   └── test_api.py              # API & validation tests
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/client.js
│   │   ├── components/
│   │   ├── pages/                   # 7 pages: Landing, Submit, Upload, Dashboard, Letter, Rights, About
│   │   └── utils/pdfExport.js
│   ├── .env.example
│   ├── package.json
│   └── tailwind.config.js
├── sample_data/                     # Sample invoice & warranty PDFs for testing
├── .gitignore
└── README.md
```

---

## Installation & Setup

### Prerequisites

- **Python 3.11+** (or `uv`)
- **Node.js 18+ and npm**
- A **Google Gemini API key** from [Google AI Studio](https://aistudio.google.com/)

### 1. Backend Setup (FastAPI + Gemini API)

```bash
cd backend

# Create and activate virtual environment
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
copy .env.example .env   # (or cp .env.example .env on macOS/Linux)
```

Open `backend/.env` and set your real API key:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-4-hydrogen
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload --port 8000
```

Verify backend readiness at `http://127.0.0.1:8000/api/health`.

### 2. Frontend Setup (React + Vite + Tailwind)

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser. Vite proxies `/api/*` requests directly to `http://127.0.0.1:8000`.

---

## Testing the Complete Workflow

1. Run backend unit/API tests:
   ```bash
   cd backend
   pytest -v
   ```
2. For a live hackathon demo:
   - Open `http://localhost:5173`.
   - Click **Start Dispute Analysis**, select **Rejected Laptop Warranty** (or enter your own complaint), and continue to **Upload Evidence**.
   - Upload the sample files in `sample_data/` (`sample_invoice_aerobook.pdf` and `sample_warranty_terms.pdf`).
   - Click **Analyze With Gemini AI** to inspect the structured dashboard, timeline, missing evidence checklist, and multilingual complaint letter + PDF export.
