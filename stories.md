# **📘 Explorer Feed — User Stories & Acceptance Criteria (MVP)**

These user stories describe all core experiences required to ship the Explorer Feed MVP.

---

# **1. User Story: Navigate to Explorer Feed**

**As a user**, I want to click an “Explore” tab in the navbar so I can open the Explorer Feed page.

### **Acceptance Criteria**

* A new navbar item labeled **Explore** appears in the main header.
* Clicking **Explore** navigates to `/explore`.
* The Explore tab highlights when the user is on `/explore`.
* Page loads without errors and displays the default Feed + Mini Garage layout.

---

# **2. User Story: View Short-Form Video Feed**

**As a user**, I want to browse vertical short-form videos, swiping/scrolling to move between them.

### **Acceptance Criteria**

* The left 60% of `/explore` displays a vertical video player.
* Videos autoplay on load, muted by default.
* Scrolling down shows the next video; scrolling up shows the previous video.
* When reaching the last video, the feed loops to the first (and vice versa).
* Video metadata (type: lifestyle/inventory) is accessible in component props.

---

# **3. User Story: Interact with Video Controls**

**As a user**, I want simple controls on each video so I can pause, mute, save, and share.

### **Acceptance Criteria**

* Video player includes:

  * Pause/play toggle
  * Mute/unmute toggle
  * Save button (heart icon)
  * Share button (mock functionality acceptable)
* Save button toggles between saved/not saved visually.
* Saved VINs persist in `localStorage`.
* Buttons animate with light hover/tap effects.

---

# **4. User Story: View Mini Garage Recommendations**

**As a user**, I want to see recommended cars beside the videos so I can quickly explore matching inventory.

### **Acceptance Criteria**

* Right 40% of `/explore` shows a Mini Garage panel.
* Panel background is 80% opacity.
* Panel displays **exactly 3 recommended cars** for the current video.
* Each car card includes:

  * Thumbnail (image or short video)
  * Year/Make/Model
  * Price
  * Fit Score badge
  * Save button
  * CTA: “View Details”
* Cards are clickable and interactive.

---

# **5. User Story: Expand Garage Panel**

**As a user**, I want to expand the Garage to full screen to browse recommended vehicles in detail.

### **Acceptance Criteria**

* Mini Garage includes a button labeled **Expand Garage**.
* Clicking it slides the Garage to full width (100%).
* The video feed becomes hidden during full Garage view.
* URL updates to `/explore?garage=open`.
* Transition uses a smooth 200–350ms animation.

---

# **6. User Story: View Full Garage Content**

**As a user**, I want to browse a full list of recommended vehicles, see more details, and view 360° previews.

### **Acceptance Criteria**

Full Garage must include:

* Header with “Recommended for You”
* A **Minimize Garage** button
* A 360° viewer section for the top recommended car:

  * Either drag-to-rotate carousel
  * Or looping 360° video
* Fit Score displayed prominently
* A scrollable list of recommended VINs:

  * Larger car cards
  * Year/Make/Model
  * Price
  * Fit Score
  * Save button
  * “View Details” button
* Clicking a car opens its VDP.

---

# **7. User Story: Minimize Garage**

**As a user**, I want to minimize the Garage and return to watching Explorer videos.

### **Acceptance Criteria**

* Full Garage includes a **Minimize Garage** button.
* Clicking it slides the Garage rightward into the Mini Garage state.
* Video feed reappears on the left at 60% width.
* URL updates to `/explore`.
* Animation mirrors the expand behavior.

---

# **8. User Story: Open Vehicle Detail Pages (VDP)**

**As a user**, I want to open a vehicle’s full detail page when I click on a car.

### **Acceptance Criteria**

* All car cards include a **View Details** CTA.
* Clicking a card navigates to:

  * `/vehicle/[vin]` (mock), **OR**
  * The real CarMax VDP URL if provided.
* The route loads without breaking the feed or garage states.

---

# **9. User Story: Save Cars Across Feed & Garage**

**As a user**, I want to save cars from anywhere in the UI.

### **Acceptance Criteria**

* Any Save button toggles visual state immediately.
* Saves persist in localStorage:

```json
["VIN123", "VIN456"]
```

* Saved cars reload correctly on page refresh.
* Save logic works the same in:

  * Mini Garage
  * Full Garage
  * Video overlay
* Saved state syncs across all components.

---

# **10. User Story: Feed-to-Garage Sync Behavior**

**As a user**, I want the Garage recommendations to update dynamically based on the currently viewed video.

### **Acceptance Criteria**

* When video index changes, Mini Garage loads that video’s 3 recommendations.
* Full Garage also updates recommendations when expanded from a new video.
* No manual refresh required.
* Page should not flicker; content transitions smoothly.

---

# **💡 BONUS (Optional Story for MVP Polish)**

Not required, but highly recommended:

### **User Story: Persist Garage Expanded State in URL**

* Visiting `/explore?garage=open` loads the feed with Garage already expanded.

### Acceptance Criteria:

* URL query state triggers UI state.
* Minimize updates URL back to `/explore`.

---