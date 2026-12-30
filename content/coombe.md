# Coombe case study

Source of truth for the Coombe page. Text in [square brackets] is a layout note for building the page. Don't show it on the site.
Images and icons live in `assets/img/coombe/`. All icons are decorative (`alt=""`).
Never use "she" or "her" for the women in this copy. Use "women" or "their".

---

## Hero
[Dark ink band, same as the Prevalent AI hero.]

- Eyebrow: SERVICE DESIGN · IRISH PUBLIC HEALTH
- Badge (saffron pill next to the eyebrow): UX Design Awards nominee
- Title (h1): Closing the gaps women fall through between hospital and GP
- Subtitle: End-to-end service design inside Ireland's health system, from discovery with clinicians to a co-designed future-state service.
- Meta row, 4 columns:
  - ROLE: UX researcher and service designer
  - PARTNER: The Coombe Hospital, Dublin
  - TEAM: 4 HCI researchers, clinical and academic supervisors
  - TIMELINE: 12 weeks · 2026
- Hero image: `hero-my-health-screens.webp` on a white panel, cropped from the top, about 460px tall on desktop.
  Alt: Three My Health screens in the HSE app: a discharge summary alert, CDMP enrolment and a digital passport update

## Sidebar contents
[Sticky, same as Prevalent AI.]
Overview · 01 Problem · 02 Discovery · 03 Reframing · 04 Co-design · 05 Future state · 06 Implications

---

## Overview (id: overview)

Pre-eclampsia and gestational diabetes are two pregnancy complications that signal a higher risk of heart disease later in life, and both are becoming more common in Ireland. Since 2023, women who have had either one qualify for a free yearly check-up with their GP through the HSE's Chronic Disease Management Programme. But many are never enrolled, often because their diagnosis doesn't reach the GP. Over 12 weeks of discovery and co-design with The Coombe maternity hospital, GPs and the HSE, our team designed a future-state service built on systems Ireland already has.

