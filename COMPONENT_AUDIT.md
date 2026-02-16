# Component & Interaction Audit

## Component Inventory

### Core UI Components

#### Button
**Variants:**
- Primary (Blue background, white text)
- Secondary (White background, blue text)
- Text (No background, blue text)

**Props:**
```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'text'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
}
```

**States:**
- Default
- Hover (darker background, scale 1.02)
- Active (pressed, scale 0.98)
- Disabled (gray, no interaction)
- Loading (spinner, disabled)

#### Input / Select
**Props:**
```tsx
interface InputProps {
  label?: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  error?: string
  disabled?: boolean
  icon?: React.ReactNode
}
```

**States:**
- Empty (gray text, gray border)
- Filled (black text, gray border)
- Focused (blue border, outline)
- Error (red border, error message below)
- Disabled (gray background, no interaction)

#### Card
**Usage:** CarCard, HeroCard, FilterCard

**Props:**
```tsx
interface CardProps {
  children: React.ReactNode
  padding?: 'sm' | 'md' | 'lg'
  hoverable?: boolean
}
```

**States:**
- Default (white, shadow-sm)
- Hover (shadow-md, scale 1.02) - if hoverable

### Feature Components

#### CarCard
**Props:**
```tsx
interface CarCardProps {
  id: string
  name: string
  type: string
  image: string
  fuelCapacity: string
  transmission: string
  capacity: string
  price: number
  originalPrice?: number
  isFavorite: boolean
  onFavoriteToggle: (id: string) => void
  onRent: (id: string) => void
}
```

**Layout (Figma Auto-Layout → CSS):**
- Container: `flex flex-col gap-4`
- Padding: `p-6`
- Border radius: `rounded-[10px]`
- Background: `bg-white`
- Shadow: `shadow-sm hover:shadow-md transition-shadow`

**Sub-components:**
- Header: `flex justify-between items-start`
- Image container: `flex justify-center items-center h-[180px]`
- Specs row: `flex gap-4 text-sm text-secondary-300`
- Price row: `flex justify-between items-center`

#### HeroCard
**Props:**
```tsx
interface HeroCardProps {
  title: string
  description: string
  buttonText: string
  carImage: string
  backgroundColor: 'blue' | 'lightBlue'
}
```

**Layout:**
- Container: `flex flex-col gap-5`
- Padding: `p-6`
- Border radius: `rounded-[10px]`
- Background: `bg-primary-500` or `bg-information-500`

#### Header
**Components:**
- Logo (text, blue)
- SearchBar (input with icon)
- ActionIcons (heart, notification with badge, settings, profile)

**Layout:**
- Container: `flex items-center justify-between px-16 py-8 bg-white border-b`
- Gap: `gap-4`

#### FilterSidebar
**Sections:**
- TYPE (checkboxes: Sport, SUV, MPV, Sedan, Coupe, Hatchback)
- CAPACITY (checkboxes: 2 Person, 4 Person, 6 Person, 8 or More)
- PRICE (slider with max value display)

**Layout:**
- Container: `flex flex-col gap-8 p-8 bg-white rounded-[10px]`
- Section gap: `gap-4`

#### PickUpDropOffSection
**Components:**
- Radio button ("Pick - Up" / "Drop - Off")
- Three select inputs (Locations, Date, Time)
- Swap button (circular, blue, centered between cards)

**Layout:**
- Container: `flex gap-11 items-center`
- Cards: `flex-1 p-6 bg-white rounded-[10px]`
- Swap button: `absolute transform -translate-x-1/2 bg-primary-500 rounded-[10px] p-[18px] shadow-lg`

#### Footer
**Sections:**
- Brand (logo + tagline)
- About (links)
- Community (links)
- Socials (links)
- Bottom (copyright + legal links)

**Layout:**
- Container: `py-20 px-[60px] bg-white`
- Top section: `flex justify-between gap-16`
- Bottom section: `flex justify-between items-center pt-9 border-t`

## Auto-Layout → CSS Mapping

### Figma Auto-Layout Patterns

| Figma Auto-Layout | CSS Classes |
|-------------------|-------------|
| Horizontal, gap: 16px | `flex flex-row gap-4` |
| Vertical, gap: 20px | `flex flex-col gap-5` |
| Space between | `justify-between` |
| Center align | `items-center justify-center` |
| Padding: 24px all sides | `p-6` |
| Padding: horizontal 32, vertical 24 | `px-8 py-6` |
| Hug contents | `w-fit` or `inline-flex` |
| Fill container width | `w-full` or `flex-1` |
| Fixed width: 1312px | `w-[1312px]` |

### Common Layout Patterns

#### Card Grid
```tsx
// Desktop: 4 columns, Mobile: 1 column
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  {cars.map(car => <CarCard key={car.id} {...car} />)}
</div>
```

#### Section Header
```tsx
<div className="flex justify-between items-center mb-5">
  <h2 className="text-secondary-300 text-base font-semibold">Popular Car</h2>
  <a href="#" className="text-primary-500 text-base font-semibold hover:underline">View All</a>
</div>
```

