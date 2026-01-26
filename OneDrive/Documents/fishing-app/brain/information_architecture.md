# Fishing App - Information Architecture

## Site Map Structure

```
Fishing App
│
├── 🏠 Dashboard (Home)
│   ├── Conditions Widget
│   ├── Solunar Calendar
│   ├── Recent Catches Preview
│   └── Quick Actions
│
├── 📍 Spots
│   ├── Map View
│   ├── List View
│   ├── Spot Detail
│   │   ├── Photos
│   │   ├── Catches at this Spot
│   │   ├── Reviews
│   │   └── Directions
│   └── Add New Spot
│
├── 📖 Logbook
│   ├── Timeline View
│   ├── Calendar View
│   ├── Catch Detail
│   │   ├── Photo Gallery
│   │   ├── Conditions
│   │   └── Edit/Delete
│   └── Analytics Dashboard
│       ├── Species Breakdown
│       ├── Success Patterns
│       └── Best Times/Conditions
│
├── 🎣 Tackle Box
│   ├── Tackle Inventory
│   ├── Tackle Detail
│   │   ├── Success Rate
│   │   └── Usage History
│   └── Add New Tackle
│
└── ⚙️ Settings
    ├── Profile
    ├── Units (Imperial/Metric)
    ├── Privacy
    ├── Data Export
    └── About
```

---

## Navigation Hierarchy

### Primary Navigation (Bottom Tab Bar)
1. **Dashboard** - Home view with conditions and quick access
2. **Spots** - Map and saved locations
3. **Add Catch** - Center FAB (Floating Action Button)
4. **Logbook** - History and analytics
5. **Tackle** - Tackle box inventory

### Secondary Navigation
- **Top Bar:** Page title, search (contextual), filter/sort
- **FAB:** Primary action (Add Catch, Add Spot, Add Tackle)
- **Contextual:** Swipe gestures, long-press actions

### Utility Navigation (Settings Menu)
- Profile
- Settings
- Help/Tutorial
- Export Data
- About/Legal

---

## Screen Inventory & Wireframe Specifications

### 1. Dashboard Screen
**Purpose:** Quick overview of conditions and recent activity

**Layout:**
```
┌─────────────────────────────┐
│ ☰  Dashboard          🔔 ⚙️ │
├─────────────────────────────┤
│                             │
│  🌤️ Fishing Conditions      │
│  ┌─────────────────────┐   │
│  │ Score: 8/10  🟢     │   │
│  │ Temp: 72°F          │   │
│  │ Wind: 5mph NE       │   │
│  │ Pressure: Rising ↗  │   │
│  └─────────────────────┘   │
│                             │
│  🌙 Solunar Forecast        │
│  ┌─────────────────────┐   │
│  │ Major: 6:30 AM      │   │
│  │ Minor: 12:45 PM     │   │
│  │ Moon: 🌓 Waxing     │   │
│  └─────────────────────┘   │
│                             │
│  📸 Recent Catches          │
│  ┌───┐ ┌───┐ ┌───┐        │
│  │ 🐟│ │ 🐟│ │ 🐟│  →     │
│  └───┘ └───┘ └───┘        │
│                             │
└─────────────────────────────┘
│  🏠  📍  ➕  📖  🎣       │
└─────────────────────────────┘
```

**Components:**
- Conditions Card (glassmorphic)
- Solunar Calendar Widget
- Recent Catches Carousel
- Quick Action Buttons

---

### 2. Add Catch Screen (Modal/Full Screen)
**Purpose:** Fast catch logging with minimal friction

**Layout:**
```
┌─────────────────────────────┐
│ ✕  Log Catch          ✓     │
├─────────────────────────────┤
│                             │
│  ┌─────────────────────┐   │
│  │                     │   │
│  │    📷 TAP TO        │   │
│  │    ADD PHOTO        │   │
│  │                     │   │
│  └─────────────────────┘   │
│                             │
│  Species: [Largemouth Bass ▼]│
│                             │
│  Size:  [15.5] inches       │
│  Weight: [3.2] lbs          │
│                             │
│  📍 Location (auto)         │
│  [Lake Travis - North Shore]│
│                             │
│  🎣 Bait/Lure               │
│  [Spinnerbait - White ▼]   │
│                             │
│  🌤️ Conditions (auto)       │
│  [72°F, Partly Cloudy]      │
│                             │
│  📝 Notes (optional)        │
│  [                    ]     │
│                             │
│  ┌─────────────────────┐   │
│  │   SAVE CATCH        │   │
│  └─────────────────────┘   │
└─────────────────────────────┘
```

**Features:**
- Photo capture with preview
- Smart species search/autocomplete
- Auto-filled location and weather
- Quick tackle selection
- Optional notes field

---

### 3. Spots Map Screen
**Purpose:** Discover and navigate to fishing spots

