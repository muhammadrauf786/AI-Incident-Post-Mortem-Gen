# AI Incident Post-Mortem Gen

An SRE / Reliability Engineering ChatOps utility. Automatically generates professional, blameless Markdown Post-Mortem documents from chaotic Slack incident channels.

## Features
- **Slack Ingestion:** Pulls the message history of an incident channel.
- **Security Scrubber:** Redacts sensitive PII and API keys from the chat transcript *before* passing it to OpenAI.
- **Blameless AI Synthesis:** Extracts a chronological timeline and enforces a blameless culture (focusing on system failures, not human error) utilizing a "Five Whys" root-cause analysis structure.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set Environment Variables:
   ```
   SLACK_BOT_TOKEN=xoxb-your-token
   INCIDENT_CHANNEL_ID=C123456789
   OPENAI_API_KEY=your_api_key
   ```
3. Run the Generator:
   ```bash
   npm start
   ```

**Author:** Muhammad Rauf
