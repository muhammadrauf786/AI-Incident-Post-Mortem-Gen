# Product Requirements Document (PRD)

**Project Title:** AI Incident Post-Mortem Gen
**Category:** Full Stack Cloud & DevOps
**Target Audience:** SRE Teams, Engineering Managers.

## 1. Executive Summary & Objective
Writing incident reports (Post-Mortems) after a stressful 3 AM outage is universally hated. The "AI Incident Post-Mortem Gen" hooks into PagerDuty or a Slack channel export. The Node.js script reads the chaotic timeline of Slack messages ("Is the DB down?", "Restarting pods", "Okay we're back"). The LLM synthesizes this into a professional, blameless Markdown Post-Mortem document with a structured "Five Whys" root-cause analysis.

## 2. Core Features & Capabilities
- **Slack/PagerDuty Ingestion:** Uses OAuth to pull the chat history of an incident channel.
- **Timeline Extraction:** The AI extracts the exact chronological timeline of detection, response, and resolution from the messy human chat logs.
- **Blameless Output:** The prompt strictly enforces a "Blameless Culture", ensuring the report says "The deployment script failed" instead of "Dave broke production."

## 3. Technical Specifications & Architecture
- **Language:** Node.js (JavaScript).
- **Paradigm:** ChatOps & NLP Synthesis.
- **Dependencies:** `@slack/web-api`, `openai`, `fs-extra`.

### 3.1 Required Directory Structure
```text
AI_Incident_Post_Mortem_Gen/
├── AI_Incident_Post_Mortem_Gen_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── slack_fetcher.js
│   ├── postmortem_ai.js
│   └── report_writer.js
└── tests/
    └── generator.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "SRE / Reliability Engineering" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Incident Post-Mortem Generator`.
  - **Commit 2:** Message: `Add Slack API integration for chat log extraction`.
  - **Commit 3:** Message: `Integrate LLM Timeline synthesis and blameless Root Cause Analysis`.

## 5. Security & Edge Cases
- **Data Leakage in Reports:** Slack channels often contain panic-pasted API keys or customer PII during an outage. The script MUST run a regex scrubber to redact secrets (e.g., `sk-[a-zA-Z0-9]{48}`) *before* sending the transcript to the OpenAI API.