**Layout:**
```
┌─────────────────────────────┐
│ 🔍 Search spots...    📋 ⚙️ │
├─────────────────────────────┤
│                             │
│         🗺️                  │
│      📍  📍                 │
│   📍        📍              │
│        📍      📍           │
│    📍              📍       │
│           📍                │
│                             │
│  ┌─────────────────────┐   │
│  │ 🎣 Lake Travis      │   │
│  │ ⭐⭐⭐⭐ (4.2)        │   │
│  │ 2.3 mi away    →    │   │
│  └─────────────────────┘   │
│                             │
│              [➕ Add Spot]  │
└─────────────────────────────┘
│  🏠  📍  ➕  📖  🎣       │
└─────────────────────────────┘
```

**Components:**
- Interactive map (Mapbox/Leaflet)
- Spot markers (clustered)
- Bottom sheet with spot preview
- Filter/search bar
- Add spot FAB

---

### 4. Logbook Screen
**Purpose:** View catch history and analytics

**Layout:**
```
┌─────────────────────────────┐
│ Logbook          📊 🔍 ⚙️   │
├─────────────────────────────┤
│ [Timeline] [Calendar] [Stats]│
├─────────────────────────────┤
│                             │
│  Today                      │
│  ┌─────────────────────┐   │
│  │ 🐟 Largemouth Bass  │   │
│  │ 15.5" • 3.2 lbs     │   │
│  │ 📍 Lake Travis      │   │
│  │ 🕐 8:30 AM          │   │
│  └─────────────────────┘   │
│                             │
│  Yesterday                  │
│  ┌─────────────────────┐   │
│  │ 🐟 Rainbow Trout    │   │
│  │ 12" • 1.5 lbs       │   │
│  │ 📍 Colorado River   │   │
│  │ 🕐 6:15 AM          │   │
│  └─────────────────────┘   │
│                             │
│  Jan 24                     │
│  ┌─────────────────────┐   │
│  │ 🐟 Catfish          │   │
│  │ 18" • 5.1 lbs       │   │
│  └─────────────────────┘   │
└─────────────────────────────┘
│  🏠  📍  ➕  📖  🎣       │
└─────────────────────────────┘
```

**Views:**
- Timeline (chronological)
- Calendar (date-based)
- Stats (analytics dashboard)

---

### 5. Analytics Dashboard
**Purpose:** Visualize fishing patterns and success

**Layout:**
```
┌─────────────────────────────┐
│ ← Analytics                 │
├─────────────────────────────┤
│                             │
│  Total Catches: 47          │
│  This Month: 12             │
│                             │
│  📊 Species Breakdown       │
│  ┌─────────────────────┐   │
│  │ ████████ Bass (18)  │   │
│  │ ██████ Trout (12)   │   │
│  │ ████ Catfish (8)    │   │
│  └─────────────────────┘   │
│                             │
│  🕐 Best Times              │
│  ┌─────────────────────┐   │
│  │ Morning: 65%        │   │
│  │ Evening: 25%        │   │
│  │ Afternoon: 10%      │   │
│  └─────────────────────┘   │
│                             │
│  🌤️ Best Conditions         │
│  ┌─────────────────────┐   │
│  │ Partly Cloudy       │   │
│  │ 68-75°F             │   │
│  │ Rising Pressure     │   │
│  └─────────────────────┘   │
│                             │
│  📍 Top Spots               │
│  1. Lake Travis (15)        │
│  2. Colorado River (9)      │
│  3. Lady Bird Lake (7)      │
└─────────────────────────────┘
```

**Charts:**
- Species pie/bar chart
- Time of day distribution
- Monthly trends
- Success rate by conditions

---

### 6. Tackle Box Screen
**Purpose:** Manage tackle inventory and track effectiveness

**Layout:**
```
┌─────────────────────────────┐
│ Tackle Box       🔍 ➕ ⚙️   │
├─────────────────────────────┤
│ [All] [Lures] [Baits] [Rigs]│
├─────────────────────────────┤
│                             │
│  ┌───────────────────────┐ │
│  │ 🎣 White Spinnerbait │ │
│  │ Success: 12 catches  │ │
│  │ ⭐⭐⭐⭐⭐            │ │
│  └───────────────────────┘ │
│                             │
│  ┌───────────────────────┐ │
│  │ 🪱 Nightcrawlers     │ │
│  │ Success: 8 catches   │ │
│  │ ⭐⭐⭐⭐              │ │
│  └───────────────────────┘ │
│                             │
│  ┌───────────────────────┐ │
│  │ 🎣 Crankbait - Red   │ │
│  │ Success: 5 catches   │ │
│  │ ⭐⭐⭐                │ │
│  └───────────────────────┘ │
│                             │
└─────────────────────────────┘
│  🏠  📍  ➕  📖  🎣       │
└─────────────────────────────┘
```

**Features:**
- Tackle categories
- Success rate tracking
- Photo and notes per item
- Shopping list mode

---

### 7. Spot Detail Screen
**Purpose:** Detailed information about a fishing spot

