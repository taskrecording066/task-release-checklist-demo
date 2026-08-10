# Release checklist validation

This is a short release-readiness task designed for a 15–25 minute recording.

## Goal
Review a release candidate and determine whether it is safe to ship, using a realistic release checklist.

## Apps to use
- GitHub
- VS Code
- Terminal or project dashboard

## Exact recording steps
1. Open the repo and explain that you are doing a release check before shipping.
2. Review the version number, changelog state, and deployment notes.
3. Confirm the release is only ready if the core checks are complete.
4. Point out that the version is set, the changelog is ready, and tests are passing, but deployment notes are still missing.
5. Explain that missing deployment documentation is a release blocker, even if the code itself is healthy.
6. State the final verdict: not ready to ship until the deployment notes are completed and verified.
7. Summarize the recommendation in plain language: the change is functionally okay, but operational readiness is incomplete.

## What you should say while recording
- "I do not release based on code quality alone. I also need operational readiness."
- "The product can be technically sound and still be blocked if the rollout plan is incomplete."
- "This is a classic example of a release that is almost ready but not ready to ship."

## Deliverable
A final release verdict with a clear statement of what is complete, what is missing, and whether the release should proceed.
