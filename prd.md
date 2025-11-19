# **📄 Explorer Feed — MVP Product Requirements Document (PRD)**

**Version:** MVP 1.0
**Scope:** Desktop Web Only
**Tech:** Next.js + TailwindCSS
**Goal:** Deliver a fully functional prototype that implements all core Explorer Feed flows in a single day.

---

# **1. Product Overview**

Explorer Feed introduces a short-form, swipeable, TikTok/YouTube-Shorts-style discovery experience to CarMax.com.
The MVP includes:

* A new **Explore** route `/explore`
* A **vertical video feed** (AI/lifestyle and VIN-based videos)
* A **Garage panel** that shows **recommended vehicles**
* A **Garage expand/minimize panel system**
* Connections from Feed → Garage → VDP (VDP mocked or linked externally)

This MVP focuses entirely on **front-end experience**, fake/mock API responses, and functional UI interactions.

---

# **2. Core Experience Architecture**

The Explorer Feed MVP includes **three UI states**:

### **1. Explore Feed (Default State)**

* Left 60% of screen = vertical video
* Right 40% = Mini Garage panel (peak into recommended cars)

### **2. Full Garage**

* Garage expands to take 100% width
* Contains 360° car content, fit scores, and recommended VIN listings

### **3. Vehicle Details Page**

* Uses existing CarMax VDP URL or a mock placeholder

Users transition freely between:

```
Explore Feed <—> Garage (mini/full) —> VDP
```

All three states must be implemented exactly, even using mock data.

---

# **3. Detailed Functional Requirements**

## **3.1 Global Navigation**

* Add a top-nav button labeled **Explore**
* Clicking opens `/explore`
* Must highlight when active
* Matches CarMax visual style (Tailwind theme)

---

# **4. Explore Feed Requirements (Primary UI)**

## **4.1 Layout**

```
-------------------------------------------
|           |                             |
|           |      Mini Garage            |
|  Video    |      (40% width)            |
|  Feed     |      3 Recommended Cars     |
|  60%      |                             |
|           |                             |
-------------------------------------------
```

### **Left 60%: Vertical Short-Form Video**

Requirements:

* 9:16 aspect ratio
* Centered vertically
* Autoplay with muted audio
* Loop on pause
* Scroll/swipe (wheel → next video)
* Video types:

  * AI lifestyle clips (no VIN)
  * Inventory videos tied to real/mocked VINs

### **Video Controls**

* Mute/unmute
* Pause/play
* Share button
* Save button (heart icon)

  * Adds to “Saved Cars” list (NOT Garage)

### **Scrolling Behavior**

* Mouse wheel = advance to next or previous video
* Keyboard up/down = same behavior
* Touchpad swipes = scroll behavior

---

## **4.2 Mini Garage Panel (Right 40%)**

### **Content**

Panel displays **exactly 3 recommended cars**, each containing:

1. Thumbnail image or short video preview
2. Year, Make, Model
3. Price
4. Fit Score badge (e.g.: `Fit Score: 87%`)
5. Save (heart icon)
6. CTA: **Expand Garage** button
7. CTA: **View Details** → VDP

### **Opacity Requirement**

* Background of the panel must be 80% opacity.
* Car cards themselves may be full opacity OR slightly translucent.

### **Behavior**

* Click a car → opens VDP in new tab OR internal route
* Clicking **Expand Garage** → Full Garage state

### **Scrolling**

* The mini-Garage does **not** scroll
* Always shows exactly 3 cars

---

# **5. Full Garage Requirements**

When “Expand Garage” is clicked:

### **5.1 Layout**

Garage becomes **full-screen width**:

```
-------------------------------------------
|                                         |
|           Full Garage UI                |
|_________________________________________|
```

### **5.2 Components**

The full Garage includes:

#### **A. Header**

* Title: “Recommended for You”
* Button: **Minimize Garage** (returns to mini Garage + Explore feed)
* Optional filters (MVP optional):

  * Best Match
  * Price: Low → High
  * Price: High → Low

#### **B. 360° Viewer Section (Required)**

For the **top recommended car**, display:

* 360° Exterior view (mocked with carousel or looping video)
* 360° Interior view (mocked same way)
* Should rotate on drag OR autoplay slowly

#### **C. Fit Score Section**

Displayed to the right or under the 360° viewer:

* Fit Score (e.g., 87%)
* Simple color-dot indicator (optional)
* 1-line explanation: “Based on your browsing behavior”

#### **D. Vehicle List Section**

A vertical scrollable list of recommended cars:
For each car:

* Hero image or short video preview
* Year Make Model
* Price
* Fit Score
* Save button
* “View Details” CTA

### **5.3 Minimize Garage Behavior**

* Clicking “Minimize” slides the Garage panel rightward and restores:

  * 60% video feed
  * 40% mini Garage

---

# **6. Vehicle Details Page (VDP) Requirements**

