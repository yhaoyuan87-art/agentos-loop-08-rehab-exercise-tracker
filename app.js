const exercises = [
  {
    id: "heel-slide-review",
    name: "Seated Heel Slide",
    bodyArea: "Knee",
    difficulty: "Gentle",
    durationMinutes: 5,
    equipment: ["Chair", "Towel"],
    sessionStatus: "Today",
    instructionsSummary: "Review slow knee bending and straightening while seated, using a towel only if it is already part of the provided plan.",
    safetyNote: "Stop and ask the clinician about sharp pain, increased swelling, or pressure around a recent incision.",
    nextAction: "Prepare a stable chair and review the prescribed repetition count before starting."
  },
  {
    id: "short-arc-quad-review",
    name: "Short Arc Quad",
    bodyArea: "Knee",
    difficulty: "Gentle",
    durationMinutes: 6,
    equipment: ["Mat", "Bolster"],
    sessionStatus: "Today",
    instructionsSummary: "Review knee extension over a bolster with slow lifting and lowering while the thigh stays supported.",
    safetyNote: "Pause if the kneecap feels sharp, swelling increases, or the knee cannot straighten within the plan-provided range.",
    nextAction: "Place a bolster under the knee and confirm the hold time listed in the clinician plan."
  },
  {
    id: "quad-set-review",
    name: "Supported Quad Set",
    bodyArea: "Knee",
    difficulty: "Gentle",
    durationMinutes: 4,
    equipment: ["Mat", "Rolled towel"],
    sessionStatus: "Not Started",
    instructionsSummary: "Review the cue to gently tighten the thigh while the leg is supported and breathing remains steady.",
    safetyNote: "Do not force the knee flat; confirm any post-op positioning limits with the care team.",
    nextAction: "Review setup on a bed or mat and confirm comfort before holding the contraction."
  },
  {
    id: "step-up-review",
    name: "Low Step-Up Review",
    bodyArea: "Knee",
    difficulty: "Progressive",
    durationMinutes: 11,
    equipment: ["Low step", "Handrail"],
    sessionStatus: "Ask Clinician",
    instructionsSummary: "Review stepping onto a low surface with hand support, keeping the movement slow and aligned with the provided plan.",
    safetyNote: "Ask the clinician before using a step if the knee buckles, pain rises during stairs, or a higher fall risk is present.",
    nextAction: "Confirm the allowed step height and whether a caregiver should stand nearby."
  },
  {
    id: "wall-slide-review",
    name: "Wall Shoulder Slide",
    bodyArea: "Shoulder",
    difficulty: "Moderate",
    durationMinutes: 8,
    equipment: ["Wall"],
    sessionStatus: "Ask Clinician",
    instructionsSummary: "Review assisted shoulder motion against a wall, staying within the range already cleared by a clinician.",
    safetyNote: "Ask the clinician before overhead motion if there is pinching, numbness, sharp pain, or a recent surgical restriction.",
    nextAction: "Write down the symptom or range question to clarify before using this block."
  },
  {
    id: "scapular-squeeze-review",
    name: "Scapular Squeeze",
    bodyArea: "Shoulder",
    difficulty: "Gentle",
    durationMinutes: 5,
    equipment: ["Chair"],
    sessionStatus: "Completed",
    instructionsSummary: "Review gentle shoulder blade setting while seated tall, avoiding shrugging and keeping the neck relaxed.",
    safetyNote: "Stop if symptoms spread into the arm, dizziness appears, or neck pain becomes sharper than expected.",
    nextAction: "Use a supportive chair and review whether this block belongs before or after shoulder motion work."
  },
  {
    id: "dowel-rotation-review",
    name: "Dowel Rotation Review",
    bodyArea: "Shoulder",
    difficulty: "Moderate",
    durationMinutes: 7,
    equipment: ["Dowel"],
    sessionStatus: "Today",
    instructionsSummary: "Review gentle assisted rotation with the uninvolved arm guiding the movement and the shoulder relaxed.",
    safetyNote: "Keep movement below any clinician-set range limit and stop if symptoms travel down the arm.",
    nextAction: "Place the dowel nearby and review the allowed range before beginning."
  },
  {
    id: "band-row-review",
    name: "Light Band Row",
    bodyArea: "Shoulder",
    difficulty: "Progressive",
    durationMinutes: 10,
    equipment: ["Resistance band", "Door anchor"],
    sessionStatus: "Not Started",
    instructionsSummary: "Review a light pulling motion with elbows close to the body and the band anchored only as directed in the plan.",
    safetyNote: "Do not anchor the band to an unstable object, and stop if shoulder pain pinches or the band snaps back.",
    nextAction: "Inspect the band, confirm anchor placement, and ask whether resistance is appropriate today."
  },
  {
    id: "counter-weight-shift-review",
    name: "Counter Weight Shift",
    bodyArea: "Ankle",
    difficulty: "Progressive",
    durationMinutes: 10,
    equipment: ["Stable counter", "Supportive shoes"],
    sessionStatus: "Today",
    instructionsSummary: "Review side-to-side weight shifts with both hands near a stable counter for support.",
    safetyNote: "Use a clear floor area and stop if dizziness, ankle giving-way, or new swelling occurs.",
    nextAction: "Clear the floor, put on supportive shoes, and keep hand support available."
  },
  {
    id: "ankle-pump-review",
    name: "Ankle Pump Review",
    bodyArea: "Ankle",
    difficulty: "Gentle",
    durationMinutes: 4,
    equipment: ["Chair"],
    sessionStatus: "Completed",
    instructionsSummary: "Review slow ankle bending and pointing while seated or lying down, staying within comfortable motion.",
    safetyNote: "Seek guidance if calf pain, sudden swelling, warmth, or shortness of breath appears.",
    nextAction: "Choose the seated or lying setup from the plan and keep the movement easy."
  },
  {
    id: "single-leg-support-review",
    name: "Supported Single-Leg Balance",
    bodyArea: "Ankle",
    difficulty: "Progressive",
    durationMinutes: 12,
    equipment: ["Stable counter"],
    sessionStatus: "Not Started",
    instructionsSummary: "Review the plan-provided balance hold with fingertips on a counter and a chair nearby if supervision is needed.",
    safetyNote: "Do not review this without support if fall risk is present or the clinician has not cleared balance progression.",
    nextAction: "Ask whether this block should be supervised before reducing hand support."
  },
  {
    id: "calf-raise-review",
    name: "Supported Calf Raise",
    bodyArea: "Ankle",
    difficulty: "Moderate",
    durationMinutes: 8,
    equipment: ["Stable counter", "Supportive shoes"],
    sessionStatus: "Today",
    instructionsSummary: "Review rising onto both toes with counter support and a controlled lower back to the floor.",
    safetyNote: "Stop if the ankle rolls, balance feels unsafe, or tendon pain increases during the lowering phase.",
    nextAction: "Stand near a counter, keep both hands available, and review the planned pace."
  },
  {
    id: "neutral-spine-review",
    name: "Neutral Spine Breathing",
    bodyArea: "Spine",
    difficulty: "Gentle",
    durationMinutes: 6,
    equipment: ["Mat", "Pillow"],
    sessionStatus: "Completed",
    instructionsSummary: "Review calm breathing with a supported neutral position on a mat or firm bed.",
    safetyNote: "Stop and contact a professional if pain radiates, numbness appears, or new weakness occurs.",
    nextAction: "Review whether a bed setup is more comfortable for the next session."
  },
  {
    id: "pelvic-tilt-review",
    name: "Supported Pelvic Tilt",
    bodyArea: "Spine",
    difficulty: "Gentle",
    durationMinutes: 6,
    equipment: ["Mat", "Pillow"],
    sessionStatus: "Today",
    instructionsSummary: "Review a small lower-back rocking motion while lying with knees bent and breathing steadily.",
    safetyNote: "Keep the motion small and stop if back pain spreads into the leg or numbness changes.",
    nextAction: "Set up a firm surface and confirm whether a pillow under the head is part of the plan."
  },
  {
    id: "bird-dog-review",
    name: "Supported Bird Dog Prep",
    bodyArea: "Spine",
    difficulty: "Progressive",
    durationMinutes: 12,
    equipment: ["Mat"],
    sessionStatus: "Ask Clinician",
    instructionsSummary: "Review a hands-and-knees stability drill using small arm or leg reaches only if cleared in the plan.",
    safetyNote: "Ask for guidance before this block if kneeling is painful, balance is uncertain, or symptoms travel down the leg.",
    nextAction: "Confirm the exact limb movement and whether padding or caregiver supervision is needed."
  },
  {
    id: "sit-to-stand-review",
    name: "Chair Sit-to-Stand",
    bodyArea: "Hip",
    difficulty: "Moderate",
    durationMinutes: 9,
    equipment: ["Chair"],
    sessionStatus: "Today",
    instructionsSummary: "Review controlled standing from a stable chair, using arms only as described in the provided plan.",
    safetyNote: "Keep the chair against a wall and pause if knee, hip, or back pain increases beyond the clinician's guidance.",
    nextAction: "Set the chair against a wall and review the prescribed number of repetitions."
  },
  {
    id: "hip-abduction-review",
    name: "Side-Lying Hip Abduction",
    bodyArea: "Hip",
    difficulty: "Moderate",
    durationMinutes: 9,
    equipment: ["Mat", "Pillow"],
    sessionStatus: "Not Started",
    instructionsSummary: "Review a controlled side-lying leg lift with the trunk supported and the moving leg staying in line with the body.",
    safetyNote: "Stop if hip, back, or groin pain sharpens, and avoid rolling backward to force a higher lift.",
    nextAction: "Prepare a pillow for comfort and verify the allowed leg height before starting."
  },
  {
    id: "bridge-review",
    name: "Supported Bridge",
    bodyArea: "Hip",
    difficulty: "Progressive",
    durationMinutes: 10,
    equipment: ["Mat"],
    sessionStatus: "Today",
    instructionsSummary: "Review lifting the hips from a supported lying position with even pressure through both feet.",
    safetyNote: "Avoid holding breath, stop if back pain increases, and ask the clinician if cramping keeps recurring.",
    nextAction: "Review the prescribed hold time and keep the lift within a comfortable range."
  },
  {
    id: "wrist-extension-review",
    name: "Wrist Extension Mobility",
    bodyArea: "Wrist",
    difficulty: "Gentle",
    durationMinutes: 5,
    equipment: ["Table", "Towel"],
    sessionStatus: "Completed",
    instructionsSummary: "Review gentle wrist extension with the forearm supported on a table and the hand moving only through a comfortable arc.",
    safetyNote: "Stop if tingling, color change, or sharp wrist pain appears, especially after a recent fracture or surgery.",
    nextAction: "Rest the forearm on a towel and confirm whether the wrist brace should remain on."
  },
  {
    id: "putty-grip-review",
    name: "Therapy Putty Grip",
    bodyArea: "Wrist",
    difficulty: "Moderate",
    durationMinutes: 7,
    equipment: ["Therapy putty"],
    sessionStatus: "Not Started",
    instructionsSummary: "Review gentle putty squeezes with relaxed shoulders and slow hand opening between repetitions.",
    safetyNote: "Use only the resistance supplied in the plan and stop if hand swelling, numbness, or joint pain increases.",
    nextAction: "Check the putty resistance color and ask whether grip work should wait if swelling is present."
  }
];

