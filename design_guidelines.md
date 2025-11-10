# Design Guidelines: JOAP Hardware Trading Supplier Management System

## Design Approach: Material Design System
**Rationale:** This is a data-intensive, utility-focused business application requiring efficiency, clarity, and professional presentation. Material Design provides the structured component library and interaction patterns ideal for form-heavy, information-dense interfaces.

---

## Typography System

**Font Family:** 
- Primary: Roboto (via Google Fonts CDN)
- Fallback: system-ui, -apple-system, sans-serif

**Type Scale:**
- Page Headers: text-3xl font-semibold (Forms, Dashboard titles)
- Section Headers: text-xl font-medium (Form sections like "User Information", "Supplier Details")
- Form Labels: text-sm font-medium (All input labels)
- Input Text: text-base (Form inputs, table content)
- Helper Text: text-xs (Placeholders, validation messages)
- Buttons: text-sm font-medium uppercase tracking-wide

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12, 16** consistently
- Form field vertical spacing: space-y-6
- Form section gaps: space-y-8
- Page padding: p-8 or p-12
- Card padding: p-6 or p-8
- Button padding: px-6 py-3

**Container Strategy:**
- Forms: max-w-2xl mx-auto (centered, readable width)
- Dashboard/Tables: max-w-7xl mx-auto (full data visibility)
- Login page: max-w-md mx-auto (focused, compact)

**Grid Patterns:**
- Two-column form layouts: grid grid-cols-1 md:grid-cols-2 gap-6
- Inventory cards: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4

---

## Component Library

### Form Controls (Primary Focus)
**Input Fields:**
- Material Design outlined inputs with floating labels
- Consistent height: h-12
- Border radius: rounded-md
- Full width: w-full
- Error state: red border with error icon and message below field

**Form Structure:**
```
- Form container with elevation shadow (shadow-lg rounded-lg)
- White background card
- Form header with title and optional description
- Grouped sections with subtle dividers (border-t pt-6 mt-6)
- Field arrangement: vertical stacking with 2-column option for related fields
- Action buttons: right-aligned (flex justify-end gap-4)
```

**Dropdowns:** 
- Native select with custom styling or Material-style select
- Height matching text inputs: h-12
- Chevron icon indicator

**Buttons:**
- Primary: Filled with elevation (shadow-md hover:shadow-lg)
- Secondary: Outlined stroke
- Heights: h-12 for form submit, h-10 for secondary actions
- Full width on mobile, auto width on desktop

**Validation Display:**
- Error messages: text-sm text-red-600 mt-1 (directly below invalid field)
- Success indicators: green checkmark icon inline with label
- Required fields: red asterisk next to label

### Navigation
**Top App Bar:**
- Fixed height: h-16
- Contains: Logo/company name (left), primary navigation links (center), user profile/logout (right)
- Shadow: shadow-md

**Sidebar (for Dashboard/Admin views):**
- Fixed width: w-64
- Navigation items with icons (Material Icons)
- Active state: filled background indicator

### Data Display
**Tables (Inventory Lists):**
- Striped rows for readability
- Fixed header on scroll
- Actions column (right-aligned)
- Row height: h-14 minimum
- Compact padding: px-4 py-3

**Cards (Inventory Items, Search Results):**
- Elevation: shadow-md hover:shadow-xl transition
- Rounded: rounded-lg
- Grid layout as specified above
- Content padding: p-6
- Image placeholder area (if applicable): aspect-square or aspect-video

**Search Results:**
- List view with dividers
- Each result: py-4 border-b
- Highlight matching text

---

## Page-Specific Layouts

### Login Page
- Centered card: max-w-md mx-auto mt-20
- Logo/company name at top
- Role selector prominent (larger buttons or tabs)
- Compact form: space-y-4
- Full-width submit button
- Footer link for password recovery

### User Registration Form
- Two-column layout for related fields (firstName/lastName, password/confirmPassword)
- Grouped sections: "Personal Information", "Account Details", "Security"
- Security question dropdown + answer field paired
- Password strength indicator below password field
- Submit button: full-width on mobile, right-aligned on desktop

### Add Inventory Item Form
- Three logical sections: "Item Details", "Supplier Information", "Stock Management"
- Item ID and Name: side-by-side on desktop
- Price and Quantity: numeric inputs with units displayed
- Supplier fields: conditional display (if new supplier, show contact fields)
- Description: textarea, min-h-32
- Submit: "Add Item" primary button + "Cancel" secondary

### Inventory Dashboard
- Top bar: Search component (prominent, w-full md:w-96) + "Add New Item" button (right)
- Filter bar below (optional categories, stock level filters)
- Results grid/table view toggle
- Stock level visual indicators: badges or pills (Low/Medium/High)
- Alert notifications for critical stock: banner at page top

### Search Component
- Material Design search bar with icon
- Auto-complete dropdown for suggestions
- Search button or submit on enter
- Results appear below in card or list format

---

## Interaction Patterns
- Focus states: 2px outline offset-2 (keyboard navigation)
- Loading states: skeleton screens for tables, spinner for form submission
- Form submission: disable button + show loading spinner
- Success confirmation: toast notification top-right or inline success message
- Modal dialogs: overlay with centered card, max-w-lg

---

## Accessibility Compliance
- Every input has `<label>` with `htmlFor` matching input ID
- ARIA labels for icon-only buttons
- Keyboard navigation: logical tab order
- Error messages: aria-live="polite" regions
- Color contrast: WCAG AA minimum (handled by color system later)
- Focus indicators visible on all interactive elements

---

## Images
No hero images required (utility application). Use:
- Company logo: top-left of app bar (h-10)
- Placeholder icons for empty states (Material Icons)
- Product thumbnails in inventory cards (if applicable): 80x80px or aspect-square

---

This design system prioritizes **clarity, efficiency, and data density** appropriate for an internal business tool while maintaining professional polish and accessibility standards.