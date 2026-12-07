---
title: Seaf Elsayed · Common Canvas Group Business
description: Group outfit planner, Seaf’s contribution, and the save-and-reload review.
---

# Common Canvas group outfit planner

**Seaf Elsayed · IS117-007 · Published classroom demo**

[Try Layout A · Team launch choice](https://seafelsayed.github.io/is117-brand-studio/group-planner.html?layout=a) · [Try Layout B](https://seafelsayed.github.io/is117-brand-studio/group-planner.html?layout=b) · [Group repository](https://github.com/seafelsayed/is117-brand-studio) · [Planner code](https://github.com/seafelsayed/is117-brand-studio/blob/main/public/group-planner.js) · [Build record](https://seafelsayed.github.io/is117-brand-studio/group-build.html) · [Improve record](https://seafelsayed.github.io/is117-brand-studio/group-improve.html)

## Customer task

A student getting dressed for class wants a quick outfit starting point. The planner lets them choose a white tee size and quantity, add an optional styling idea, and save a local demo estimate. They can reopen it after refreshing. The demo accepts no payments or bookings. A gives the student a separate review step. B displays the summary on the same page. We chose **A** because the separate step makes it easier to confirm the selections and total.

## What I contributed

I owned the guided Layout A assignment, coordinated the team, chose the design direction, and checked Layout B. I changed the quantity from two shirts to one and saw the estimate drop from $56.00 to $28.00. I also checked the save-and-reopen flow. Varnit Monga owned the Layout B assignment, suggested visual styling previews, and cross-checked the missing-size path in A. Codex helped implement both flows, generate the shared artwork, and run browser checks. [Agreed roles and reported checks](https://seafelsayed.github.io/is117-brand-studio/group-build.html#team)

## What changed after review

- **Plan feedback.** Varnit proposed visuals for the styling ideas. Both layouts now show the same three optional previews and short descriptions. Seaf reported that Varnit reviewed the result and said the previews addressed his suggestion. [Issue #11 and follow-up](https://github.com/seafelsayed/is117-brand-studio/issues/11)
- **Outside-team feedback.** A reviewer hesitated while looking for Save in B. We added **Review and save** near the selection heading. It brings the shopper to the summary and leaves saving as a separate action. On the reported retry, the same reviewer found Save more easily and recovered the same reference and **$56.00** after refresh. [Issue #12](https://github.com/seafelsayed/is117-brand-studio/issues/12) · [Fix and retry record](https://seafelsayed.github.io/is117-brand-studio/group-improve.html#retry)

The browser tests separately checked validation, the keyboard shortcut, and save/reload in both layouts. The shopper’s data stays in that browser. The shared repository also contains the separate individual T-shirt checkout.

## Live demo

Open **Layout B**, choose **M**, quantity **2**, and **Keep it easy**. Use **Review and save**, confirm **$56.00**, and save. Read the reference aloud, reload the same tab, and reopen the matching plan. Point to issue #12, then explain why A remains the launch choice.