const requiredExerciseFields = [
  "id",
  "name",
  "bodyArea",
  "difficulty",
  "durationMinutes",
  "equipment",
  "sessionStatus",
  "instructionsSummary",
  "safetyNote",
  "nextAction"
];

const durationRanges = {
  "0-5": (minutes) => minutes <= 5,
  "6-10": (minutes) => minutes >= 6 && minutes <= 10,
  "11+": (minutes) => minutes >= 11
};

const searchInput = document.querySelector("#searchInput");
const bodyAreaFilter = document.querySelector("#bodyAreaFilter");
const difficultyFilter = document.querySelector("#difficultyFilter");
const equipmentFilter = document.querySelector("#equipmentFilter");
const statusFilter = document.querySelector("#statusFilter");
const durationFilter = document.querySelector("#durationFilter");
const resultsList = document.querySelector("#resultsList");
const resultCount = document.querySelector("#resultCount");
const detailContent = document.querySelector("#detailContent");
const emptyState = document.querySelector("#emptyState");
const resetFilters = document.querySelector("#resetFilters");
const emptyReset = document.querySelector("#emptyReset");

let selectedId = exercises[0].id;
let shouldRestoreSelectedFocus = false;

function validateExerciseSeeds() {
  const ids = new Set();
  const invalidRecords = exercises.filter((exercise) => {
    const missingField = requiredExerciseFields.some((field) => {
      const value = exercise[field];
      if (Array.isArray(value)) {
        return value.length === 0 || value.some((item) => !item);
      }
      return value === undefined || value === null || value === "";
    });
    const duplicateId = ids.has(exercise.id);
    ids.add(exercise.id);
    return missingField || duplicateId;
  });

  if (invalidRecords.length > 0) {
    console.error("Exercise seed records are missing required fields or unique ids.", invalidRecords);
  }
}

