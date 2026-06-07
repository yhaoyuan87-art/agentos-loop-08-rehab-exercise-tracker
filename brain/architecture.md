# Architecture

## Stack Recommendation
Use a static HTML/CSS/JavaScript app for batch one because the product scope is local review, seed-data driven, and explicitly excludes accounts, persistence, backend services, and clinical integrations. Use index.html for structure, styles.css for responsive visual design, and app.js for seed data, filter state, rendering, and interaction handlers. No framework is needed unless later repository inspection reveals an established app framework. Avoid adding dependencies because the MVP benefits from a small, inspectable implementation.

## Data Model
The core model is an array of local exercise records in app.js. Each record should include id, name, bodyArea, difficulty, durationMinutes, equipment, sessionStatus, instructionsSummary, safetyNote, and nextAction. Filter option values should be derived from seed data where practical to reduce mismatch risk. Duration filters should be represented as simple ranges with labels and predicate functions. No record should include personal health information, clinician names, real patient identifiers, or implied medical diagnosis.

## Execution Flow
On page load, app.js initializes seed exercises, default filter state, and selected exercise state. The app renders the filter controls, list summary, exercise cards or rows, empty state, and selected detail panel. When the user types in search or changes any filter, the app recomputes visible exercises using in-memory predicates, updates the results count, and preserves the selected exercise if still visible; if the selected item is filtered out, the app should select the first visible result or show a neutral detail empty state. Clicking or keyboard-activating an exercise updates the selected detail. Reset controls clear search and filters.

## Integrations
There are no external services, analytics, storage APIs, authentication providers, notification systems, wearables, or clinician messaging integrations in batch one. Browser APIs are limited to DOM events and rendering. The app should not use localStorage or sessionStorage because persistence is explicitly deferred.

## Boundaries
The application is a plan review interface, not a treatment engine. It displays clinician-provided sample plan fields and safety text but does not infer whether an exercise is appropriate, completed, safe, or medically indicated. The next action field must be worded as plan-following guidance such as review instructions, prepare equipment, or ask the clinician if pain worsens, not as a diagnosis or treatment recommendation.

## Risks
The word tracker may create expectations of progress history, so visible copy should emphasize review rather than tracking. Realistic seed content may be mistaken for medical instruction; the interface must label the plan as sample/local review and include prominent disclaimers. Session status could feel like progress tracking even without persistence, so status must be presented as part of the provided plan. Accessibility risk is meaningful because users may be injured or assisting someone else; controls need labels, focus states, contrast, and responsive sizing.