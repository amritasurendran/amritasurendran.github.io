# Prevalent AI case study

Source of truth for work/prevalent-ai/. Exported from Amrita's doc on 18 Dec 2026. Use the wording exactly. Notes in round brackets are layout instructions, not page text. IMAGE lines give the file name and its alt text.

## Header


**Eyebrow:** Enterprise security platform

**Title:** UX research as user advocacy: rethinking an enterprise security platform

**Subtitle:** Cut a 21-click task to an estimated 5.

IMAGE: prevalent-thumbnail.png | Abstract stippled sphere labelled “Critical asset”, surrounded by the attributes that make an asset critical

**Sidebar**

- **Role:** UX Researcher
- **Timeline:** 4 weeks
- **Company:** Prevalent AI

## Overview

I spent four weeks researching why a 40-dashboard enterprise security platform was hard to use, and what to fix first. I worked in a two-person team with a senior designer, and our aim went beyond fixing screens: we wanted the company to see its product through its users’ eyes.

**What I did** (six cards, each with its stippled icon)

| Card | Description |
| --- | --- |
| Stakeholder mapping | Researched who uses the product and what each role needs |
| Interviews | Product owners and the infosec team |
| Observation | Watched the same people complete one task |
| Client feedback | Pain points gathered by email |
| Heuristic evaluation | Reviewed the platform against Nielsen’s heuristics |
| Task prompts | Wrote tasks to test how much effort each one needed |

## 01 · Context

**One platform, 40 dashboards, many users**

Prevalent AI’s enterprise security platform had grown to close to 40 dashboards, powered by data analytics, for managing assets, detecting vulnerabilities and reviewing compliance standards. **The company was revamping the platform and its tools for a larger and more varied group of customers, each with different needs and preferences.**

Customers had been sending feedback by email, but feedback tells you that something is wrong, not where or why. My job was to find out: what was wrong with the existing platform, who it was hard for, and where improving usability and the interface would matter most. I had four weeks. I started with the people, because a platform for that many purposes has very different users.

## 02 · Methods

**Four methods, checked against each other**

Each one showed a different side of the problem, so I compared what they found.

**Four strands**

1. **Stakeholder mapping:** who uses the platform, and what each role needs
2. **Interviews:** product owners and the infosec team
3. **Observation:** the same people completing one task
4. **Client feedback and heuristics:** customer emails and a Nielsen review

## 03 · Findings

**Users had data, but no context**

**Who uses it:** stakeholder mapping identified two main user types (each card keeps its stippled icon)

| User type | Needs | What got in the way |
| --- | --- | --- |
| Security leaders (CISOs and executives) | A quick summary, to make decisions with little time | Overwhelming, scattered data and hard-to-understand copy, with no summary |
| Security analysts | Accurate reports, to find and manage risk | Hard-to-use navigation and filters, and no way to see how a risk score was worked out |

Interviews told us what frustrated people; watching them work showed us how much. A simple task took 21 clicks. Four other patterns came up across the research:

1. **Context, not data.** Users already had more security alerts than they could act on. What they lacked was why each one mattered.
2. **Lost six or seven clicks in.** Following links that deep, people lost track of where they were and how to get back.
3. **“Why is this critical?”** It was the first question about any risk score, and the platform couldn’t answer it.
4. **Familiar screens built trust.** People tried new views more readily when they started from screens they knew.

## 04 · First sketch

**Developing a concept that accounts for different user types**

The team sketched one concept screen to answer what the research found:

- **Reasons beside every score.** Each risk score shows what drives it, such as “internet-facing” or “holds customer data”. This answers “Why is this critical?” and gives users context, not just data.
- **A summary first.** A short summary sits at the top, so leaders get the answer before the detail.
- **Fewer steps.** The 21-click task drops to an estimated 5, so people no longer get lost deep in the product.
- **A familiar layout.** The concept keeps the asset table people already knew, so the change feels safe.

The 5 is an estimate from the design, not a result measured with users.

**Before and after** (a Before / After toggle on desktop; stacked on phones)

IMAGE: prevalent-concept-before.png | Before: an illustrative redraw of the problems found in research

Legend under Before: 1 A score with no reason given · 2 Ten filters before any answer · 3 Many numbers, no summary

IMAGE: prevalent-concept-screen.png | After: a concept that responds to the research findings

Caption: Both screens are illustrative redraws made for this page. Neither is a Prevalent AI screen, and all names and numbers are invented.

## 05 · Decisions

**How the research became a plan**

Research only changes a product if other teams act on it, so the team planned for that from the start.

**Three cards** (same size, title and two short lines each)

| Card title | Card text |
| --- | --- |
| What we fixed first | We started with the 21-click task. A number that concrete is easy for a team to repeat and hard to argue with. |
| What we set aside | A full navigation redesign. People trusted screens they knew, and existing customers would have had to relearn the product. |
| Bringing the company along | We took the findings to upper management and planned engineering workshops. I helped outline how we’d show the value of design. |

**What could get in the way**

| Risk | How we planned for it |
| --- | --- |
| More kinds of customer, each with different needs | Show upper management who the users are, so the design serves all of them |
| Technical debt limiting what could change | Flag it early so it could be planned for |
| Engineers new to working closely with designers | Plan workshops on a design-led way of working |

## 06 · Reflection

**Advocacy needs evidence people can repeat**

User advocacy means bringing users’ experience into rooms they aren’t in. Watching people use the product gave us evidence their words alone hadn’t: the real effort of a simple task. A number like 21 clicks is easy to repeat and hard to argue with, so it carried users’ case into conversations with management and engineering.

I also learned that advocacy starts before any design is finished. Planning for different customers, constraints and how design and engineering would work together was all part of making the case for users.

**Next case study:** Closing the gaps women fall through between hospital and GP (Coombe)