function uniqueValues(getValue) {
  return [...new Set(exercises.flatMap(getValue))].sort();
}

function appendOptions(select, values) {
  values.forEach((value) => select.append(new Option(value, value)));
}

function populateFilters() {
  appendOptions(bodyAreaFilter, uniqueValues((exercise) => exercise.bodyArea));
  appendOptions(difficultyFilter, uniqueValues((exercise) => exercise.difficulty));
  appendOptions(equipmentFilter, uniqueValues((exercise) => exercise.equipment));
  appendOptions(statusFilter, uniqueValues((exercise) => exercise.sessionStatus));
}

function getSearchText(exercise) {
  return [
    exercise.name,
    exercise.bodyArea,
    exercise.difficulty,
    `${exercise.durationMinutes} minutes`,
    exercise.equipment.join(" "),
    exercise.sessionStatus,
    exercise.instructionsSummary,
    exercise.safetyNote,
    exercise.nextAction
  ].join(" ").toLowerCase();
}

function getFilteredExercises() {
  const query = searchInput.value.trim().toLowerCase();
  const bodyArea = bodyAreaFilter.value;
  const difficulty = difficultyFilter.value;
  const equipment = equipmentFilter.value;
  const status = statusFilter.value;
  const duration = durationFilter.value;

  return exercises.filter((exercise) => {
    const matchesQuery = !query || getSearchText(exercise).includes(query);
    const matchesBodyArea = bodyArea === "all" || exercise.bodyArea === bodyArea;
    const matchesDifficulty = difficulty === "all" || exercise.difficulty === difficulty;
    const matchesEquipment = equipment === "all" || exercise.equipment.includes(equipment);
    const matchesStatus = status === "all" || exercise.sessionStatus === status;
    const matchesDuration = duration === "all" || durationRanges[duration](exercise.durationMinutes);
    return matchesQuery && matchesBodyArea && matchesDifficulty && matchesEquipment && matchesStatus && matchesDuration;
  });
}

