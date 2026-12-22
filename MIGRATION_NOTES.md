# Old site vs new HTML: comparison report

> **Update, 14 Dec 2026: the gaps in sections 1 and 2 have been filled in the React site.** The old site was
> re-crawled and every page compared line by line. Now included: the 40 event write-ups with their PDF reports and
> 476 album photos (`src/data/eventDetails.js`, shown in the event viewer); full leadership
> messages (the old site's Director's Message page was deliberately not carried over); the 2 missing society members; the
> Details of Institution narrative and Philosophy; the 7 mission points; all 10 objectives; the full hostel, mess,
> transport, auditorium and canteen text; all 7 admission rules; the INC eligibility criteria and document lists for
> every course; the hospital OPD, ward, casualty, ICU and OT data with the 11 hospital photos; the 3 zone photos; the
> old gallery's 15 photos; the News video; the Contact map and principal's email; and the home-page admission popup.
> Old event-page URLs (`ganesh2026.asp` …) now 301-redirect to `/events`.
>
> Still open: the conflicting facts in section 3 (the Details of Institution text keeps the old site's
> "B.Sc. 105 seats" wording, which differs from the 150 seats elsewhere; hospital beds are now 1500+ everywhere), and the old
> "Constitution Day Report.pdf", which is a dead link (404) on the old site and so was left out.

Compared on 9 Dec 2026: every page of **http://amaltasgroup.co.in/nursing/** (36 `.asp` pages, crawled in full)
against `Amaltas-Nursing-Website-v2.html` (22 pages), which this React project reproduces 1:1.

**Summary.** All navigation items, all 22 main pages, all 43 events, all 15 press clippings, contact details and social links
are present. The main gaps are:

- the 15 event write-up pages and their about 500 photos
- the old Photo Gallery's 15 photos
- the News page video
- long-form text that the HTML condensed (course eligibility, hospital data, leadership messages, hostel details, philosophy)

All 558 image/PDF URLs (the HTML's and the old site's) load (HTTP 200).

---

## 1. Missing pages / features

| # | On the old site | In the HTML | Notes |
|---|---|---|---|
| 1 | **15 event detail pages** (`ganesh2026.asp`, `khelo.asp`, `ncmsap.asp`, `aids.asp`, `nurses_day.asp`, `ceremony.asp`, `freshers_party.asp`, `vande.asp`, `diwali.asp`, `cpr.asp`, `health.asp`, `ganesh.asp`, `lamp.asp`, `envday.asp`, `hmpv.asp`), with write-ups (Hindi/English) and **about 500 photos** | Each event shows **1 cover photo + title** in a lightbox | No event descriptions and no photo albums. The footer's "Events & Activities" column (which linked to the old `.asp` pages) has been removed. |
| 2 | **Photo Gallery** (`photogallery.asp`): 15 photos `images/photogallery/1.jpg … 15.jpg` | 12 different photos (lab/campus images reused from other pages) | None of the 15 gallery photos are used. |
| 3 | **News** (`news.asp`): embedded YouTube video (`youtube.com/embed/4UNtzmyqQ0c`) | Not present | The 15 press clippings are all present. |
| 4 | **Admission popup** on home page load (`images/popup.jpeg`) | Only an "Admission Open" link in the top bar | |
| 5 | **Contact** (old menu → `amaltasgroup.co.in/contact.asp#nursing`): Google Maps embed, Principal's email **nursingprincipal@amaltasgroup.co.in** | "Get Directions" link instead of a map; principal email missing | Phone numbers, both emails and Mr. Amit Singh (9111435005) are present. |
| 6 | Facilities page zone images (`images/Amaltas Nursing Curricular.jpg`, `…Clinical.jpg`, `…Co-Curricular.jpg`) | Text-only zone cards | |
| 7 | Academic & Hospital Facilities photos: `opd1-3.jpg`, `indoor1-3.jpg`, `casuality.jpg`, `intensive.jpg`, `intensive1.jpg`, `ot1.jpg`, `ot2.jpg` (11) | None | |

## 2. Content shortened or left out

