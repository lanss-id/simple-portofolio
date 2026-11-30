---
title: The 147-file branch
date: 2026-11-30
summary: The first version of an audio studio redesign I worked on grew to 147 files on one branch. The case study on my work page records how it shipped instead. Some notes on small pull requests.
tags: workflow, code-review
status: published
---

The work page of this site carries a case study I can only tell in public-safe detail, because the code is my employer's and private. The facts it records are these: I redesigned an audio studio from separate tools into one page with a single session feed for Text to Speech, Music, Sound Effects and Transform. The first version of that redesign grew to 147 files on one branch. I split it into small pull requests, in increments of at most about 400 lines, so reviewers could actually review it. Change Voice, Transcribe and Video to Sound each have an end-to-end journey, and each journey passed before the redesign went to the team's staging environment in early November 2026.

That is the documented part. What follows is not a claim about what happened there, just the general practice the story points at, spelled out because I get asked about it.

A pull request has two budgets, and they are not the same. The author budget is how much context the person who wrote the change can hold. The reviewer budget is how much a colleague can actually read in one sitting, and it is almost always smaller. A branch that only respects the author budget tends to get a ceremonial review: scroll, nod, approve the shape of the diff.

A size limit like 400 lines is not really about the number. It is a forcing function with two useful effects. It keeps each PR inside a reviewer's sitting, so feedback comes back about substance instead of about the diff's shape. And it makes coupling visible early: a change that cannot be split into pieces that each stand alone is usually telling you something about its own design.

The other habit the case study records is cutting verification along user journeys rather than along files. "This journey works end to end" is a statement a reviewer can check and disagree with. "These 40 files changed" is not.

None of this is exotic. It is the same advice floating around every engineering team, written down here so the next time a branch starts growing past one sitting, the rule is already on record: split it before it gets a PR.