**Layout:**
```
┌─────────────────────────────┐
│ ← Lake Travis - North Shore │
├─────────────────────────────┤
│  ┌─────────────────────┐   │
│  │                     │   │
│  │    [Photo Gallery]  │   │
│  │                     │   │
│  └─────────────────────┘   │
│                             │
│  ⭐⭐⭐⭐ 4.2 (18 reviews)   │
│  📍 2.3 miles away          │
│  🚗 Get Directions          │
│                             │
│  About                      │
│  Shore access, parking      │
│  available. Best for bass   │
│  and catfish.               │
│                             │
│  🐟 Common Species          │
│  • Largemouth Bass          │
│  • Catfish                  │
│  • Sunfish                  │
│                             │
│  📸 Recent Catches (8)      │
│  ┌───┐ ┌───┐ ┌───┐        │
│  │ 🐟│ │ 🐟│ │ 🐟│  →     │
│  └───┘ └───┘ └───┘        │
│                             │
│  ┌─────────────────────┐   │
│  │  SAVE TO FAVORITES  │   │
│  └─────────────────────┘   │
└─────────────────────────────┘
```

**Sections:**
- Photo gallery
- Rating and reviews
- Distance and directions
- Description
- Species list
- Recent catches at spot

---

### 8. Settings Screen
**Purpose:** App configuration and user preferences

**Layout:**
```
┌─────────────────────────────┐
│ ← Settings                  │
├─────────────────────────────┤
│                             │
│  Profile                    │
│  ┌─────────────────────┐   │
│  │ 👤 John Angler      │   │
│  │ Edit Profile    →   │   │
│  └─────────────────────┘   │
│                             │
│  Preferences                │
│  • Units (Imperial/Metric) →│
│  • Default Species List  → │
│  • Auto-location         ✓ │
│  • Auto-weather          ✓ │
│                             │
│  Data & Privacy             │
│  • Export Data           → │
│  • Backup & Sync         → │
│  • Clear Cache           → │
│                             │
│  About                      │
│  • Version 1.0.0            │
│  • Privacy Policy        → │
│  • Terms of Service      → │
│  • Help & Tutorial       → │
│                             │
└─────────────────────────────┘
```

---

## Component Library

### Core Components

#### 1. Cards
- **Catch Card:** Photo, species, size, location, time
- **Spot Card:** Name, rating, distance, preview image
- **Condition Card:** Weather, solunar, fishing score
- **Tackle Card:** Name, type, success rate

#### 2. Forms
- **Species Selector:** Searchable dropdown with icons
- **Size Input:** Number input with unit toggle
- **Location Picker:** Map-based or auto-detect
- **Photo Uploader:** Camera or gallery

#### 3. Navigation
- **Bottom Tab Bar:** 5 primary tabs with icons
- **FAB:** Floating action button for primary actions
- **Top Bar:** Title, search, filter, settings

#### 4. Data Visualization
- **Bar Charts:** Species breakdown, time distribution
- **Line Graphs:** Trends over time
- **Pie Charts:** Percentage breakdowns
- **Stat Cards:** Key metrics with icons

#### 5. Interactive
- **Map:** Interactive with markers and clustering
- **Calendar:** Date picker and timeline view
- **Image Gallery:** Swipeable photo carousel
- **Rating Stars:** 5-star rating display

---

## Data Flow Diagrams

### Add Catch Flow
```
User Action → Camera → Photo Capture
                ↓
          AI Species ID → Species Selection
                ↓
          GPS Service → Location Auto-fill
                ↓
        Weather API → Conditions Auto-fill
                ↓
          User Input → Size, Bait, Notes
                ↓
          IndexedDB → Save Locally
                ↓
          Update UI → Logbook & Dashboard
```

### View Conditions Flow
```
User Opens App → Dashboard Load
                     ↓
              GPS Location → Lat/Lng
                     ↓
              Weather API → Current Conditions
                     ↓
              Solunar Calc → Feeding Times
                     ↓
              Display → Conditions Widget
```

---

## Accessibility Considerations

- **Color Contrast:** WCAG AA compliance (4.5:1 minimum)
- **Font Sizes:** Minimum 16px, scalable
- **Touch Targets:** Minimum 44x44px
- **Screen Readers:** Semantic HTML, ARIA labels
- **Keyboard Navigation:** Full keyboard support
- **Focus Indicators:** Clear visual focus states

---

## Responsive Design Strategy

### Breakpoints
- **Mobile:** 320px - 768px (primary)
- **Tablet:** 769px - 1024px (enhanced layout)
- **Desktop:** 1025px+ (multi-column)

### Mobile-First Approach
1. Design for mobile (320px)
2. Enhance for tablet (768px+)
3. Optimize for desktop (1024px+)

---

## Next Steps

1. ✅ Review information architecture
2. Create high-fidelity mockups (optional)
3. Define technical implementation plan
4. Begin development
