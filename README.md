# Agent-RH Test Atlas

A small prototype of a **test atlas**: a static page that maps the test flows of an AI assistant, with the expected behaviour in Given/When/Then, the evidence behind each flow, the requirement gaps found, and the status of each test.

The system under study is [Agent-RH](https://github.com/Alan1s/Agent-RH), an HR assistant I built in a course with n8n (Cohere, Neon/Postgres, Telegram). It answers HR questions from a policy manual (RAG) and looks up vacation balances and hours bank in a SQL table.

## Why this exists

In my work as a QA analyst I use a test map to plan and track automation. This repo applies the same idea (data-driven pages, flows in Given/When/Then, labelled origin, gaps, status) to a public project of my own, so it can be shown without any employer data.

## What is inside

| Path | Content |
|---|---|
| `index.html` | Static page with three tabs: Overview, Flows, Gaps. No build step. |
| `data/flows.js` | 15 test flows (Given/When/Then, tools, evidence, origin, priority, status). |
| `data/gaps.js` | 6 requirement and design gaps with evidence and a suggestion. |

To use it, download the repo and open `index.html` in a browser.

## How to read the labels

- **CONFIRMED**: read directly in the Agent-RH repo (system prompt, workflow nodes, SQL data).
- **INFERRED**: deduced from the repo; it still needs to be verified by running the agent.
- **RECOMMENDED**: a test I propose; the repo does not describe it.

## Honest status

- Nothing has been executed. The n8n trial I used in the course expired, so every flow is `not-started`.
- The gaps come from reading the workflow, the system prompt and the data, not from running the agent.
- This is an AI-assisted draft (I used Claude to build the page and a first version of the flows). The scenarios are being reviewed by me.
- The company manual and the sample employee data come from the course material; they are fictional and not mine.

## Next steps

- Run the flows against a working n8n instance and update the statuses.
- Add an automated evaluation with Promptfoo (LLM-as-judge) to compare answers with the manual and the database (gap G-06).