function renderResults() {
  const visibleExercises = getFilteredExercises();
  resultCount.textContent = `${visibleExercises.length} ${visibleExercises.length === 1 ? "block" : "blocks"}`;
  resultsList.innerHTML = "";
  emptyState.hidden = visibleExercises.length > 0;

  if (!visibleExercises.some((exercise) => exercise.id === selectedId) && visibleExercises.length > 0) {
    selectedId = visibleExercises[0].id;
  }

  visibleExercises.forEach((exercise) => {
    const isSelected = exercise.id === selectedId;
    const item = document.createElement("li");
    item.className = "result-item";

    const card = document.createElement("button");
    card.type = "button";
    card.className = "plan-card";
    card.dataset.exerciseId = exercise.id;
    card.setAttribute("aria-pressed", String(isSelected));
    card.setAttribute("aria-current", isSelected ? "true" : "false");
    card.setAttribute("aria-label", `${isSelected ? "Selected: " : "Review "}${exercise.name}`);
    card.innerHTML = `
      <div class="card-top">
        <div>
          <h3>${exercise.name}</h3>
          <p>${exercise.instructionsSummary}</p>
        </div>
        <div class="card-badges">
          ${isSelected ? '<span class="selected-badge">Selected</span>' : ""}
          <span class="tag warning">${exercise.durationMinutes} min</span>
        </div>
      </div>
      <div class="tag-row" aria-label="Exercise metadata">
        <span class="tag">${exercise.bodyArea}</span>
        <span class="tag">${exercise.difficulty}</span>
        <span class="tag">${exercise.sessionStatus}</span>
        <span class="tag">${exercise.equipment.join(", ")}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      selectExercise(exercise.id, { restoreFocus: true });
    });
    item.append(card);
    resultsList.append(item);
  });

  if (visibleExercises.length > 0) {
    renderDetail(exercises.find((exercise) => exercise.id === selectedId));
    if (shouldRestoreSelectedFocus) {
      focusSelectedCard();
      shouldRestoreSelectedFocus = false;
    }
  } else {
    renderEmptyDetail();
    shouldRestoreSelectedFocus = false;
  }
}

function selectExercise(exerciseId, options = {}) {
  selectedId = exerciseId;
  shouldRestoreSelectedFocus = Boolean(options.restoreFocus);
  renderResults();
}

function focusSelectedCard() {
  const selectedCard = [...resultsList.querySelectorAll(".plan-card")].find((card) => card.dataset.exerciseId === selectedId);
  selectedCard?.focus({ preventScroll: true });
}

function renderDetail(exercise) {
  detailContent.innerHTML = `
    <h2 id="detail-title">${exercise.name}</h2>
    <p class="muted">Review this sample block against the clinician-provided plan before starting.</p>
    <div class="detail-grid">
      <div class="detail-block">
        <h3>Complete instructions</h3>
        <p class="muted">${exercise.instructionsSummary}</p>
      </div>
      <div class="detail-block">
        <h3>Plan fields</h3>
        <ul>
          <li>Body area: ${exercise.bodyArea}</li>
          <li>Difficulty: ${exercise.difficulty}</li>
          <li>Duration: ${exercise.durationMinutes} minutes</li>
          <li>Equipment: ${exercise.equipment.join(", ")}</li>
          <li>Plan-provided status: ${exercise.sessionStatus}</li>
        </ul>
      </div>
      <div class="detail-block">
        <h3>Safety note</h3>
        <p class="muted">${exercise.safetyNote}</p>
      </div>
      <div class="detail-block">
        <h3>Next action</h3>
        <p class="muted">${exercise.nextAction}</p>
      </div>
      <div class="detail-block safety-reinforcement">
        <h3>Safety reminder</h3>
        <p class="muted">This is a review aid only. Stop and ask a licensed clinician if symptoms worsen or the plan details do not match what you were given.</p>
      </div>
    </div>
  `;
}

function renderEmptyDetail() {
  detailContent.innerHTML = `
    <h2 id="detail-title">No exercise block selected</h2>
    <p class="muted">Adjust the filters to return sample exercise blocks available for review.</p>
  `;
}

function clearFilters() {
  searchInput.value = "";
  bodyAreaFilter.value = "all";
  difficultyFilter.value = "all";
  equipmentFilter.value = "all";
  statusFilter.value = "all";
  durationFilter.value = "all";
  selectedId = exercises[0].id;
  renderResults();
}

[searchInput, bodyAreaFilter, difficultyFilter, equipmentFilter, statusFilter, durationFilter].forEach((control) => {
  control.addEventListener("input", renderResults);
});

resetFilters.addEventListener("click", clearFilters);
emptyReset.addEventListener("click", clearFilters);

populateFilters();
validateExerciseSeeds();
renderResults();