| Page | Missing in the HTML |
|---|---|
| **About the Society** | Paragraph describing society members ("eminent and highly successful doctors, administrators…"); **2 committee members**: Shri Dwarkanath Mishra (Member), Shri Manoj Singh (Member). The HTML lists 5 of 7. |
| **Details of Institution** | Full narrative: started Sept 2016, campus 10 km from Dewas; State Govt/INC/MPNRC permissions; M.Sc seat split; classrooms with smart boards (150 seats); lab list; 5000 sq ft hall; teaching hospital with MBBS UG/PG. **The whole "Philosophy of College" section (2 paragraphs)** and `images/building.jpg`. |
| **Vision & Mission** | "The mission will be accomplished through:" plus **7 bullet points**. Mission wording also differs (old: "…at all entries of Practice"; HTML: "…at all levels of Practice through research and innovation"). |
| **Objectives** | Old has **10** objectives, HTML has **8** (reworded and shortened). Missing: "Respect the dignity, worth, and uniqueness of self and others" and "Utilize the requisite knowledge, skills and technologies to practice independently and collaboratively…". Also the intro line "After the completion of course, students will be able to –". |
| **Chancellor / Chairman / Principal messages** | Each full message (2 to 3 paragraphs) is cut to 1 or 2 sentences. Signatures differ: old "Chancellor, Amaltas University, Dewas" and "Chairman, Amaltas Group of Institutions"; HTML uses "…, Amaltas Institute of Nursing Sciences" for both. |
| **Hostel** | Campus description paragraphs; most of the 12-point hostel list (single/shared rooms; beds, wardrobes, study tables; visitor's room; laundry with commercial machines; dining rooms; recreation room with newspapers); transport details (annual educational trip; observational visits to milk dairy, orphanage, old-age home, TB centre, cold storage, deaf & dumb school, water purification plant); 7 auditorium points; **the whole Canteen section (5 points)**. |
| **Academic & Hospital Facilities** | OPD registration and **OPD timing (09:00 am – 04:00 pm)**; ward facilities list; **Casualty table** (Male 05, Female 05, Minor OT 01); **ICU table** (ICCU, MICU, SICU, PICU & NICU: 5 each = 20) and equipment paragraph; "CT Scan and Dialysis Facilities". The HTML has a 6-row summary; the full OPD, ward and OT tables are only on the Clinical page. |
| **Admission** | 3 of 7 eligibility rules: in-service candidates need an N.O.C.; selected list shown on the notice board; no other concurrent degree/diploma. |
| **Courses** (biggest gap, compliance-relevant) | All detailed **INC eligibility criteria and document checklists**. M.Sc: 5 criteria, 11 documents. Post Basic: male-nurse specialty list, colour-blind rule, 9 documents. B.Sc: **entrance test pattern (5 × 20 marks, 50% to qualify)**, SC/ST/OBC 40% rule, 5% disability reservation, semester start 1 Aug, **cut-off 30 Sept**, foreign nationals, 13 documents. GNM: 4 eligibility routes, 3% disability reservation, 5% SC/ST relaxation, no age bar for ANM/LHV, documents. The HTML has 2 or 3 bullet points per course. |
| **Clinical Zone** | Two sentences from the Parent Hospital paragraph ("Leading specialists…", "Individualized treatment…"); the closing sentence of the Mental Health paragraph. The OT table merges Neuro/Urology/Plastic/Emergency into one row (total 18 still matches). |

Curricular Zone, Co-Curricular Zone, Recognition and Anti-Ragging are complete.

## 3. Conflicting facts to confirm with the college

| Item | Values found |
|---|---|
| ~~**Teaching hospital beds**~~ **Resolved (22 Dec 2026): all hospital totals now read 1500+.** | HTML: **650+** (stats strip, home tile, approvals card). Old site: **650** (Academic & Hospital page), **1200** (Details of Institution), **1530** (Clinical Zone, also in the HTML's Clinical page). |
| **B.Sc Nursing seats** | **150** (Courses page, HTML) vs **105** (old Details of Institution). |
| Founder's name | "Shri/Shree Suresh Singh Bhadoriya" vs "Mr. Suresh Bhadoria" (event title). |
| Event dates (old site's own list vs its detail pages) | Ganesh Sthapana: 14 Sep 2026 in list, 27 Aug 2026 on page. World Tobacco Day: 31 May 2025 vs 15 Aug 2025. Breastfeeding Week: 07 vs 08 Aug 2026. The HTML copies the list dates. |
| Content added in the HTML (not on the old site) | Stats "5 Nursing Programmes" / "24×7 Clinical Exposure"; the "Holistic Development" paragraph; Recognition intro text; eligibility summaries in the Admission table; full postal address "Gram Bangar, Dewas – Ujjain Highway, Dewas (M.P.) 455001". |

## 4. Broken links / defects

| # | Issue | Status in React |
|---|---|---|
| 1 | **Mobile menu never opens** in the HTML: the hamburger click handler is attached twice (two `<script>` blocks), so each tap opens and immediately closes it. | **Fixed** (single React state toggle) |
| 2 | Home "650+ Beds → Own teaching hospital" links to `#hospital`, which doesn't exist (falls back to home). | **Fixed** → `/academic_hospital_facilities` |
| 3 | Home "Post basic B.Sc. Nursing" and "Ph.D. Nursing" cards open the top of Courses, though `#pbsc` / `#phd` sections exist. | **Fixed** → deep links |
| 4 | Enquiry and contact forms only show an alert. Nothing is sent and inputs have no `name` attributes. | Kept as-is. **Needs a backend before launch** (`useEnquirySubmit.js`). |
| 5 | LinkedIn link goes to `linkedin.com/feed/` (generic feed), on both old and new. | Kept. Replace with the college's LinkedIn page URL. |
| 6 | All images and the E-Book PDF are hot-linked over **http** from the old server. They break if the old site goes down, and get blocked as mixed content on HTTPS. | Configurable via `VITE_ASSET_BASE`; copy the files to `public/`. |
| 7 | Footer event links point to old `.asp` pages. | Kept (see item 1 in section 1). |
| 8 | Old site: the three 2019 events ("Independence Day", "Lamp Lighting", "Oath Taking") link to `#` (dead). | N/A. The HTML opens them in the lightbox. |

No broken images: all 558 unique image/PDF URLs used by the HTML and the old site return HTTP 200.
