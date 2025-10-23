# Resume Builder - Design Guidelines

## Design Approach: Design System-Based

**Selected System:** Material Design with Notion-inspired aesthetics
**Justification:** This utility-focused productivity tool requires clean, professional UI patterns with excellent form design. Material Design provides robust component guidelines while Notion's aesthetic offers modern, minimal polish perfect for resume creation.

**Core Principles:**
- Professional clarity over visual flair
- Efficient two-column workflow (form + preview)
- Minimal distraction to focus on content creation
- Timeless, professional template output

## Color Palette

### Light Mode (Primary)
- **Background:** 0 0% 98% (near white)
- **Surface:** 0 0% 100% (pure white for cards)
- **Primary:** 217 91% 60% (professional blue)
- **Text Primary:** 220 13% 18% (dark charcoal)
- **Text Secondary:** 220 9% 46% (medium gray)
- **Border:** 220 13% 91% (light gray)

### Dark Mode
- **Background:** 222 47% 11% (deep navy)
- **Surface:** 217 33% 17% (elevated navy)
- **Primary:** 217 91% 70% (lighter blue)
- **Text Primary:** 210 40% 98% (near white)
- **Text Secondary:** 217 20% 70% (light gray)
- **Border:** 217 33% 25% (subtle border)

## Typography

**Font Stack:** 
- **Primary:** 'Inter' via Google Fonts (forms, UI)
- **Resume Output:** 'IBM Plex Sans' (professional, readable)

**Hierarchy:**
- Page Title: text-3xl font-bold (30px)
- Section Headers: text-lg font-semibold (18px)
- Form Labels: text-sm font-medium (14px)
- Body Text: text-base (16px)
- Helper Text: text-sm text-secondary (14px)

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Input gaps: gap-4
- Container max-width: max-w-7xl

**Main Layout:**
- Two-column split: 40% form / 60% preview on desktop (lg:)
- Stacked on mobile/tablet (base, md:)
- Sticky preview on scroll (desktop only)
- Fixed header with download button

## Component Library

### Forms & Inputs
- **Text Inputs:** Rounded borders (rounded-md), focus:ring-2 ring-primary, p-3 height
- **Textarea:** min-h-24, auto-resize behavior
- **Labels:** Positioned above inputs, font-medium, text-sm
- **Add Buttons:** Outlined style with + icon, text-primary
- **Remove Buttons:** Ghost/text style with × icon, text-destructive

### Cards & Containers
- **Form Sections:** White/elevated backgrounds, rounded-lg, p-6, shadow-sm
- **Preview Card:** Sticky position, A4 proportions (210:297 ratio), shadow-lg, overflow-auto
- **Section Dividers:** border-b with generous py-6 spacing

### Buttons
- **Primary (Download):** Solid primary color, px-6 py-3, font-medium, fixed top-right
- **Secondary (Add):** Outline style, border-2, hover:bg-primary/10
- **Icon Buttons:** 40px touch target, rounded-full on hover

### Navigation & Header
- **Fixed Header:** w-full, bg-surface/80 backdrop-blur-md, border-b, py-4
- **Layout:** Logo/title left, download button right, z-50

### Icons
- **Library:** Heroicons (outline style via CDN)
- **Usage:** Plus, Trash, Download, ChevronDown
- **Size:** w-5 h-5 standard

### Resume Preview Template
- **Container:** A4 ratio, white background even in dark mode, px-12 py-16
- **Header Section:** Name (text-4xl font-bold), contact info (text-sm with icons)
- **Section Headers:** Uppercase tracking-wide text-sm font-semibold border-b-2 pb-2 mb-4
- **Content:** Clean hierarchical spacing, bullet lists for experience
- **Typography Scale:** Larger for name/titles, consistent body text at 14-15px equivalent

## Form Organization

**Section Order:**
1. Personal Information (name, email, phone, location, LinkedIn/portfolio)
2. Education (degree, school, dates, GPA - optional)
3. Work Experience (title, company, dates, description bullets)
4. Skills (comma-separated or tag-style pills)
5. Projects (title, tech stack, description, link)

**Dynamic Sections:**
- Education: Add/remove multiple entries
- Experience: Add/remove multiple entries with reorder capability
- Projects: Add/remove multiple entries
- Skills: Tag input with easy add/remove

## Interactions & States

**Form Interactions:**
- Auto-save to localStorage (prevent loss)
- Real-time preview updates (debounced 300ms)
- Clear all data confirmation modal
- Example data toggle to populate/clear

**Visual Feedback:**
- Smooth transitions: transition-all duration-200
- Hover states: subtle background changes (hover:bg-primary/5)
- Focus states: ring-2 ring-primary
- Loading state on PDF generation: spinner overlay

## Responsive Behavior

**Breakpoints:**
- Mobile (< 768px): Stacked layout, collapsible preview
- Tablet (768px - 1024px): Stacked with larger preview
- Desktop (> 1024px): Side-by-side with sticky preview

**Mobile Optimizations:**
- Tab navigation: "Edit" / "Preview" toggle
- Larger touch targets (min-44px)
- Simplified form layout with better spacing

## Accessibility

- All inputs have associated labels with htmlFor
- Form validation with clear error messages
- Keyboard navigation support (tab order)
- ARIA labels for icon buttons
- Color contrast ratios meet WCAG AA
- Dark mode with appropriate contrast adjustments

## Images

**No hero images** - This is a utility application focused on immediate functionality. The interface should load instantly with the form ready for input.