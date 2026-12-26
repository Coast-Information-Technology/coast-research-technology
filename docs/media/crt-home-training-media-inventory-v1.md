# CRT Public Website — Media & Content Production Inventory v1.0
Date: 2026-12-26 | Status: Production specification / awaiting assets
Scope: Homepage (9 approved sections), Training hub (11-section reconstructed draft), six dedicated programme routes.
This is a **proposed asset ID and delivery convention**, not a claim that previously approved media assets already exist. Validate assets and consent before publication.

## Content/page structure
- Home: Hero; How CRT Creates Value; Technology Should Build Capability; Areas of Capability Development; Engineering; Evidence; Talent; Verification; final CTA.
- /training: Hero; Why CRT Training Is Different; Training Pathways; How Capability Is Developed; Programmes; Learning Experience; Projects; Environment; Admissions; FAQ; final CTA.
- Each /training/[slug]: Professional Identity; Who This Pathway Is For; Purpose; Capability Developed; Professional Progression Path; CRT Coverage; Future Growth; CRT Perspective; CTA. Supporting detailed programme facts, project evidence and FAQ may appear within relevant sections without changing the canonical nine parts.
- Shared professional content: proper programme metadata, logical heading nesting, requirements, mode and schedule, confirmation-only tuition, authentic assessment, no unverified promises.
- Training text source: November 4, 2026 reconstructed page reference, not a formally approved locked verbatim copy. Management must validate exact training copy and commercial rules.

## Asset naming & folder convention
- IDs: `CRT-WEB-{CODE}` where CODE begins HOM (Home), TRN (Training hub), SWD, CYB, DSA, DAN, DBA, MOB (programmes); IMG or VID sequence.
- Web path proposal: `public/media/{home|training|programs/<slug>}/crt-web-{code-lowercase}.webp` for imagery; delivery master video separate from optimized published .mp4/.webm plus poster .webp and .vtt transcript.
- Every asset record must include: stable ID, page, section, source/consent, purpose, prompt/shot description, desktop/mobile crop, alt or decorative classification, caption/transcript where relevant, original dimensions/format, licensing owner, review state and version.
- Real team/classroom/project images require permission; remove personal information and confidential material.
- Original diagrams can be SVG; don't rasterize labels into unreadable image where HTML explanation would be more accessible.
- For informative images, alt text below is a **draft based on intended content** and must be revised to match the final actual photograph. Never put fake alt descriptions on absent images.
- Avoid rendering empty broken <img> tags; use CSS/SVG schematic decor or omit the media until asset approval. All decorative graphics use `alt=""` / `aria-hidden=true`.
- Largest contentful image: optimized 1600–2000px wide WebP/AVIF, width/height or aspect-ratio, responsive sizes, Next.js priority for real hero. Non-hero images lazy-load.
- No autoplay with sound, provide controls, captions, transcript and static poster, support reduced motion.

