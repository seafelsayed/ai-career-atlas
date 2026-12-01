---
title: Build A/B · IS117 Portfolio
description: Both portfolio layouts, implementation, verification, and the classmate review request.
---

# Build A/B

**Review 3 · IS117-007 · Seaf Elsayed · December 1, 2026**

- [Layout A — evidence-first portfolio](/portfolio-a)
- [Layout B — résumé-first portfolio](/portfolio-b)
- [Public résumé draft](/resume) · [Portfolio Plan and user stories](/portfolio-plan) · [Portfolio repository](https://github.com/seafelsayed/ai-career-atlas) · [Build and Pages deployment runs](https://github.com/seafelsayed/ai-career-atlas/actions/workflows/deploy.yml)

## What changed

Both layouts introduce the same Business Information Systems student and give readers the same case studies, contribution notes, checks, résumé, profiles and source links. A puts a project index and a two-column case-study grid after the introduction. B gives the résumé and professional profiles the first section and presents the same projects as a vertical list. Both use a single column on a phone.

At the time of the Portfolio Build, the T-shirt storefront was published. The later T-shirt checkout is now live with browser storage. The local SQLite scenario is deferred. The Common Canvas group research is published, with proposed fit guidance, build work and testing still open. The group and T-shirt case studies share the Brand Studio repository. The group source link points directly to its research page in that repository.

Seaf's recorded T-shirt contributions include choosing the easier-to-navigate preview, describing a visitor benefit, reviewing narrow-view and keyboard behavior, and approving publication. For the group record, he supplied the teammate identity and authorized the proposed business concept. For the portfolio, he supplied the LinkedIn destination and reported earlier Plan feedback. Codex reviewed the available records, drafted the case studies and résumé page, implemented both layouts and set up the checks. [T-shirt decision and contribution log](https://github.com/seafelsayed/is117-brand-studio/blob/main/LEARNING.md) · [Group contribution record](https://seafelsayed.github.io/is117-brand-studio/research.html) · [Portfolio Plan feedback](https://github.com/seafelsayed/ai-career-atlas/issues/1).

The public résumé is a text-based HTML draft adapted from Seaf's source résumé with personal contact details omitted. LinkedIn serves as the professional contact link.

## Repository and setup

The existing VitePress site builds static HTML. Run `npm ci` and `npm run docs:build` from the repository root. Run `npm run docs:preview` to see the site at the printed project URL. GitHub Actions builds the site, runs the same Chrome checks on both layouts, and deploys to the existing Pages site from `main`. The portfolio content lives in a shared component, so updates apply to both versions.

## Checks and comparison

The same primary task applies to both versions. Find both case studies, identify Seaf's contribution in each, open the résumé, and reach the profile and code destinations.

| Plan story | Build check and observed status |
| --- | --- |
| S1 · Understand the portfolio | Both built pages show the same student introduction and internship goal. A classmate's interpretation is pending. |
| S2 · Inspect work and contribution | Both layouts contain the same three project entries, links and contribution headings. The T-shirt storefront, group research, source repository and portfolio repository were checked separately. The group source shares the Brand Studio repository. |
| S3 · Reach professional materials | The public GitHub handle opened and matched the supplied account. Both layouts point to the supplied LinkedIn URL. LinkedIn returned an access gate when checked signed out, so signed-out identity verification remains pending. The résumé is selectable HTML. |
| S4 · Navigate on a phone or with a keyboard | Both layouts passed the same Chrome checks at 375px and 1280px on December 1. The pages and résumé fit without horizontal overflow. Tab reached the project, résumé, profile and code links with visible focus. Enter opened both case-study anchors and the résumé. All internal destinations returned HTTP 200. [Passing test run](https://github.com/seafelsayed/ai-career-atlas/actions/runs/46702192878/job/142838657538). |
| S5 · Trace feedback | Portfolio issue #1 records earlier Plan feedback. Seaf also reported general Build feedback from Varnit Monga. No edits were requested. See [Build feedback issue #2](https://github.com/seafelsayed/ai-career-atlas/issues/2). |

**Final choice · Layout A.** Seaf confirmed Layout A. The comparison supports that choice for the plan's main task of finding project evidence. A puts the project index first and shows the T-shirt and group case studies side by side on desktop. B puts the résumé and profiles first. Both have a direct résumé link in the header. Classmate timing, comprehension and preference are pending.

The Build record, both layouts and the résumé returned HTTP 200 from GitHub Pages on December 1. Their public HTML contained the expected content, including opposite section order in A and B.

## Feedback and classmate check

[Portfolio issue #1](https://github.com/seafelsayed/ai-career-atlas/issues/1) is an owner-reported record of Varnit Monga's Plan feedback. The issue had no comments when checked on December 1. It reports that no Plan changes were requested. The Build carries forward both approaches and links the issue in the build commit. The issue remains open for Varnit to confirm or elaborate. This corresponds to the existing Plan record and does not establish a Build test or retry.

**Build feedback · Reported by Seaf.** Seaf reports that Varnit Monga found the portfolio organized and said no further edits were needed. The response is to keep the current layouts because the feedback raised no specific issue to fix. The reported feedback did not include task-by-task results for both layouts. A reviewer-authored GitHub issue and walkthrough details are pending.

**Walkthrough request · Published December 1.** Please open both versions, starting with a different layout if someone else tests as well. Without coaching, find the T-shirt and group projects, point out one specific part Seaf contributed to each, then open the résumé, LinkedIn, GitHub and project code links. Repeat the same tasks in the other layout. Record where you hesitated, any destination you could not open, and which layout you would choose and why. [File Build feedback in GitHub](https://github.com/seafelsayed/ai-career-atlas/issues/new?title=Portfolio%20Build%20A%2FB%20review).

**Pending** · Classmate walkthrough results and reviewer-authored feedback. A retry applies if later feedback leads to a change. For incoming feedback, record the reason for implementing, investigating, deferring or declining it. Link any change to the issue and ask the reviewer to retry before closing. If a reviewer is still unavailable, contact Professor Williams.

## Improve

[Improve record](/portfolio-improve) continues this checkpoint with the revised case studies, link checks and classmate review request.
