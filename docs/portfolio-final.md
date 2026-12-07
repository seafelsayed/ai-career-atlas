---
title: Seaf Elsayed · Portfolio Project
description: How the portfolio helps a hiring manager find an internship target, project contributions, and evidence.
---

# Portfolio project

**Seaf Elsayed · NJIT Business Information Systems · Target role: Information systems intern**

[Open the live portfolio](/portfolio-a) · [Try the alternate layout](/portfolio-b) · [See the portfolio code](https://github.com/seafelsayed/ai-career-atlas/tree/main/docs) · [Résumé draft](/resume) · [GitHub profile](https://github.com/seafelsayed) · [LinkedIn profile](https://www.linkedin.com/in/seaf-elsayed-a36a3927b)

## Problem and audience

A hiring manager reviewing a student portfolio needs to find the intended role, see what the student actually contributed, and open the work and its evidence. I chose Layout A because it puts project evidence first while keeping the résumé one click from the header. Layout B leads with the résumé and profiles.

![Screenshot of Layout A showing the internship target and project index](https://seafelsayed.github.io/ai-career-atlas/portfolio-demo.png)

The November 11 career research reviewed an OpenAI Applied AI Engineer posting that described debugging customer AI systems and measuring how they performed. That is a task from a real posting, and it influenced the portfolio’s decision to show a reproducible check and its limits beside each project. My current target is an information systems internship. [Employer task and dated research](/career-research#two-original-employer-descriptions)

## Work I can show

| Case study | What I contributed and what to demonstrate |
| --- | --- |
| [Common Canvas T-shirt checkout](/portfolio-a#tshirt) | I chose the brand preview I found easier to navigate and later chose the guided checkout. Open the receipt-to-history improvement. The browser tests saved two medium shirts for $56 and recovered the original reference and total after reload. [Try checkout](https://seafelsayed.github.io/is117-brand-studio/index.html?layout=a) · [T-shirt repository](https://github.com/seafelsayed/is117-brand-studio) · [Improve evidence and limits](https://seafelsayed.github.io/is117-brand-studio/improve.html) · [Peer feedback issue #10](https://github.com/seafelsayed/is117-brand-studio/issues/10) |
| [Common Canvas group outfit planner](/portfolio-a#group) | I coordinated the team, owned the guided-layout assignment and checked that changing two shirts to one in B reduced the estimate from $56 to $28. Varnit proposed the styling visuals and cross-checked the missing-size path in A. An outside-team tester hesitated at Save in B. We added a shortcut to the summary. On the reported retry, the reviewer found Save more easily and recovered the same reference and $56 after refresh. **Demo published · group work in progress.** [Try the planner](https://seafelsayed.github.io/is117-brand-studio/group-planner.html?layout=a) · [Group repository, shared with T-shirt](https://github.com/seafelsayed/is117-brand-studio) · [Group planner source](https://github.com/seafelsayed/is117-brand-studio/blob/main/public/group-planner.js) · [Fix and retry](https://seafelsayed.github.io/is117-brand-studio/group-improve.html#retry) · [Peer feedback issue #12](https://github.com/seafelsayed/is117-brand-studio/issues/12) |
| [Portfolio Build A/B](/portfolio-build) | I supplied my LinkedIn profile, chose Layout A, and reported classmate feedback. The two layouts share the same project content and professional links. [Portfolio repository](https://github.com/seafelsayed/ai-career-atlas) · [Improve record](/portfolio-improve) |

## What changed and how it was checked

Varnit found the portfolio organized and recommended no further edits, as reported from my account in [Build issue #2](https://github.com/seafelsayed/ai-career-atlas/issues/2) and [Improve issue #3](https://github.com/seafelsayed/ai-career-atlas/issues/3). The audit identified a separate findability problem. The target role was scattered among several interests, and contribution details were buried in decision paragraphs. The revision added a clear target role and put the contribution near the top of each card. An automated Chrome comparison checked both layouts at 375px and 1280px, including keyboard focus, case-study links and résumé access. The detailed classmate walkthrough and portfolio retry are pending. A signed-out check reached a LinkedIn access gate. [Portfolio Improve](/portfolio-improve) · [Passing checks and publishing runs](https://github.com/seafelsayed/ai-career-atlas/actions/workflows/deploy.yml)

Codex helped draft and build the portfolio, prepare the public résumé draft, and run the technical checks. My public résumé and project examples are linked above. My full career reflection stays private in Canvas.

## Live demo outline

1. **Introduce the problem and audience.** Show the screenshot above. Name the information systems internship target and explain how the employer’s debugging and evaluation task motivated the evidence links.
2. **Show the solution live.** Open Layout A. Point to the contribution heading in each of the two case studies. Open the résumé and both profiles. Show all three project repository links and point to the group-specific code in the shared repository.
3. **Show a change and result.** Open the group planner in B. Choose medium, quantity two and “Keep it easy.” Use **Review and save**, confirm **$56.00**, and save. Read the reference, refresh and recover it from Saved plans. Open [issue #12](https://github.com/seafelsayed/is117-brand-studio/issues/12) for the outside-team observation and reported retry.
4. **Close and take questions.** Explain the learning takeaway: a clear next action is worth checking with a person. If asked what I would do next, I would run the same portfolio findability task with a hiring-manager stand-in and observe their first clicks. Leave time for questions.