#### Form Field Group
```tsx
<div className="flex flex-col gap-4">
  <label className="text-secondary-500 text-base font-semibold">Locations</label>
  <select className="p-3 border border-secondary-300/40 rounded bg-white">
    <option>Select your city</option>
  </select>
</div>
```

## Interaction States

### Button Interactions
```css
/* Default */
.btn-primary {
  @apply bg-primary-500 text-white px-5 py-[10px] rounded transition-all;
}

/* Hover */
.btn-primary:hover {
  @apply bg-primary-500/90 scale-[1.02];
}

/* Active */
.btn-primary:active {
  @apply scale-[0.98];
}

/* Disabled */
.btn-primary:disabled {
  @apply bg-secondary-300 cursor-not-allowed opacity-50;
}
```

### Heart Icon (Favorite)
- **Default**: Outline with gray stroke `text-secondary-300`
- **Filled**: Solid red `text-[#ED3F3F] fill-[#ED3F3F]`
- **Hover**: Scale 1.1, transition
- **Animation**: Pop effect on click

### Card Hover
```css
.car-card {
  @apply transition-all duration-200;
}

.car-card:hover {
  @apply shadow-md scale-[1.02];
}
```

### Input Focus
```css
.input {
  @apply border border-secondary-300/40 rounded p-3 outline-none transition-colors;
}

.input:focus {
  @apply border-primary-500 ring-2 ring-primary-500/20;
}

.input.error {
  @apply border-[#ED3F3F];
}
```

### Dropdown
```css
.select {
  @apply appearance-none border border-secondary-300/40 rounded p-3 pr-10 bg-white cursor-pointer;
  background-image: url("data:image/svg+xml...");
  background-position: right 12px center;
  background-repeat: no-repeat;
}

.select:hover {
  @apply bg-[#F6F7F9];
}

.select:focus {
  @apply border-primary-500 outline-none;
}
```

## Form Handling

### Rental Form (Payment Page)
**Fields:**
- Billing Info: Name, Phone, Address, Town/City
- Rental Info: Pick-Up Location/Date/Time, Drop-Off Location/Date/Time
- Payment Method: Credit Card, PayPal, Bitcoin
- Credit Card: Card Number, Expiration Date, CVV, Card Holder

**Validation:**
```tsx
const validateForm = (values: FormValues) => {
  const errors: Record<string, string> = {}

  if (!values.name) errors.name = 'Name is required'
  if (!values.phone) errors.phone = 'Phone is required'
  else if (!/^[0-9+\-() ]+$/.test(values.phone)) errors.phone = 'Invalid phone number'

  if (!values.cardNumber) errors.cardNumber = 'Card number is required'
  else if (!/^[0-9]{16}$/.test(values.cardNumber.replace(/\s/g, '')))
    errors.cardNumber = 'Invalid card number'

  // ... more validations

  return errors
}
```

**States:**
- Empty (show placeholder)
- Typing (show value, validate on blur)
- Valid (green checkmark)
- Error (red border + error message)
- Submitting (disable all fields, show loader)
- Success (show confirmation)

### Search Bar (Header)
**States:**
- Empty (placeholder: "Search something here")
- Typing (show value, trigger search on debounce)
- Results (show dropdown with results)
- No results (show "No results found")

**Interaction:**
```tsx
const [search, setSearch] = useState('')
const [results, setResults] = useState([])

const debouncedSearch = useMemo(
  () => debounce((value: string) => {
    // Perform search
    setResults(searchCars(value))
  }, 300),
  []
)

useEffect(() => {
  if (search) debouncedSearch(search)
}, [search, debouncedSearch])
```

## Edge States

### Empty States
- **No cars found**: Show illustration + message + "Clear filters" button
- **No favorites**: Show heart icon + "You haven't added any favorites yet"
- **No results**: Show search icon + "No results found for '{query}'"

### Loading States
- **Initial page load**: Show skeleton cards (3-4 cards with animated pulse)
- **Loading more**: Show spinner at bottom + "Loading more..."
- **Lazy images**: Show gray placeholder until image loads

### Error States
- **Form validation**: Red border + error message below field
- **Network error**: Show toast notification + retry button
- **Image load error**: Show placeholder icon + car name

### Text Overflow
- **Car names**: Truncate with ellipsis after 1 line `line-clamp-1`
- **Descriptions**: Truncate with ellipsis after 2 lines `line-clamp-2`
- **Long lists**: Show "Show more" button to expand

## Transitions & Animations

```css
/* Page transitions */
.page-enter {
  @apply opacity-0 translate-y-4;
}

.page-enter-active {
  @apply opacity-100 translate-y-0 transition-all duration-300;
}

/* Card hover */
.card {
  @apply transition-all duration-200 ease-out;
}

/* Button interactions */
.btn {
  @apply transition-all duration-150 ease-in-out;
}

/* Icon animations */
.icon-heart {
  @apply transition-transform duration-200;
}

.icon-heart:hover {
  @apply scale-110;
}

.icon-heart:active {
  @apply scale-95;
}
```
