# Project rules (apply to every phase)

## Identity
Portfolio for Amanuel Asmare Tegegne: Full Stack Developer, Network Administrator, Computer Scientist. Audience: recruiters, employers, freelance clients, developers. Goals: showcase projects, show technical ability, attract opportunities, make contact easy.

## Stack
React, Vite, strict TypeScript, CSS Modules, CSS variables for all design tokens and theming. React Router only if truly needed. Single-page site. No backend, no database, no contact form, no UI library, no extra dependencies without asking me. Deploy target: Vercel.

## Content source of truth
Name: Amanuel Asmare Tegegne. Location: Addis Ababa, Ethiopia.
Education: BSc Computer Science, Kotebe University of Education, graduated July 2024.
Experience:
- Network Administrator, Addis Mesob One Center Digital Governmental Service, March 2026 to Present. Responsibilities: network configuration and maintenance; network troubleshooting; computer maintenance and troubleshooting; maintaining internet connectivity; technical support to users; server administration; managing routers, switches and wireless access points; supporting Windows server environments.
- IT Teacher and IT Specialist, Bethel Primary and Medium School, September 2024 to April 2026 (one combined entry). Responsibilities: teaching computer fundamentals; troubleshooting computers; preparing lessons; helping students with practical computer projects; supporting the school's IT needs.
- Data Encoder, Zentiyad PLC. No dates shown. No responsibilities beyond data encoding.
- Volunteer: Mekdela Woreda Youth Office, Conservation of Natural Resources. Shown as community involvement, not paid work. No dates, achievements or outcomes.
Certificates (Ethiocoders): AI Fundamentals; Data Science Fundamental; Programming Fundamental; Android Development in My Hand.
Skills: Software development: HTML, CSS, JavaScript, React, Node.js, Express.js, SQL, Git. Networking and IT operations: network administration, network troubleshooting, computer maintenance, technical support, network configuration, server administration, Windows server environments. Currently learning: Python.
Links: GitHub https://github.com/amanuelasmare ; LinkedIn https://www.linkedin.com/in/amanuel-asmare/
Featured project: Daily Report Management System, status Under development. A full-stack web app to digitise the manual collection of employees' daily work reports: team leaders gather reports from employees and submit them to managers, replacing manual file handling with an organised digital workflow. Tech: React, Node.js, Express.js, SQL, plus only what I confirm.

## Never do
- Never invent employment, companies, dates, projects, features, achievements, metrics, clients, testimonials, certificate IDs or links, URLs, emails, or a domain.
- Never include the Hahu Cloud Computing internship, and never mention that it was excluded.
- Never describe me as senior or give years of software experience.
- Never show fake skill percentages or rankings.
- Never present unfinished features as completed.
- Never show placeholder text or empty cards publicly. If content is missing, omit that element.
- Never generate a fake photo, fake CV or empty PDF.

## Editability
All content lives in src/data/content.ts (typed). All visible text goes through a lightweight t() function using src/locales/en.json and src/locales/am.json. Adding a project, skill, certificate or job must need edits in data and locale files only, not in components. No duplicated content.

## Design
Dark enterprise or operations-dashboard feel as the primary identity, with a professional light mode. Palette: deep navy, near-black, electric blue, cyan, soft neutral text, gold used sparingly. All colours are CSS variables. Max two font families: one sans-serif (must pair well with an Amharic font such as Noto Sans Ethiopic in the fallback stack) and one monospace. Asymmetric layouts, terminal-inspired panels, timelines and metadata labels. Do not make every section the same row of rounded cards. Take inspiration from the reference site but never copy its layout, text or code.

## Quality bars
Works from 320px to 1920px with no horizontal scroll, clipping or overlap; long Amharic text and long titles must not break layouts. Semantic HTML, one h1, correct heading order, visible focus, keyboard access, 4.5:1 contrast, descriptive alt text, accessible modal, prefers-reduced-motion respected. No avoidable console errors, no TypeScript errors, lint passes, build passes.

## Working method
- Do one phase at a time and stop at the end of it.
- Run the real commands (tsc, lint, build) and show their output. Never claim something was tested if it was not.
- Commit at the end of each phase with a clear message.
- Ask me only for information needed by the current phase. Never block the rest of the work waiting for optional content.
- Ask before adding any dependency.
