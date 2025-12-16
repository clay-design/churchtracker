# 🎨 Dashboard Colors & Components - Quick Reference

## 📊 Component Locations & Features

### 1. Financial Chart (Top Left)
**Path**: `frontend/src/components/FinancialChart.tsx`  
**Size**: 8 columns (desktop), full width (mobile)  
**Features**:
- 📈 Area Chart - Trend visualization
- 📊 Bar Chart - Value comparison
- 🔄 Toggle button between views
- 📍 Stats footer (Avg, High, Total)

**Colors Used**:
- Area: Emerald (#10b981) → Transparent
- Bar: Cyan (#06b6d4) → Slate Blue (#0891b2)
- Grid: White/20% opacity

---

### 2. Donut Chart (Top Right)
**Path**: `frontend/src/components/DonutChart.tsx`  
**Size**: 4 columns (desktop), full width (mobile)  
**Features**:
- 🥧 Interactive pie chart
- 📋 Legend with stats
- 🎨 8-color palette
- 📊 Percentage breakdown

**8 Colors Used** (in order):
```
1. #10b981 - Emerald
2. #3b82f6 - Blue
3. #f59e0b - Amber
4. #ef4444 - Red
5. #8b5cf6 - Purple
6. #06b6d4 - Cyan
7. #f97316 - Orange
8. #ec4899 - Pink
```

---

### 3. Heatmap (Full Width Below Charts)
**Path**: `frontend/src/components/Heatmap.tsx`  
**Size**: 12 columns (full width)  
**Features**:
- 🔥 7-day activity grid
- 🎨 Color intensity gradient
- 📊 Stats (Total, Avg, Peak)
- 🖱️ Hover interactions

**Intensity Gradient** (low → high):
```
0%     → White (no data)
1-20%  → Blue #2563eb
20-40% → Cyan #06b6d4
40-60% → Emerald #10b981
60-80% → Yellow #eab308
80%+   → Red #ef4444
```

---

### 4. KPI Cards (Top Row)
**Path**: `frontend/src/components/KpiCard.tsx`  
**Size**: 4 columns each, responsive (4-2-1)  
**Features**:
- 📈 Main metric display
- 📊 Trend indicator (↑/↓)
- 🎨 Gradient text
- ✨ Hover effects

**Colors Used**:
- Positive: Emerald (#10b981)
- Negative: Rose (#f43f5e)
- Accent: Blue (#3b82f6)
- Gradient: Emerald → Cyan → Blue

---

### 5. Transaction Ledger (Bottom Left)
**Path**: `frontend/src/components/TransactionLedger.tsx`  
**Size**: 8 columns (desktop)  
**Features**:
- 📋 Recent transactions
- 📊 Member contributions
- 🎯 Transaction details

---

### 6. AI Insight (Bottom Right)
**Path**: `frontend/src/components/AIInsight.tsx`  
**Size**: 4 columns (desktop)  
**Features**:
- 💡 AI-generated insights
- 📌 Key highlights
- 🎯 Recommendations

---

## 🎨 Global Color Palette

### Primary Colors
```
Emerald    #10b981  ✅ Primary, Success, Positive
Cyan       #06b6d4  ✅ Secondary, Accent, Info
Blue       #3b82f6  ✅ Information, Secondary data
```

### Alert Colors
```
Amber      #f59e0b  ⚠️ Warnings, Percentages
Red        #ef4444  ❌ Errors, Negatives, Alerts
```

### Additional Colors
```
Purple     #8b5cf6  🎨 Alternative data series
Orange     #f97316  🎨 Additional accent
Pink       #ec4899  🎨 Data variety
```

### Neutral Colors
```
Slate 900  #0f172a  ⬛ Dark backgrounds
Slate 800  #1e293b  ⬜ Card backgrounds
White      #ffffff  ⚪ Text on dark
White/60%  rgba...  💬 Secondary text
```

---

## 📐 Responsive Breakpoints

### Mobile First (< 768px)
- KPI Cards: 1 column
- Charts: Full width stacked
- Heatmap: Single row scrollable
- Ledger: Full width

### Tablet (768px - 1024px)
- KPI Cards: 2 columns
- Main Chart: 6 columns
- Secondary: 6 columns
- Heatmap: Full width
- Ledger: 6 columns, 6 columns

### Desktop (> 1024px)
- KPI Cards: 4 columns (1 row)
- Main Chart: 8 columns
- Secondary: 4 columns
- Heatmap: 12 columns
- Ledger: 8 columns, Insight: 4 columns

---

## 🎯 Typography

### Heading Sizes
```
H1 (Page Title):     text-3xl, font-bold, #ffffff
H2 (Section Title):  text-xl, font-bold, #ffffff
H3 (Card Title):     text-sm, font-medium, #ffffff/70
```

### Text Sizes
```
Body Text:           text-sm, #ffffff/80
Small Text:          text-xs, #ffffff/60
Large Numbers:       text-3xl-4xl, gradient
```

### Font Family
```
Primary: Inter (from Tailwind default)
Fallback: ui-sans-serif, system-ui, -apple-system
```

---

## 🔳 Spacing System

### Gaps & Padding
```
Component Gaps:      6px (increased for breathing room)
Internal Padding:    4-6px (cards and containers)
Section Margin:      24px (mt-6)
Border Radius:       8-12px (consistent curves)
```

---

## ✨ Animation Durations

### Hover Effects
```
Button Hover:        300ms
Card Elevation:      300ms
Border Change:       300ms
Opacity Change:      300ms
Scale Change:        300ms
```

### Chart Animations
```
Chart Mount:         800ms
Bar Animation:       800ms
Area Animation:      800ms
Transition:          300-400ms
```

### Loading
```
Pulse Animation:     Infinite 1.5s loop
Fade In:             400ms
Slide Down:          300ms
```

---

## 🖱️ Interactive States

### Hover States
```
Segment Scale:       110% (1.1)
Card Y Position:     -2px translate up
Border:              Opacity increase
Shadow:              Add or enhance
Opacity:             Reduce to 60% (inactive)
```

### Active States
```
Selected Segment:    Full opacity, highlighted
Pressed Button:      Darker background
Active Tab:          Color and border accent
```

### Disabled States
```
Disabled Button:     Opacity 50%
Disabled Field:      Background white/5%
Disabled Text:       Color white/40%
```

---

## 📊 Chart Specific Colors

### Area Chart
```
Gradient Start:    #10b981 (Emerald, 80% opacity)
Gradient End:      #10b981 (Emerald, 5% opacity)
Stroke:            #10b981 (Emerald)
Grid Lines:        #ffffff (White, 5% opacity)
Axis Text:         #ffffff (White, 60% opacity)
```

### Bar Chart
```
Bar Color:         Linear gradient:
                   Start: #06b6d4 (Cyan)
                   End: #0891b2 (Slate Blue)
Radius:            8px (top corners)
Grid Lines:        #ffffff (White, 5% opacity)
Axis Text:         #ffffff (White, 60% opacity)
```

### Pie Chart (8 colors in order)
```
1. #10b981 (Emerald)
2. #3b82f6 (Blue)
3. #f59e0b (Amber)
4. #ef4444 (Red)
5. #8b5cf6 (Purple)
6. #06b6d4 (Cyan)
7. #f97316 (Orange)
8. #ec4899 (Pink)
```

### Heatmap
```
No Data:    rgba(255, 255, 255, 0.1)
Level 1:    #2563eb (Blue)
Level 2:    #06b6d4 (Cyan)
Level 3:    #10b981 (Emerald)
Level 4:    #eab308 (Yellow)
Level 5:    #ef4444 (Red)
```

---

## ♿ Accessibility Standards

### Contrast Ratios (WCAG)
```
Normal Text:       4.5:1 minimum (AA standard)
Large Text:        3:1 minimum (AA standard)
Critical Elements: 7:1 minimum (AAA standard)
```

### Color Independence
✅ Information is never conveyed by color alone  
✅ Patterns or text always reinforce color meaning  
✅ Accessible to colorblind users  

### Keyboard Navigation
✅ All interactive elements keyboard accessible  
✅ Tab order logical and intuitive  
✅ No keyboard traps  

---

## 🎓 Quick Copy-Paste Values

### Tailwind Classes for Components
```
Primary BG:        from-slate-900/50 to-slate-800/30
Card Border:       border-white/10
Card Hover:        hover:border-white/20
Text Primary:      text-white
Text Secondary:    text-white/70
Text Muted:        text-white/60
```

### Common Styles
```
Glass Effect:      backdrop-blur-md bg-white/6
Dark Card:         bg-gradient-to-br from-slate-900/40 to-slate-800/20
Border Color:      border-white/10
Rounded:           rounded-xl (12px)
Shadow:            shadow-2xl
```

---

## 📱 Device-Specific Notes

### Mobile
- Touch targets: 44px minimum
- Text size: 16px minimum (avoid zoom)
- Full-width components
- Stacked layout only
- No sidebars

### Tablet
- Touch targets: 48px preferred
- Comfortable reading width
- 2-column layouts
- Side-by-side charts
- Balanced margins

### Desktop
- Optimal line length: 50-75 characters
- Multi-column layouts
- Advanced spacing
- Larger charts
- More information density

---

**Quick Reference Created**: December 16, 2025  
**For**: Church Contribution Tracker  
**Version**: 1.0

