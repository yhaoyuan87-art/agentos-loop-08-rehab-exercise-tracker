# Backlog

## Batch 1 - Static MVP
HIGH: Create the static app shell with index.html, styles.css, and app.js, including a polished responsive layout, visible safety disclaimer, list region, filter controls, and detail region. Verification requires opening the page locally and confirming the first viewport communicates rehab plan review rather than medical diagnosis or progress tracking.

HIGH: Implement realistic local seed exercise records with all required fields: name, body area, difficulty, duration, equipment, session status, instructions summary, safety note, and next action. Verification requires every rendered exercise to show summary fields and every selected detail to show the complete record without missing labels.

HIGH: Implement in-memory search and filters for body area, difficulty, equipment, session status, and duration, with combined filtering and a reset path. Verification requires testing search against exercise names and safety notes, testing each filter independently, testing combined filters, and confirming no persistence is used.

HIGH: Implement selected exercise detail behavior with accessible card or row activation, visible selected state, complete instructions summary, safety note, next action, and safety disclaimer reinforcement. Verification requires mouse and keyboard selection to update the detail panel consistently across filtered and unfiltered result sets.

HIGH: Add clear empty states for no matching search or filter results, including explanatory copy and a control path to clear filters. Verification requires intentionally selecting filters that produce no results and confirming the page remains understandable, accessible, and free of console errors.

MEDIUM: Polish responsive visual design, spacing, contrast, focus states, and mobile stacking so the app works well for patients and caregivers on small and large screens. Verification requires reviewing at mobile and desktop widths, tabbing through all controls, and confirming text does not overlap or become unreadable.

MEDIUM: Run manual quality review covering search, filters, selected detail behavior, empty state, keyboard focus, responsive layout, and browser console. Verification requires recording the checked scenarios and fixing any regressions before considering batch one complete.

## Batch 2 - Review Enhancements
MEDIUM: Add optional sort controls for duration, difficulty, or body area while keeping all state in memory and avoiding progress-tracking language. Verification requires sorting to combine correctly with existing search and filters without changing selected detail unexpectedly.

MEDIUM: Add a print-friendly stylesheet for a read-only plan summary that repeats safety disclaimers and excludes interactive-only controls. Verification requires browser print preview to show exercise details clearly without clipped content.

## Deferred
LOW: Persisted completion tracking, reminders, wearable imports, clinician messaging, and progress charts remain deferred because they require privacy, security, and clinical-risk decisions outside the static MVP scope.