## Image register
| ID | Page/section | Required brief | Ratio | Accessibility | Draft alt text / production rule |
|---|---|---|---|---|---|
| CRT-WEB-HOM-IMG-01 | Homepage hero | Original CRT systems-and-capability visualization; precise diagram-like abstract interface, architectural connections, not stock students | 16:9 | decorative | Priority hero: use CSS/SVG first; alt empty if purely decorative |
| CRT-WEB-HOM-IMG-02 | Capability model | Custom three-stage graphic: Develop / Demonstrate / Extend, showing engineering continuity | 16:9 | informative | Three-stage capability model linking training, engineering and talent |
| CRT-WEB-HOM-IMG-03 | CRT engineering proof | Authentic CRT team designing or reviewing software architecture on a visible whiteboard/monitor (consented) | 3:2 | informative | CRT engineers reviewing a system design |
| CRT-WEB-HOM-IMG-04 | Recent engineering work—CRT systems | Approved real product dashboard/schematic with private data removed | 16:9 | informative | Approved screenshot of a CRT-built system |
| CRT-WEB-HOM-IMG-05 | Recent engineering work—client | Approved client system image with permission, anonymized | 16:9 | informative | Approved screenshot demonstrating a client implementation |
| CRT-WEB-HOM-IMG-06 | Recent engineering work—student | Approved student capstone UI or demonstration, anonymized as required | 16:9 | informative | CRT student project demonstration |
| CRT-WEB-HOM-IMG-07 | Talent/evidence | Consented candid practical engineering/review session, avoid staged certificate poses | 3:2 | informative | CRT learner presenting technical project evidence |
| CRT-WEB-HOM-IMG-08 | Social sharing thumbnail | CRT lockup + capability-first hero message as designed 1200x630 image | 1.91:1 | informative | Coast Research Technology — Systems Built. Capability Developed. |
| CRT-WEB-TRN-IMG-01 | Training hub hero | Authentic in-class CRT instruction with students working on laptops, visible real environment | 16:9 | informative | CRT instructor guiding a hands-on technology training session in Ibadan |
| CRT-WEB-TRN-IMG-02 | Systems thinking section | Original approved architecture diagram showing user, interface, API, services, data and infrastructure | 16:9 | informative | Diagram of a software system connecting users, services, databases and infrastructure |
| CRT-WEB-TRN-IMG-03 | Implementation cycle | Six-step Understand–Implement–Practice–Review–Correct–Deliver infographic | 16:9 | informative | CRT six-stage technical learning and improvement cycle |
| CRT-WEB-TRN-IMG-04 | Hands-on learning | Real close shot of laptop + instructor technical review, no private records exposed | 3:2 | informative | Instructor reviewing a student's code during a CRT training session |
| CRT-WEB-TRN-IMG-05 | Training environment | Wide real photo of CRT classroom, correctly representing current furniture, learners and space | 16:9 | informative | Hands-on training room at Coast Research Technology in Ibadan |
| CRT-WEB-TRN-IMG-06 | Projects and outcomes | Consented student project demonstration with screen containing approved work | 16:9 | informative | Student demonstrates a completed technical project at CRT |
| CRT-WEB-TRN-IMG-07 | Training hero mobile | Crop or purpose-shot of TRN-IMG-01 with subject placement for narrow viewport | 4:5 | informative | CRT training participant working on a technical assignment |
| CRT-WEB-TRN-IMG-08 | Training social preview | Branded Training hub open graph image describing CRT practical training | 1.91:1 | informative | CRT technology training — learn through implementation |
| CRT-WEB-SWD-IMG-01 | Software Development hero | Real system architecture sketch and application interface with developer, not fabricated products | 16:9 | informative | Software development workflow connecting a frontend, API and database |
| CRT-WEB-SWD-IMG-02 | Software Development evidence | Approved actual full-stack project architecture and sanitized application screen | 16:9 | informative | Full-stack CRT project showing interface and service architecture |
| CRT-WEB-CYB-IMG-01 | Cyber Security hero | Authorized defensive security lab: analyst reviewing sanitized event logs, realistic equipment | 16:9 | informative | Defensive security analysis using system event logs |
| CRT-WEB-CYB-IMG-02 | Cyber Security evidence | Original anonymized incident timeline or risk register and security workflow | 16:9 | informative | Security incident investigation timeline and response workflow |
| CRT-WEB-DSA-IMG-01 | Data Science & AI hero | Real notebook/workflow displaying exploratory plots, training data and validation | 16:9 | informative | Data science project with exploratory analysis and model evaluation |
| CRT-WEB-DSA-IMG-02 | Data Science & AI evidence | Approved example feature/model evaluation pipeline with readable legends | 16:9 | informative | Applied machine learning workflow with evaluation results |
| CRT-WEB-DAN-IMG-01 | Data Analytics hero | Real analyst using SQL alongside Power BI dashboard with anonymized data | 16:9 | informative | Data analyst comparing SQL results with a business intelligence dashboard |
| CRT-WEB-DAN-IMG-02 | Data Analytics evidence | Approved dashboard featuring clear metrics, source definitions and annotations | 16:9 | informative | Business intelligence dashboard developed as a CRT project |
| CRT-WEB-DBA-IMG-01 | Database Administration hero | Real PostgreSQL/MySQL management interface showing safe database structure and query plans | 16:9 | informative | Database administrator reviewing schema and SQL query performance |
| CRT-WEB-DBA-IMG-02 | Database Administration evidence | Original backup/restore topology and performance monitoring visualization | 16:9 | informative | Database backup, recovery and monitoring architecture |
| CRT-WEB-MOB-IMG-01 | Mobile Development hero | Mobile app prototype with developer working in IDE, no fake app-store screenshot | 16:9 | informative | Mobile developer implementing a connected application interface |
| CRT-WEB-MOB-IMG-02 | Mobile Development evidence | Approved mobile app screen journey accompanied by API/integration diagram | 16:9 | informative | Mobile application screens linked to a backend service |

## Video register
| ID | Page/section | Storyboard or shot plan | Ratio | Accessibility | Production rule |
|---|---|---|---|---|---|
| CRT-WEB-HOM-VID-01 | Homepage overview | 40–65s authentic film: systems, practical training, engineering reviews, project demos; VO communicates capability-first model | 16:9 | captions | Optional; poster image required, do not autoplay with sound |
| CRT-WEB-TRN-VID-01 | Training method | 60–90s instructor-led CRT mini-documentary: understand, implement, practice, review, correct, deliver | 16:9 | captions | Opt-in play; accurate English subtitles and transcript |
| CRT-WEB-TRN-VID-02 | Student project showcase | 45–90s actual consented student capstone demonstration with problem, approach, implementation and evidence | 16:9 | captions | No fabricated achievements, approval and anonymization required |
| CRT-WEB-SWD-VID-01 | Software Development walkthrough | 60–120s walkthrough of actual test app: interface, API, data model and review | 16:9 | captions | Opt-in and sanitized project |
| CRT-WEB-CYB-VID-01 | Cyber Security walkthrough | 60–90s controlled defensive lab incident-analysis walkthrough | 16:9 | captions | No real credentials or production sensitive data |
| CRT-WEB-DSA-VID-01 | Data Science & AI walkthrough | 60–90s reproducible dataset to model evaluation demonstration | 16:9 | captions | Explain limitations and no exaggerated model claims |
| CRT-WEB-DAN-VID-01 | Data Analytics walkthrough | 60–90s source-data, SQL and dashboard narrative | 16:9 | captions | Show verifiable data cleaning and results |
| CRT-WEB-DBA-VID-01 | Database Administration walkthrough | 60–90s safe index/plan comparison and backup-recovery simulation | 16:9 | captions | Synthetic or sanitized data only |
| CRT-WEB-MOB-VID-01 | Mobile Development walkthrough | 60–90s mobile app user journey and API interaction demo | 16:9 | captions | Use real working prototype |

## Minimum release batch
1. Final CRT logo + favicon (approved, existing master).
2. HOM-IMG-08 homepage sharing card; TRN-IMG-08 Training share card; six programme-specific share cards can reuse branded templates with unique correct titles.
3. TRN-IMG-01 and TRN-IMG-05 authentic classroom/training photos; user must approve pictures against actual premises.
4. At least three approved, verifiable project images for the homepage evidence strip before calling it production complete.
5. Meaningful program visuals and videos can be added progressively; no video is essential for first release.
6. All image and video manifests must receive final editorial, technical, rights and privacy review before publication.