### WHAT I DID
[6 white cards in a 3-column grid, like Prevalent AI's "What I did". Icon 64px at the top, title only, no description.]

1. `icons/role-1-discovery.png`: Led discovery with GPs and hospital staff
2. `icons/role-2-mapping.png`: Mapped the service from diagnosis to years later
3. `icons/role-3-synthesis.png`: Facilitated synthesis to reframe the problem
4. `icons/role-4-policy.png`: Grounded the service in Irish health policy
5. `icons/role-5-future-state.png`: Designed the future-state service end to end
6. `icons/role-6-implications.png`: Turned findings into implications for design

---

## 01 · PROBLEM DEFINITION (id: s1)

### A growing heart risk that falls between hospital and GP

[Stat row, 2 columns filling the full width. Big serif number, 2px ink rule above.]
- **1 in 8**: births in Ireland with gestational diabetes in 2024, up from 1 in 17 in 2015
- **1 in 45**: births in Ireland with pre-eclampsia in 2024, up from 1 in 71 in 2015

[How-might-we panel: dark ink background, saffron label, large cream serif text.]
HOW MIGHT WE
…ensure that women aged 20 to 40 diagnosed with pre-eclampsia or gestational diabetes, and their GPs, are aware of their eligibility for annual heart check-ups, without making women responsible for passing that information on?

### WHAT WE SET OUT TO DO
[Numbered rows: serif number on the left, text on the right, thin rules between rows.]
01. Get the diagnosis to women and their GPs in time to enrol them.
02. Help women understand what it means for their heart, in words they can follow.
03. Keep their pregnancy history and check-ups in one place for every yearly visit.
04. Avoid adding to hospital staff's workload at discharge.

---

## 02 · DISCOVERY (id: s2)

### How a diagnosis travels from hospital to GP, and where it gets lost

We visited the hospital, surveyed women, staff and GPs, and interviewed the people who record and pass on the diagnosis.

#### WHAT WE SET OUT TO LEARN
[3 columns, each with a 2px ink rule above, a small serif number, then the question.]
01. How does information about heart risk travel today?
02. Where does it fail, and why?
03. What would hospital staff, GPs and women value most?

[Method numbers, 4 columns, no cards: very large serif number, thin rule, bold label, one line of muted text.]
- **3**, Hospital visits: To the wards and diabetes clinic, noting the tools and routines around discharge.
- **48**, Surveys: 24 women, 13 maternity staff, 11 GPs.
- **6**, Interviews: 3 GPs, 2 diabetes midwives and the maternity record project manager.
- **50+**, Papers and policies read: Irish policy and follow-up models abroad.

[One small muted line under the numbers:]
Women took part only through anonymous surveys, and nothing was recorded or photographed. Each researcher coded the interview notes separately before we agreed on themes together.

#### Putting it on one timeline
We brought everything we saw and heard onto one map, following the diagnosis from pregnancy to years later. It showed three points where it gets lost.

[Journey timeline, built in HTML/CSS (not an image), on a white panel. An <ol> of 5 steps in a row on desktop, vertical on phone. A solid ink line runs from step 1 to step 2, then a dashed grey line with an arrow to the end. Step 1 has a filled ink dot. Steps 2–4 have saffron dots with an ink border, numbered 1, 2, 3. Step 5 has a hollow grey dot. Each step: small caps label, serif title, one muted line, then a stat line where given.]

1. PREGNANCY: **Diagnosed in hospital.** Gestational diabetes or pre-eclampsia is recorded.
2. LEAVING HOSPITAL (drop point 1): **No time to explain.** Staff are too rushed to talk about long-term risk. Stat: **9 of 13** maternity staff say time pressure stops it
3. LETTER TO GP (drop point 2): **The letter leaves it out.** Details typed as free text don't reach the GP. Stat: **8 of 11** GPs say complications reach them unclearly
4. BACK HOME (drop point 3): **Women aren't told.** Women don't know they can get free yearly check-ups. Stat: **12 of 24** women didn't know they qualified
5. YEARS LATER: **Risk, but no follow-up.** The heart risk stays raised, and no one is checking.

Legend under the timeline: [saffron dot] Where the diagnosis is lost · [dashed line] No one is responsible for it from here on

#### WHY IT HAPPENS
[Numbered rows, same style as "What we set out to do", with a serif title and a muted line.]
01. **Diagnosis often doesn't reach the GP.** Pre-eclampsia is often typed as free text, so it never reaches the discharge summary. Whether a GP hears about it then depends on whether the letter goes electronically or by post.
02. **No single role explains the heart risk.** Several roles share care during pregnancy, but none is responsible for explaining the long-term risk or checking that the GP was told.
03. **Follow-up depends on manual tracking, then on women.** After the six-week check, follow-up relies on someone tracking it by hand, and in the end on women remembering to raise it while caring for a newborn.

#### WHAT WE LEARNED ABOUT THE SYSTEM
[2 columns, no cards: thin rule above, 64px icon, bold title, muted line.]
- `icons/system-1-record.png`: **Maternity record not linked to GPs.** The national maternity record supports about 62% of births, but GPs keep separate records that aren't linked to it.
- `icons/system-2-letters.png`: **Letters can arrive late.** Some hospitals still post discharge summaries, which can reach the GP after the six-week check.

---

## 03 · REFRAMING (id: s3)

### The problem wasn't forgetting. The handover had no owner.

Working from the survey results, I led a session with the team to trace the root cause and ask who could hold on to the diagnosis.

[Two image + text rows, alternating sides: text left / image right, then image left / text right. No step numbers.]

**Why does the diagnosis get lost?**
We asked "why?" five times at each drop point. Every chain ended in the same place: no one is responsible for passing the diagnosis on.
Image: `five-whys-whiteboard.webp`. Caption: 5 Whys: every chain converges on one root cause.

**Who could hold on to it?**
We mapped everyone involved and how information passes between them. The map showed where the links break, and that no one owns those gaps.
Image: `actors-map-whiteboard.webp`. Caption: Actors map: who talks to whom, and where it breaks.

[Insight block: 2px ink rule on top, thin rule below, no background.]
THE INSIGHT
**We called this an ownerless handover.**
Whether the diagnosis reaches the GP depends on how it was recorded and which channel carried it, not on any one person. No role is responsible for making sure it arrives.

#### So we changed what we were designing for
[Assumed → found rows. Reuse the risk → plan arrow rows from the Prevalent AI page. Column labels: WE ASSUMED / WE FOUND.]
- Women forget follow-up, so send reminders. → 22 of 24 women wanted a plain-language summary they could keep.
- Give women their record and they'll pass it on. → That would move the work onto women. Their own copy can only be a safety net, not the main route.

[Panel: cream-2 background, muted label, large ink serif text.]
THE REFRAMED QUESTION
How might we make ownership explicit at every handover, so women can always read their record while the hospital and GP stay responsible for sending it?

---

## 04 · CO-DESIGN (id: s4)

### Designed together with midwives, nurses and GPs

We took three early concepts from our team ideation to a 60-minute workshop at The Coombe, to shape them with the people who would run the service.

[Dark ink panel, 2 columns. Left: saffron label, serif line, bullets. Right: `codesign-illustration.svg` (inline it, or use <img> with the alt text below).]
WORKSHOP
**Two midwives, a nurse, a GP and our clinical partners, in one room.**
- Opened by agreeing the aim, outcomes, agenda, roles, rules and timing (a meeting plan called IDOARRT), so everyone knew why they were there
- Walked the journey map together and marked where things break down
- Hospital staff and a GP in one conversation, each seeing the other's pressures
- Sorted ideas by how feasible they were within existing systems

Illustration alt: Illustration: two midwives, a nurse, a GP, clinical partners and the research team around one table, marking the journey map with sticky notes

#### WHAT WE AGREED
[2 white cards. No icons yet: leave the icon space out rather than showing a placeholder.]
- **Use the app people already have.** Clinicians wanted to build on the HSE Health App.
- **Women should understand their own record.** Plain language, with fixed facts such as the diagnosis kept apart from advice that can change.

**Other ideas from the room:** start with women who already use the HSE app, and time the yearly check-up with the baby's vaccination visits.

---

## 05 · FUTURE-STATE SERVICE (id: s5)

### One health record shared by the hospital, the GP and the woman

Image: `system-architecture.webp` on a white panel, `object-fit: contain`, about 560px tall on desktop.
Caption: Future-state service map: MN-CMS, IPMS, HealthLink and the HSE Health App share one record.

[2 concept cards: phone screen on a cream-2 top area, cropped from the top, then title and text.]
- Image `final-discharge-summary.webp` (narrow, about 260px wide). **A plain-language letter after leaving hospital.** Six weeks after discharge, women get a plain-language summary. Their GP gets the clinical version through HealthLink.
  Alt: Plain-language maternity discharge summary in the HSE app
- Image `final-care-passport.webp` (full card width). **A health record women keep for years.** Their history, risk and follow-ups in one place for years, with prompts at 3, 9–10 and 12–14 months.
  Alt: Digital care passport screens with pregnancy details and follow-up records

#### DESIGNED FOR EVERYONE
[3 white cards, styled like Prevalent AI's findings cards: tan stipple icon at top left, serif number at top right in muted colour.]
1. `icons/inclusive-1-paper.png`: **A paper option.** For women without a verified digital ID.
2. `icons/inclusive-2-person.png`: **A person, not a message.** For sensitive cases, such as pregnancy loss.
3. `icons/inclusive-3-plain-words.png`: **Words anyone can understand.** For every level of health literacy.

[Cream-2 strip, text only:]
Reviewed with clinicians, GPs and a senior HSE health informatics leader.

---

## 06 · IMPLICATIONS FOR DESIGN (id: s6)

### What this means for designing health services

Five lessons for anyone designing care that passes between hospitals, GPs and patient apps.

[Numbered rows, compact.]
01. **Make ownership explicit at each handover.** Map every point where responsibility for a patient changes hands, and design a clear signal at each so the next person knows it's theirs.
02. **Separate facts from advice.** Keep diagnoses, measurements and dates apart from advice that can change, so outdated advice isn't read as settled fact.
03. **Prefer a live record to a download.** A downloaded document goes out of date as soon as the record changes. A live record with notifications moves the work of keeping up from the patient to the system.
04. **Treat the patient's record as a safety net.** Automatic transfer from hospital to GP stays the main route. The record women hold is a second route, not the mechanism.
05. **Design the non-digital route too.** Some women can't get a verified digital ID or read only in their own language. Printed summaries need the same care as the app: if a route isn't drawn, it isn't designed.

**Next:** pilot the service with women who already use the HSE app, the first time it will be tested with them directly.

---

## Next case study
[Same dark card as on the Prevalent AI page. The headline is the Prevalent AI page's h1 and links to that page, with the project name and an arrow underneath.]
NEXT CASE STUDY
UX research as user advocacy: rethinking an enterprise security platform
Prevalent AI →