MVP requirement:

* When clicking a VIN card → navigate to:

```
/vehicle/[vin]
```

OR

Open the real CarMax VDP for that VIN in a new tab:

```
https://www.carmax.com/car/[vin]
```

MVP fallback:

* Mock VDP route with placeholder text, image carousel, and price.

The MVP **does NOT change the VDP**.

---

# **7. Save System Requirements**

### **7.1 Save Button Logic**

* Save button = heart icon
* Clicking toggles saved state
* Must persist in memory (localstorage or in-memory signal)
* Saved cars list is separate from Garage

### **7.2 Saved Cars Storage**

For MVP:

* Store saved VINs in `localStorage.savedCars`
* Format:

```json
["VIN1", "VIN2", "VIN3"]
```

### **7.3 Save Button UI**

* Hollow heart (not saved)
* Solid heart (saved)
* Quick fade animation

---

# **8. Feed Recommendation Requirements (Mock for MVP)**

### MVP Behavior:

Every video should have a mock recommendation array:

```js
[
  { vin: "123", fitScore: 0.88, ... },
  { vin: "456", fitScore: 0.74, ... },
  { vin: "789", fitScore: 0.90, ... }
]
```

### **Sources of Recommendations (MVP rules)**

* Hardcoded static data
* No server personalization needed

---

# **9. Video Feed Requirements (Mock for MVP)**

### Minimum for MVP:

* At least 6 videos:

  * 3 lifestyle videos
  * 3 inventory videos
* Pre-coded metadata:

  * `id`
  * `type: lifestyle | inventory`
  * `videoUrl`
  * For inventory videos: `vin`

### Feed must:

* Loop after last video
* Advance backwards from video 0 to last

---

# **10. Animations (Required)**

### **Garage Expand Animation**

* Slide from right to left
* Duration: 250–350ms
* Ease-out

### **Garage Minimize Animation**

* Slide from left to right
* Return to 40% width layout

### **Video Transition**

* Fade/slide transition when going to next video

Animations can be simple CSS transitions.

---

# **11. URL Routing Requirements**

### `/explore`

Default Explore Feed page:

* Video feed + mini garage

### `/explore?garage=open`

Full Garage state:

* Should load Garage expanded automatically

### `/vehicle/[vin]`

Mocked or real VDP

---

# **12. Mock Data Requirements**

You must include mock JSON files for:

### **12.1 Videos**

`/data/videos.json`

* includes lifestyle + inventory videos

### **12.2 Vehicles**

`/data/vehicles.json`

* Includes:

  * VIN
  * Year/Make/Model
  * Price
  * Mileage
  * Image URLs
  * 360 exterior URLs
  * 360 interior URLs
  * Fit Score

---

# **13. Component Requirements (Explicit)**

### **13.1 `<ExplorePage />`**

* Loads feed + mini garage

### **13.2 `<VideoFeed />`**

* Handles playing, switching videos

### **13.3 `<MiniGarage />`**

* Shows 3 cars + Expand button

### **13.4 `<FullGarage />`**

* Full expanded experience

### **13.5 `<CarCard />`**

* Reusable for mini + full garage

### **13.6 `<FitScoreBadge />`**

### **13.7 `<SaveButton />`**

### **13.8 `<VideoPlayer />`**

---

# **14. State Management Requirements**

MVP state stored client-side using:

* React Context
* OR zustand
* OR simple component-level state

### Must track:

* Current video index
* Garage expanded vs minimized
* Saved cars
* Mock personalization preferences (optional)

---

# **15. Error Handling Requirements**

If videos cannot load:

* Show a static fallback image

If vehicle data missing:

* Hide Fit Score
* Hide 360 content
* Show “Details unavailable”

---

# **16. Styling Requirements (Tailwind)**

### **Color Theme**

* Use CarMax blues + your Explorer Feed accent green:

  * #1FBF97 or equivalent

### **90% white/light background**

* Garage background slightly tinted

### **Opacity Requirements**

* Mini garage: background `opacity-80`

### **Buttons**

* Rounded-md
* Hover shadows
* Tailwind transitions

---

# **17. What Is Explicitly Out-of-Scope for MVP**

❌ No backend
❌ No real Fit Score algorithm
❌ No user authentication
❌ No real inventory API
❌ No real personalization model
❌ No customer messaging or commenting
❌ No native mobile responsiveness (desktop only MVP)

---

# **18. Acceptance Criteria (Must-Have for MVP Delivery)**

### ✔ `/explore` loads

### ✔ Vertical short-form video feed works

### ✔ Mini Garage shows 3 recommended cars

### ✔ Expand Garage works

### ✔ Minimize Garage returns to 40% layout

### ✔ Car cards show required metadata

### ✔ Save button persists locally

### ✔ View Details → opens VDP (mock or real)

### ✔ All transitions are animated

### ✔ Works across Chrome, Safari, Edge

