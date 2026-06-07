# PRD

## Problem
Patients and caregivers often receive a clinician-provided physical rehab plan but need a calm, readable way to review what each exercise block involves before or during a home session. The first product version must help them inspect prescribed exercises, understand basic attributes, and identify the next safe action without implying diagnosis, treatment planning, or clinical progress tracking. The current repository has only starter Brain placeholders, so this is a new product Brain for a static MVP.

## Target Users
Primary users are patients reviewing a rehab exercise plan already provided by a clinician. Secondary users are caregivers helping a patient prepare for or supervise a home session. Users may be stressed, in discomfort, or unfamiliar with rehab terminology, so the interface must prioritize plain language, scanning, accessibility, and visible safety framing.

## Goals
Provide a local static review view for a fictional but realistic clinician-provided rehab plan. Show exercise name, body area, difficulty, duration, equipment, session status, instructions summary, safety note, and next action. Support in-memory search across exercise names and safety notes. Support filters for body area, difficulty, equipment, session status, and duration. Show a selected exercise detail view with the complete plan fields and prominent safety disclaimers. Provide clear empty states when no results match. Build a polished responsive UI using index.html, styles.css, and app.js unless the repository later proves to enforce another convention.

## Non-goals
The MVP will not diagnose injuries, prescribe exercises, modify clinical plans, calculate risk, provide medical advice, store data, create accounts, send reminders, connect wearable data, chart progress, message clinicians, sync across devices, or run backend services. Session status is seed data from the sample plan, not a persistent user tracking feature.

## User Stories
As a patient, I can scan all prescribed exercise blocks so I can understand the shape of today’s plan. As a caregiver, I can filter by body area or equipment so I can prepare the space and tools needed. As a patient, I can search names or safety notes so I can quickly find exercises related to a concern. As a user, I can select one exercise and see its full instructions summary, safety note, and next action. As a cautious user, I can see safety disclaimers before relying on any content.

## Acceptance Criteria
The page loads locally without a build step or backend. The UI includes realistic seed exercises and all required fields. Search updates results in memory and matches exercise names or safety notes. Each filter changes the visible list and can combine with search. Duration filtering uses understandable minute ranges. Selecting an exercise updates the detail panel without losing current filters. Empty results display a helpful no-match message and a clear reset path. Keyboard users can tab through controls, activate exercise selection, and see visible focus states. The layout remains usable on mobile and desktop. Browser console shows no errors during review.

## Open Assumptions
Seed content can be fictional as long as it is clearly sample plan content. Duration can be stored as minutes and filtered through ranges such as 0-5, 6-10, and 11+. Session status values can include Not Started, Today, Completed, and Ask Clinician. The product name may remain AgentOS Loop 08 Rehab Exercise Tracker in repository metadata, but visible UX should use plan review language to avoid implying persistent tracking.