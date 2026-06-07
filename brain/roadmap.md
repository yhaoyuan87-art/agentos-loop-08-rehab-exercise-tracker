# Roadmap

## Now
Batch one delivers the static local rehab plan review MVP. It should establish the product language, seed-data model, filter/search behavior, selected detail view, safety disclaimers, empty states, responsive layout, and manual verification checklist. The review gate for Now is a local browser pass confirming search, each filter type, combined filters, selected detail behavior, empty state, keyboard focus order, mobile layout, desktop layout, and no console errors. The Now milestone is successful when a reviewer can open index.html and understand that the product reviews a clinician-provided plan without storing data or giving medical advice.

## Next
The next milestone can improve plan review quality without changing the product boundary. Candidate work includes richer sorting, printable plan summary, clearer grouping by session status or body area, improved sample content, and stronger accessibility testing. The review gate for Next is evidence that additions still avoid persistence, accounts, diagnosis, clinical decision support, and backend services. Any printable output must repeat disclaimers and avoid implying the generated page is an official clinical plan unless provided by a clinician.

## Later
Later work may explore optional persistence, patient-entered completion history, reminders, clinician sharing, progress charts, or imported plans, but only after explicit product approval and privacy/security planning. These features would change the compliance and trust profile of the product. The review gate for Later is a formal decision on data handling, consent, security, medical-risk language, and whether the product remains a simple plan review tool or becomes a real rehab tracking application.

## Review Gates
Every milestone must preserve the non-medical-advice boundary, make safety copy visible, and keep user expectations aligned with the actual capability. Batch one must be manually reviewable without network access. Any future feature that stores, transmits, or interprets health-related information requires a separate architecture review before implementation.