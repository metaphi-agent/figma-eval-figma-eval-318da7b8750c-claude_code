# Visual Analysis - MORENT Car Rental Website

## Overview
MORENT is a modern car rental platform with a clean, professional design featuring a light color scheme with blue accents. The design includes 5 main pages (Home, Category, Detail, Payment, Admin) in both desktop (1440px) and mobile (375px) versions.

## Layout Structure

### Header/Navigation
- **Logo**: "MORENT" in blue (#3563E9)
- **Search bar**: Centered with icon, light gray background
- **Action icons**: Heart (favorites), Notification (with red badge), Settings, Profile (circular avatar)
- **Layout**: Horizontal auto-layout with space-between alignment
- **Background**: White with subtle border

### Hero Section (Home Page)
- **Two promotional cards** side by side
- **Card 1** (Light blue #54A6FF): "The Best Platform for Car Rental"
- **Card 2** (Primary blue #3563E9): "Easy way to rent a car at a low price"
- **Each card contains**: Heading, description text, "Rental Car" button, car image
- **Border radius**: 10px
- **Padding**: 24px

### Pick-Up / Drop-Off Section
- **Two white cards** with form fields
- **Radio buttons**: "Pick - Up" and "Drop - Off" with blue dots
- **Three dropdowns**: Locations, Date, Time
- **Swap button**: Circular blue button between cards with swap icon, has shadow
- **Layout**: Horizontal with gap, centered on page

### Car Card (Grid Item)
- **Container**: White background, rounded corners (10px), padding 24px
- **Header**: Car name (bold, 20px) + Heart icon (top-right, red when favorited)
- **Subtitle**: Car type/category (gray, 14px)
- **Car image**: Centered, with decent white space
- **Specs row**: Icons + text for:
  - Fuel capacity (gas station icon + "70L")
  - Transmission (manual icon + "Manual")
  - Capacity (people icon + "4 People")
  - All icons and text in light gray (#90A3BF)
- **Price row**:
  - Price (bold, 20px, black) + "/day" (gray)
  - Strikethrough original price if discounted (gray, 14px)
  - "Rent Now" button (blue, white text)
- **Layout**: Vertical auto-layout with consistent spacing

### Sidebar (Category Page)
- **Background**: White
- **Sections**: TYPE, CAPACITY, PRICE
- **Checkboxes**: Blue when selected
- **Count badges**: Gray text showing number of items "(10)"
- **Price slider**: Blue track with blue handle
- **Padding**: 32px
- **Border radius**: 10px

### Footer
- **Background**: White
- **Layout**:
  - Logo + tagline on left
  - Three columns: About, Community, Socials
  - Bottom row: Copyright + Links (Privacy & Policy, Terms & Condition)
- **Text colors**: Dark for headings, gray for links
- **Padding**: 80px vertical, 60px horizontal

## Visual Hierarchy

### Typography Scale
1. **Headings (H1)**: 32px, Bold, #1A202C
2. **Headings (H2)**: 20px, Bold, #1A202C
3. **Body Large**: 16px, Semibold, #1A202C
4. **Body Regular**: 16px, Medium, #596780
5. **Body Small**: 14px, Medium, #596780
6. **Caption**: 12px, Medium, #90A3BF

### Color Usage
- **Primary Blue (#3563E9)**: CTAs, buttons, active states, links
- **Light Blue (#54A6FF)**: Secondary highlights, info elements
- **Dark (#1A202C)**: Primary text, headings
- **Medium Gray (#596780)**: Secondary text
- **Light Gray (#90A3BF)**: Tertiary text, icons, borders
- **Background (#F6F7F9)**: Page background
- **White (#FFFFFF)**: Cards, inputs, modals
- **Red (#ED3F3F)**: Favorites, errors
- **Success (#00D67E)**: Success states

## Spacing Patterns
- **Page margins**: 60px (desktop), 24px (mobile)
- **Card padding**: 24px
- **Section gaps**: 32px
- **Element spacing**: 8px, 12px, 16px, 20px, 24px
- **Button padding**: 20px horizontal, 10-12px vertical
- **Grid gaps**: 32px (desktop), 16px (mobile)

## Interactive Elements

### Buttons
- **Primary**: Blue background (#3563E9), white text, 4px border-radius
- **Hover**: Darker blue (#2952CC)
- **Active**: Even darker, slight scale down
- **Disabled**: Gray background, gray text

### Heart Icon (Favorite)
- **Default**: Outline, gray stroke
- **Active**: Filled red (#ED3F3F)
- **Hover**: Scale up slightly

### Dropdown/Select
- **Default**: White background, gray border, arrow icon
- **Focused**: Blue border
- **Hover**: Light gray background

### Cards
- **Default**: White background, subtle shadow
- **Hover**: Slightly elevated shadow, scale up 1.02x

### Links
- **Default**: Blue (#3563E9)
- **Hover**: Underline
- **Visited**: Same as default

## Responsive Behavior

### Desktop (1440px)
- **Car grid**: 4 columns
- **Sidebar**: Fixed width (360px), left side
- **Hero cards**: 2 columns
- **Pick-up/Drop-off**: Side by side

### Mobile (375px)
- **Car grid**: 1 column
- **Sidebar**: Collapsible/modal
- **Hero cards**: Stacked vertically
- **Pick-up/Drop-off**: Stacked vertically
- **Padding reduced**: 16-24px

## Key Design Patterns

1. **Consistent card style**: All content cards use same white background, rounded corners, shadow
2. **Icon + text pattern**: Specs consistently shown with icon + value
3. **Section headers**: Title on left, "View All" link on right
4. **Form sections**: Grouped with radio button header + fields below
5. **Grid layouts**: Consistent gaps and alignment
6. **Hover effects**: Subtle animations on interactive elements

## Brand Guidelines
- **Font**: Plus Jakarta Sans (Modern, friendly, professional)
- **Primary brand color**: #3563E9 (Trustworthy blue)
- **Tone**: Clean, minimal, user-friendly
- **Imagery**: Realistic car photos on white/transparent backgrounds
- **Icons**: Outline style, consistent stroke width
