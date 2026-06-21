# AI Study Assistant

A full-stack AI-powered study tool that helps students perform common academic tasks such as concept explanation, summarization, quiz generation, and translation. The application uses Google's Gemini 2.5 Flash model through a FastAPI backend, with a React and Tailwind CSS frontend.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [System Architecture](#system-architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Request Workflow](#request-workflow)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Design Decisions](#design-decisions)
- [Error Handling](#error-handling)
- [Security Considerations](#security-considerations)
- [Future Improvements](#future-improvements)
- [Demo Video](#demo-video)
- [Challenges Faced](#challenges-faced)
- [Learning Outcomes](#learning-outcomes)
- [Conclusion](#conclusion)
- [Author](#author)

## Overview

AI Study Assistant allows a user to input text and select one of ten study-related features. The selected feature determines the prompt template sent to the Gemini API. The backend formats the request, calls Gemini, and returns the generated response to the frontend, where it is rendered as Markdown and stored in local browsing history.

The project is split into two independently deployable components:

- `FRONTEND/` — a React single-page application built with Vite
- `BACKEND/` — a FastAPI service that handles validation, prompt construction, and Gemini API communication

## Features

| Feature | Description |
|---|---|
| Explain Concept | Provides a detailed explanation of a given topic or term |
| Summarize Text | Condenses long-form text into a concise summary |
| Generate Quiz | Creates multiple-choice questions based on the input text |
| Bullet Points | Converts text into organized bullet-point format |
| Rewrite Professionally | Rewrites informal text in a professional tone |
| Explain Like I'm 5 | Simplifies complex concepts into easy-to-understand language |
| Interview Questions | Generates relevant interview questions with ideal answers |
| Generate Flashcards | Produces question-and-answer flashcards from the input text |
| Translate Text | Translates input text into a user-specified target language |
| Create Study Plan | Builds a structured, timeline-based study plan |

Additional frontend capabilities:

- Local history of generated responses, persisted using `localStorage`
- Copy-to-clipboard for generated responses
- Loading and error states for all API interactions
- Responsive layout for desktop and mobile viewports

## System Architecture

The application follows a three-tier architecture:

1. **Frontend (React + Vite)** — Collects user input, lets the user select a feature, and sends a request to the backend API. Renders the returned Markdown response and manages local history.
2. **Backend (FastAPI)** — Validates incoming requests, resolves the correct prompt template for the selected feature, formats the prompt with the user's input, and calls the Gemini API.
3. **Gemini 2.5 Flash API** — Processes the formatted prompt and returns a generated text response, which the backend relays back to the frontend unmodified (aside from whitespace trimming).
┌─────────────┐        HTTP POST         ┌──────────────┐        API Call        ┌──────────────┐

│   Frontend   │ ───────────────────────▶ │   Backend    │ ──────────────────────▶ │  Gemini API  │

│ (React/Vite) │ ◀─────────────────────── │  (FastAPI)   │ ◀────────────────────── │ (2.5 Flash)  │

└─────────────┘     JSON Response        └──────────────┘     Generated Text      └──────────────┘
The backend acts as the sole intermediary between the client and Gemini. The frontend never communicates with the Gemini API directly, which keeps the API key server-side only.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| HTTP Client | Axios |
| Markdown Rendering | react-markdown, remark-gfm |
| Backend Framework | FastAPI |
| Server | Uvicorn |
| Data Validation | Pydantic |
| Environment Management | python-dotenv |
| AI Model | Google Gemini 2.5 Flash |
| Language (Backend) | Python 3.11+ |
| Language (Frontend) | JavaScript (ES6+) |

## Project Structure
AI-Study-Assistant/

├── BACKEND/

│   ├── main.py

│   ├── routes/

│   │   └── generate.py

│   ├── services/

│   │   └── gemini_service.py

│   ├── prompts/

│   │   └── prompt_templates.py

│   ├── schemas/

│   │   └── request_models.py

│   ├── .env.example

│   ├── requirements.txt

│   └── runtime.txt

│

└── FRONTEND/

├── src/

│   ├── api/

│   │   └── generateService.js

│   ├── components/

│   │   ├── Sidebar.jsx

│   │   ├── FeatureSelector.jsx

│   │   ├── HistoryList.jsx

│   │   ├── InputPanel.jsx

│   │   ├── ResponseCard.jsx

│   │   ├── EmptyState.jsx

│   │   ├── LoadingSpinner.jsx

│   │   ├── ErrorBanner.jsx

│   │   └── CopyButton.jsx

│   ├── constants/

│   │   └── features.js

│   ├── hooks/

│   │   └── useHistory.js

│   ├── utils/

│   │   └── formatDate.js

│   ├── App.jsx

│   ├── main.jsx

│   └── index.css

├── index.html

├── package.json

├── tailwind.config.js

├── vite.config.js

└── .env.example
## Request Workflow

1. The user selects a feature (for example, `summarize_text`) from the sidebar and enters text into the input panel.
2. If the selected feature is `translate_text`, an additional target language field is shown and required.
3. On clicking Generate, the frontend sends a `POST` request to `/api/generate` with the feature, input text, and target language (if applicable).
4. The backend validates the request body using Pydantic models defined in `schemas/request_models.py`. Empty or oversized text, and unrecognized feature names, are rejected at this stage.
5. The route handler in `routes/generate.py` retrieves the corresponding prompt template from `prompts/prompt_templates.py` and formats it with the user's input.
6. The formatted prompt is passed to `services/gemini_service.py`, which calls the Gemini 2.5 Flash API using the configured API key.
7. The generated response text is returned to the route handler, wrapped in a `GenerateResponse` model, and sent back to the frontend as JSON.
8. The frontend renders the response as Markdown, saves the interaction (feature, input, output, timestamp) to local history, and displays it in the response card.

## Installation

### Prerequisites

- Python 3.11+ (recommended)
- Node.js 18+ (recommended)
- A valid Google Gemini API key

### Backend Setup

```bash
cd BACKEND
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env and set GEMINI_API_KEY
uvicorn main:app --reload
```

The backend will be available at `http://127.0.0.1:8000`. Interactive API documentation is available at `http://127.0.0.1:8000/docs`.

### Frontend Setup

```bash
cd FRONTEND
npm install
cp .env.example .env
# Edit .env and set VITE_API_BASE_URL if different from default
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## Environment Variables

### Backend (`BACKEND/.env`)

| Variable | Description | Required |
|---|---|---|
| `GEMINI_API_KEY` | API key for Google Gemini | Yes |
| `GEMINI_MODEL` | Gemini model identifier (defaults to `gemini-2.5-flash`) | No |

### Frontend (`FRONTEND/.env`)

| Variable | Description | Required |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the backend API (defaults to `http://localhost:8000`) | No |

Neither `.env` file is committed to the repository. Use the provided `.env.example` files as templates.

## API Documentation

### `POST /api/generate`

Generates an AI response for the specified feature and input text.

**Request Body**

```json
{
  "feature": "explain_concept",
  "text": "Binary Search",
  "target_language": null
}
```

| Field | Type | Required | Notes |
|---|---|---|---|
| `feature` | string | Yes | Must be one of the ten supported feature identifiers |
| `text` | string | Yes | Cannot be empty; subject to a maximum length constraint |
| `target_language` | string or null | Conditional | Required only when `feature` is `translate_text` |

**Successful Response — `200 OK`**

```json
{
  "feature": "explain_concept",
  "response": "Binary Search is an efficient algorithm for finding a specific item within a sorted list..."
}
```

**Error Responses**

| Status Code | Condition |
|---|---|
| `400` | Invalid feature name, or missing `target_language` for `translate_text` |
| `422` | Request body fails Pydantic validation (e.g. empty `text`) |
| `502` | Gemini API call failed |
| `500` | Unhandled server-side exception |

## Design Decisions

**Centralized prompt templates.** All prompt strings are stored in `prompts/prompt_templates.py` as a dictionary keyed by feature name, rather than being constructed inline within route handlers. This keeps prompt engineering separate from request-handling logic and makes prompts easier to review and modify independently of the API code.

**Service layer separation.** Gemini API calls are isolated in `services/gemini_service.py`, rather than placed directly in the route handler. This keeps the route handler focused on request validation and response formatting, and makes the Gemini integration easier to test or replace independently.

**Single generation endpoint.** Rather than creating ten separate endpoints (one per feature), a single `/api/generate` endpoint accepts a `feature` parameter that determines which prompt template to use. This avoids duplicating request/response handling logic across ten near-identical endpoints.

**Client-side history without a database.** History is stored in the browser's `localStorage` rather than a backend database. Given the scope of the project, this avoids the overhead of a persistence layer while still providing a usable history feature across page reloads.

## Error Handling

The backend distinguishes between several error categories:

- **Validation errors** are caught by Pydantic at the schema level before reaching route logic, returning `422 Unprocessable Entity` with details on which field failed validation.
- **Invalid feature names** are explicitly checked in the route handler and return `400 Bad Request`.
- **Missing target language for translation** is explicitly checked and returns `400 Bad Request`.
- **Gemini API failures** (including network errors and empty or safety-blocked responses) are caught in the service layer and surfaced as `502 Bad Gateway` with a descriptive message.
- **Unhandled exceptions** are caught by a global exception handler in `main.py`, returning a generic `500 Internal Server Error` rather than exposing internal stack traces.

On the frontend, all API calls are wrapped in try/catch blocks. Network failures, validation errors, and Gemini errors are caught and displayed to the user through a dismissible error banner, without crashing the application state.

## Security Considerations

- The Gemini API key is stored exclusively in the backend's `.env` file and is never exposed to the frontend or included in any client-side code or network response.
- The frontend communicates only with the backend's `/api/generate` endpoint; it has no direct access to the Gemini API or its credentials.
- `.env` files are excluded from version control via `.gitignore` in both `FRONTEND/` and `BACKEND/`.
- Input text is length-validated on the backend to reduce the risk of excessively large payloads being forwarded to the Gemini API.
- CORS is configured on the backend to restrict allowed origins rather than accepting requests from any origin.

## Future Improvements

- Add user authentication to support per-user history and saved sessions
- Persist history in a backend database instead of `localStorage`, enabling cross-device access
- Add rate limiting on the backend to protect against API quota exhaustion
- Add automated tests for backend routes and services
- Support file uploads (e.g. PDF or DOCX) as input sources for generation features
- Add streaming responses from Gemini for improved perceived performance on longer outputs

## Demo Video

[https://drive.google.com/file/d/1uCq-NBW8BFTGkFcNOtxpusLqJkx1cdeg/view?usp=drive_link]

## Challenges Faced

- **Model name configuration errors.** An incorrectly formatted environment variable for the Gemini model name (containing literal quotation marks) caused a `400` error from the Gemini API that was difficult to trace initially, since the same model name worked correctly in an isolated Python script that did not rely on environment variables.
- **Gemini free-tier rate limits.** Repeated testing during development triggered `429 Too Many Requests` errors due to the free-tier quota on the Gemini API, which required distinguishing rate-limit errors from genuine API failures in the error-handling logic.
- **Python version mismatch during deployment testing.** A newer Python version did not have prebuilt wheels available for one of the backend's compiled dependencies, causing build failures that were resolved by explicitly pinning the Python version used by the deployment environment.
- **Layout constraints in the sidebar.** A flexbox sizing issue caused the history list to render with no visible height, making saved history entries technically present in state but not visible or interactive in the UI.

## Learning Outcomes

- Designing a clean separation between API routing, business logic, and external service integration in a FastAPI application
- Using Pydantic for structured request validation and centralized error handling
- Managing environment-specific configuration safely across frontend and backend services
- Debugging issues that span multiple layers of a system, including environment variables, API contracts, and UI layout
- Building a component-based React frontend with clear state ownership and a reusable API service layer
- Understanding the practical effects of third-party API rate limits and free-tier constraints on application behavior

## Conclusion

AI Study Assistant demonstrates a complete full-stack integration of a large language model into a practical, feature-driven application. The project emphasizes clean separation of concerns between the frontend, backend, and AI service layer, along with explicit validation and error handling at each stage of the request lifecycle.

## Author

**Subhangi Banerjee**
GitHub: [https://github.com/cressica18](https://github.com/cressica18)
Repository: [https://github.com/cressica18/AI-Study-Assisstant](https://github.com/cressica18/AI-Study-Assisstant)
