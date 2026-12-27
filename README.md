# AI Incident Post-Mortem Generator: Slack Timeline Sketch

Node.js sketch for pulling Slack incident history, scrubbing a small set of secret shapes, asking a model for a blameless Markdown postmortem, and writing a local report file.

Full write-up: https://muhammadrauf.com/ai-incident-postmortem-generator-slack-timeline/

## Honest scope, read first

Checked on 2026-12-27 by static trace and syntax checks of the complete repository. All four source files contain escaped template literals and cannot load as committed. The test file parses but imports the broken Slack fetcher, and the package test script runs Jest style tests directly with Node instead of Jest. There is no lockfile. Dependencies were not installed, and Slack, the model, the generator, and tests were not run.

Do not use this sketch for a real incident record yet. Mock mode returns a fixed database outage transcript and a fixed missing index postmortem with no mock label in the report. Real Slack collection is capped at 200 top level messages with no pagination, thread replies, incident window, ordering, UTC conversion, user resolution, or permalinks. The scrubber covers four regex shapes only and misses many secret and customer data forms. Model output is unvalidated free form Markdown with no citations, impact fields, action owners, due dates, review state, or prompt injection boundary. Fatal errors are printed without a failure exit code.

## What exists

- Entry point definition for fetch, scrub, synthesise, and write stages
- Slack history fetcher definition with fixed mock transcript
- Four pattern secret scrubber
- Model prompt for summary, timeline, five whys, and action items
- Fixed mock postmortem with three whys
- Local Markdown report writer definition
- Jest style scrubber tests

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Incident-Post-Mortem-Gen.git
cd AI-Incident-Post-Mortem-Gen
npm install
npm start
```

Node.js 18 or newer is the intended baseline. The documented start command will fail until source syntax is repaired.

## Safer workflow

1. Repair syntax, test runner, lockfile, and failure exit codes.
2. Label mock output everywhere or refuse to write it beside real reports.
3. Collect a complete UTC incident window with pagination, threads, ordering, and citations.
4. Test secret and customer data redaction before any external model call.
5. Generate a structured draft with unknowns, impact, contributing factors, action owners, and review state.

## Testing

Needed coverage: clean startup, Jest runner, pagination, thread collection, ordering, UTC conversion, redaction shapes, prompt injection, mock labelling, schema validation, action item fields, file permissions, and failure exit codes.

## Limitations

- All source files cannot load as committed, wrong test runner, no lockfile
- Unlabelled fixed mock transcript and mock postmortem
- Latest 200 messages only, no threads, window, ordering, citations, or permalinks
- Four regex scrubber, many secret and PII forms missed
- Unvalidated model Markdown, no impact, owner, due date, or review workflow
- Fatal errors exit as success

## Contributing

See CONTRIBUTING.md. Synthetic incident data only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
