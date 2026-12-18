---
name: Start Requirements
description: Start requirements discovery from a Jira issue key.
agent: Requirements Agent
---

Start Stage 1. Jira ticket ID: ${input:ticketId:Enter Jira issue key}. Retrieve the issue if an approved Jira integration is available. Ask clarifying questions and wait for my answers before finalizing `requirements.md`. Do not invent ticket details.
