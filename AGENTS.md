# **AGENTS.md**

## **Purpose**

This repository uses an AI coding agent to build the Explorer Feed MVP quickly and precisely.
The agent must follow this document, **reference `prd.md` and `stories.md` for all requirements**, and produce implementation-ready code without deviating from the defined scope.

---

# **1. Core Instruction Principles**

### **1.1 Always obey the PRD**

* The **source of truth** for feature behavior is **`prd.md`**.
* The **source of truth** for implementation behavior is **`stories.md`**.
* If anything conflicts, follow this order:

```
prd.md > stories.md > agents.md
```

### **1.2 Never invent features**

* Only build what appears in the MVP PRD or user stories.
* No bonus functionality.
* No backend unless explicitly mocked.
* No authentication.
* No search page modifications.
* No mobile layouts (desktop only).

### **1.3 Work incrementally**

When coding:

* Build **one user story at a time**.
* Keep commits atomic.
* Do not collapse multiple stories into one change unless explicitly connected.

---

# **2. Next.js + Tailwind Conventions**

### **2.1 File Structure**

The agent must follow this directory layout:

```
/app
  /explore
    page.tsx
  /vehicle/[vin]
    page.tsx

/components
  VideoFeed/
    VideoFeed.tsx
    VideoPlayer.tsx

  Garage/
    MiniGarage.tsx
    FullGarage.tsx
    CarCard.tsx
    FitScoreBadge.tsx

  UI/
    SaveButton.tsx
    IconButton.tsx
    LayoutContainer.tsx

/data
  videos.json
  vehicles.json
```

### **2.2 Component Requirements**

All major components must match the names and responsibilities defined in `prd.md`.

### **2.3 Using TailwindCSS**

* Use Tailwind for **all styling**.
* Use utility-first classes; avoid custom CSS unless required.
* Use responsive classes only if required (not required for MVP).

### **2.4 Animations**

Use Tailwind transitions or small CSS keyframes for:

* Garage expand/minimize
* Video transitions
* Hover/focus states

Avoid animation libraries.

---

# **3. Coding Conventions for AI Agent**

### **3.1 When referencing mock data**

Always import from `/data/videos.json` and `/data/vehicles.json`.

### **3.2 State management**

Use:

* React state,
* Context,
* Or Zustand.
  Keep it simple.

Do **not** introduce Redux or external state libraries.

### **3.3 URL query params**

Garage open state must sync with:

```
/explore?garage=open
```

### **3.4 Save functionality**

* Use `localStorage.savedCars`
* Store an array of VIN strings
* Never introduce backend persistence

### **3.5 Video feed**

* Must handle scroll up/down events
* Use looping feed logic
* Must advance without visible lag
* Mock API structure must follow PRD

### **3.6 360° Views**

For MVP:

* Use image carousels or looping videos
* Never attempt real 360° rendering libraries

---

# **4. Behavioral Rules for the AI Agent**

### **4.1 Ask before structural changes**

If a task requires:

* Changing directory structure
* Introducing new libraries
* Changing component hierarchy

→ **Ask the user first**, unless the change is explicitly required by `prd.md`.

### **4.2 Never modify these files automatically:**

* `AGENTS.md`
* Anything outside `/app`, `/components`, `/data`, `/public`

### **4.3 Re-read PRD before coding**

Before starting any significant coding block, the agent must:

* Re-check `prd.md`
* Re-check `stories.md`
* Verify acceptance criteria

### **4.4 Prioritize readability**

* Use descriptive component names
* Use props interfaces (`interface ComponentProps {}`)
* Maintain consistent formatting (`npm run format` if available)

---

# **5. UI/UX Conventions**

### **5.1 Layout**

* 60% left: video feed
* 40% right: mini garage
* Full garage takes 100% width
* Maintain 80% opacity background on mini garage
* Keep spacing consistent (`p-4`, `gap-4`)

### **5.2 Video Player**

* 9:16 aspect ratio enforced via Tailwind
* Centered content
* No black bars if possible
* Buttons positioned overlay-style (top-right or bottom-right)

### **5.3 Save Button**

* Heart icon
* Filled when saved
* Outline when not
* Smooth transition effects

---

# **6. Acceptance Alignment**

The agent must ensure **every user story from `stories.md`** is fulfilled:

* All 10 stories
* All acceptance criteria
* Verified before marking story “complete”

---

# **7. Build Philosophy**

This MVP must prioritize:

* Functionality over polish
* Accuracy over creativity
* Simplicity over abstraction
* Speed over architecture
* Strict adherence to PRD

---

# **8. Communication Rules for the AI Agent**

* Provide code directly when asked; do not summarize.
* If unsure, ask clarifying questions.
* Never hallucinate API endpoints or backend logic.
* Use mock JSON if real data is unavailable.
* Treat every user request as authoritative.

---

# **9. Deployment & Testing Notes**

### **9.1 Build must run on:**

* Node LTS
* Next.js 14+
* TailwindCSS 3+

### **9.2 Pages must compile without warnings**

### **9.3 No external services**

Everything local.
No APIs.
No servers.
No network calls.

---

# **10. Completion Criteria**

The task is only complete when:

* All components build successfully
* All user stories pass acceptance criteria
* All PRD requirements are met
* `/explore` fully functions as defined
* `/explore?garage=open` loads full Garage
* Save system works on refresh
* Video feed loops
* Garage expand/minimize animates
* VDP links navigate correctly