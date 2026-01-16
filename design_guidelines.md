# Design Guidelines: Car Sales Radar Dashboard

## Design Approach

**Selected Approach:** Design System (Data-focused)
**Primary Reference:** Linear + Notion (for clean data presentation)
**Justification:** This is a utility-focused, information-dense dashboard where clarity, scannability, and efficiency are paramount. Users need to quickly identify trending models and analyze sales metrics.

## Core Design Elements

### Typography
- **Primary Font:** Inter (via Google Fonts CDN)
- **Display/Headers:** Font weight 600-700, sizes: text-3xl (30px) for page titles, text-xl (20px) for section headers
- **Body/Data:** Font weight 400-500, sizes: text-base (16px) for primary content, text-sm (14px) for secondary metrics
- **Numbers/Metrics:** Font weight 600, tabular-nums for alignment
- **Labels:** Font weight 500, text-xs (12px), uppercase tracking-wide for category labels

### Layout System
- **Spacing Primitives:** Use Tailwind units of **2, 4, 6, and 8** (e.g., p-4, gap-6, mt-8, mx-2)
- **Container:** max-w-7xl for main content, px-4 md:px-6 for responsive padding
- **Grid System:** grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for model cards
- **Vertical Rhythm:** py-6 for sections, py-4 for cards, gap-6 between major elements

### Component Library

#### Navigation/Header
- Sticky top bar (h-16) with app title, month selector dropdown, domestic/import toggle
- Breadcrumb showing current filter state
- All controls in single row on desktop, stacked on mobile

#### Model Cards (Primary Component)
- Compact card design with subtle border
- Left section: Model name (text-lg, font-semibold), brand/category (text-sm, muted)
- Right section: Primary sales number (text-2xl, font-bold)
- Metrics row: Three columns showing Δ Sales, Δ Percentage, Rank Change
- Each metric with icon (▲/▼), value, and label
- "View on Danawa" button (subtle, text-sm, with external link icon from Heroicons)

#### Filters Panel
- Horizontal filter bar below header
- Minimum sales slider with live value display
- "Hide new entries" checkbox toggle
- Apply/Reset buttons (text-sm)

#### Data Display Elements
- **Stat Cards:** For summary metrics (total rising models, average increase)
- **Badges:** For rank changes (↑5, ↓2) with directional styling
- **Progress Bars:** For percentage changes visualization
- **Empty States:** Clear messaging when no models match filters

#### Metric Indicators
- Positive changes: Green accent (but no specific color mentioned, just semantic)
- Negative changes: Red accent (semantic only)
- Neutral: Gray/muted
- Use Heroicons for trend arrows (arrow-trending-up, arrow-trending-down)

### Page Structure

**Dashboard Layout:**
1. **Header** (h-16, sticky): Logo/Title, Month Selector, Nation Toggle
2. **Summary Bar** (py-4): Key metrics in stat cards (3-column grid)
3. **Filters** (py-4, border-b): Horizontal filter controls
4. **Results Header** (py-4): Count + Sort options
5. **Model Grid** (py-6): Responsive card grid (20 models, paginated)
6. **Footer** (py-6): Data source attribution, update timestamp, link to methodology

**Responsive Breakpoints:**
- Mobile (base): Single column, stacked filters
- Tablet (md): 2-column grid, horizontal filters
- Desktop (lg): 3-column grid, all controls visible

### Animations
**Minimal, performance-focused only:**
- Smooth dropdown transitions (transition-all duration-200)
- Card hover lift (subtle translate-y)
- Filter panel slide (if collapsible on mobile)
- Loading skeleton for data fetch

### Accessibility
- All interactive elements have visible focus states (ring-2)
- Color is not the only indicator (use icons + text for trends)
- ARIA labels for icon-only buttons
- Semantic HTML (table/grid for data where appropriate)
- Keyboard navigation support for filters and cards

### Key Principles
1. **Density over Whitespace:** Maximize data per viewport for scanning efficiency
2. **Scannable Hierarchy:** Size, weight, and positioning create clear information tiers
3. **Actionable Clarity:** Every metric leads to insight, every button has clear outcome
4. **Performance First:** Fast loads, instant filtering, no layout shift

### Special Considerations
- **Data Attribution:** Footer must clearly show "Data source: Danawa" with timestamp
- **External Links:** All Danawa links open in new tabs with appropriate icons
- **Loading States:** Show skeleton cards during data fetch (same layout as loaded cards)
- **Error Handling:** Clear messages for failed data loads with retry option
- **Mobile Optimization:** Horizontal scroll for metrics if needed, but prefer stacking