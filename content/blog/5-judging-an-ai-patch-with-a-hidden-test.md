---
title: Judging a coding agent's patch with a test it never saw
date: 2026-11-30
summary: I built Repro Doctor, a harness that lets a model repair a broken TypeScript repo, then grades the patch with a hidden test. The honest results, including where it does not work.
tags: ai, evaluation
status: published
---

Once a coding agent hands back a diff, there is one question that matters: do I believe it?

The obvious check is to run the tests. The problem is that an agent that can see the check can make the check pass without fixing anything, and in a transcript the two outcomes look identical. Reviewing a patch closely enough to trust it costs about as much attention as writing it.

## The idea: an oracle the agent cannot reach

Repro Doctor is my attempt at an answer. It is a harness that copies a broken TypeScript repository into a sandbox, lets a model run a repair loop on the copy, and only after the session ends scores the result with a test the model never saw.

A few design choices matter more than the code:

- **The oracle lives outside the workspace.** The pass/fail signal comes from a program stored outside the workspace, mounted read-only, run in a separate container on a fresh copy of the repaired tree, after the session has ended. The repository is checksummed before and after to show it was not touched.
- **Same model, same budget, two structures.** The baseline gets a generic instruction. The advanced setup adds a preflight, a hypothesis ledger, a minimal-patch instruction and one feedback retry. Everything else is held equal, and the extra turn and oracle run the advanced setup spends are written down in `docs/EVALUATION.md` instead of left for the reader to find.
- **Test on a repository I did not write.** My ten fixtures are mine, so a good score could just mean I wrote both halves of a puzzle. I added a real case on commander.js, using commander's own regression test from the PR that fixed the bug as the oracle.

## The honest results

After 140 runs (70 per mode), advanced minus baseline is +12.9 points, with a 95% confidence interval of -2.8 to +27.6. That interval includes zero, and the repository says so out loud: by the decision rule fixed before the batch ran, that is a null result. The headline comparison is not statistically distinguishable from noise yet.

On commander.js the result was more interesting than a score. All 1,371 of its own tests pass while the bug is still present. The agent did not repair it. The patches it produced on commander and on a second real repository each looked plausible, and each was rejected by the upstream project's own regression tests. That is exactly the failure mode the harness exists to catch.

The real-repository runs also exposed seven defects in my own harness, not in the agent: stripped dependencies, a budget line off by six calls, a file reader that showed only the first 4% of an 87,607-byte file, and four more. All fixed and covered by regression tests. A benchmark you cannot trust is worse than no benchmark.

## Where this leaves the harness

The repair scoring is still an open question; the numbers do not yet establish that the advanced structure helps. Separate from the scoring, the harness has a `verify` command: it applies any unified diff, from another agent, a colleague or git, and returns a verdict with no model and no API key. Docker and an OpenAI API key are only needed for the repair loop.

Code and evaluation notes: [github.com/lanss-id/repro-doctor](https://github.com/lanss-id/repro-doctor), with the walkthrough on the [project page](https://lanss-id.github.io/repro-doctor/).
