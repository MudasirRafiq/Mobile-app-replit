# Healthcare Hiring Platform - Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from modern healthcare platforms (Doximity, ZocDoc) and mobile-first job platforms (LinkedIn Jobs, Indeed mobile), combined with the professional blue aesthetic established in the provided implementation.

## Typography System

**Font Family**: System font stack for optimal mobile performance
```
Primary: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
```

**Type Scale**:
- Hero/Display: 24px, bold (800 weight)
- Page Titles: 20px, semibold (600 weight)
- Section Headers: 16-18px, semibold (600 weight)
- Body Text: 14px, regular (400 weight)
- Labels/Captions: 13px, medium (500 weight)
- Small Text/Tabs: 11-12px, regular

## Layout & Spacing

**Spacing Units**: Tailwind-inspired scale using multiples of 4px
- Primary rhythm: 8px, 12px, 16px, 20px, 24px
- Component padding: 16-20px
- Section gaps: 12-16px
- Inline elements: 8px

**Mobile Container**: 375px width (iPhone SE/12/13 Pro standard), 812px height
- Content padding: 12px horizontal
- Safe areas respected for notched devices

## Component Architecture

### Navigation System
**Top Bar** (48px height):
- Blue gradient background (#0d5ba6 to #063b6f)
- White text with semibold title
- Right-aligned avatar circle (28px) and icon buttons
- Sticky positioning on scroll

**Bottom Tab Bar** (60px height):
- Four primary tabs: Home, Jobs, Applications, Profile
- Icon (16px) above label (11px)
- Active state: Blue accent (#0d5ba6), inactive: Gray (#6b7280)
- White background with top border

### Card System
**Base Card**:
- White background, 16px padding
- 16px border radius
- Subtle shadow: 0 2px 5px rgba(15, 23, 42, 0.04)
- 1px border #e5e7eb
- 12px vertical spacing between cards

**Hero Card**:
- Gradient background (135deg, #0d5ba6 to #063b6f)
- White text, 20px padding
- 16px border radius
- No shadow (gradient provides depth)
- Includes CTA buttons in flexible row

**Grid Cards** (2-column layout):
- 12px gap between cards
- Equal height items
- Responsive to content

### Form Elements
**Input Fields**:
- Full width, 10-12px padding
- 10px border radius (softer than cards)
- Border: 1px #d1d5db default, #0d5ba6 focus
- Focus shadow: 0 0 0 1px rgba(37, 99, 235, 0.3)
- Label above: 13px, gray (#4b5563), 4px bottom margin

**Buttons**:
- Primary: Blue (#0d5ba6), white text, full rounded (9999px)
- Outline: White bg, blue border and text
- Link: Transparent bg, blue text, smaller size
- Padding: 10px vertical, 18px horizontal
- Font: 14px, semibold (600 weight)

### Wizard/Multi-Step Forms
**Step Indicators**:
- Pills: 4px vertical, 10px horizontal padding
- Light blue background (#e5f0ff)
- 12px text size
- Display as "Step X of Y"

**Footer Actions**:
- Space-between layout
- Back/Cancel on left, Next/Submit on right
- 16px top margin from content

## Visual Hierarchy

**Color Roles**:
- Primary Action: #0d5ba6 (medical blue)
- Primary Dark: #063b6f (depth/gradients)
- Accent/Avatar: #f97316 (orange - warmth contrast)
- Background: #f5f7fa (light gray-blue)
- Card Surface: #ffffff
- Border: #e5e7eb
- Text Primary: #0f172a
- Text Secondary: #4b5563
- Text Muted: #6b7280

**Shadows**:
- Phone shell: 0 20px 40px rgba(15, 23, 42, 0.35)
- Cards: 0 2px 5px rgba(15, 23, 42, 0.04)
- No heavy shadows (maintain medical cleanliness)

## Screen Patterns

### Splash Screen
- Full gradient background (180deg, blue to dark blue)
- Centered logo and tagline
- 24px gap between elements
- White text throughout

### Dashboard/Home
- Hero card at top (featured jobs or quick actions)
- 2-column grid for stats or categories
- Vertical card list for job listings
- Bottom tab navigation always visible

### Application Flow
- Step indicator at top
- Section titles (14px, semibold)
- Form fields with labels
- Wizard footer with progress and navigation

## Images

**Avatar/Profile Images**:
- Circular, 28px in top bar, larger (48-64px) in profile
- Default to colored circle with initials
- Orange background (#f97316) for contrast

**Job/Company Logos**:
- 48x48px squares or circles
- Positioned top-left of job cards
- Placeholder: Gray background with company initial

**Hero Backgrounds** (if applicable):
- Use healthcare imagery: medical professionals, modern facilities
- Apply gradient overlay (rgba(13, 91, 166, 0.85)) for text legibility
- Ensure white text remains readable

## Interaction Patterns

**Scrolling**:
- Smooth scroll behavior
- Top bar remains fixed
- Bottom tabs always visible
- Content scrolls in between

**Taps/Clicks**:
- Minimum touch target: 44x44px
- Visual feedback on all interactive elements
- No complex animations (maintain medical professionalism)

**Loading States**:
- Simple fade-ins for content
- Blue spinner for async operations
- Skeleton screens for card placeholders

## Accessibility

- High contrast text (WCAG AA minimum)
- Touch targets 44px minimum
- Focus indicators on all interactive elements
- Semantic HTML structure
- Screen reader friendly labels