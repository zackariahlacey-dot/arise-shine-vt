# Digital Garage Components

Premium automotive-themed components for the Arise & Shine VT Digital Garage.

## 🚗 Vehicle Card Component

A glassmorphic vehicle card that displays vehicle information with a real-time "Shine Status" meter.

### Features

#### 1. **Vehicle Shine Status Meter**
- Visual progress bar showing vehicle cleanliness (0-100%)
- Color-coded status:
  - **Bright Blue** (75-100%): Excellent shine ✨
  - **Yellow** (50-74%): Good condition ⭐
  - **Orange/Red** (0-49%): Needs refresh 🌟

#### 2. **Automatic Shine Degradation**
The shine status automatically decreases over time based on days since last service:

```
Day 0-7:    100% (Stays perfect for a week)
Day 8-30:   95-75% (Slow decline, -1%/day)
Day 31-60:  75-50% (Moderate decline)
Day 61-90:  50-25% (Faster decline)
Day 90+:    25-10% (Bottoms out at 10%)
```

#### 3. **Smart Call-to-Action**
- **Below 50%**: Shows friendly message + "Book Now" button
- **Above 50%**: Shows "View Details" button
- CTA message: *"Your vehicle is due for a refresh. [Book Now]"*

#### 4. **Vehicle Statistics**
- Make/Model/Year
- Last Service Date
- Total Points Earned

#### 5. **Glassmorphism Styling**
- Translucent background with backdrop blur
- Resembles premium car infotainment screens
- Hover effects with electric blue accents
- Ambient glow orbs for depth

### Usage

#### Basic Usage
```tsx
import { VehicleCard } from '@/components/garage/VehicleCard'

<VehicleCard
  make="Tesla"
  model="Model 3"
  year={2023}
  lastServiceDate="Jan 28, 2026"
  totalPointsEarned={450}
  shineStatus={85}
/>
```

#### With Real-Time Calculation
```tsx
import { VehicleCard } from '@/components/garage/VehicleCard'
import { calculateShineStatus } from '@/lib/utils/shineCalculator'

const lastService = "2026-01-28" // ISO date
const shineStatus = calculateShineStatus(lastService)

<VehicleCard
  make="Tesla"
  model="Model 3"
  year={2023}
  lastServiceDate="Jan 28, 2026"
  totalPointsEarned={450}
  shineStatus={shineStatus}
/>
```

### Props

| Prop | Type | Description |
|------|------|-------------|
| `make` | `string` | Vehicle make (e.g., "Tesla") |
| `model` | `string` | Vehicle model (e.g., "Model 3") |
| `year` | `number` | Vehicle year |
| `lastServiceDate` | `string` | Display date of last service |
| `totalPointsEarned` | `number` | Reward points earned by vehicle |
| `shineStatus` | `number` | Current shine percentage (0-100) |
| `imageUrl` | `string?` | Optional vehicle image |

## 🧮 Shine Calculator Utility

Location: `lib/utils/shineCalculator.ts`

### Functions

#### `calculateShineStatus(lastServiceDate)`
Calculates current shine percentage based on days since last service.

```tsx
import { calculateShineStatus } from '@/lib/utils/shineCalculator'

const shine = calculateShineStatus("2026-01-28")
// Returns: 93 (depends on current date)
```

#### `getShineMessage(shineStatus)`
Returns a friendly message about the vehicle's condition.

```tsx
import { getShineMessage } from '@/lib/utils/shineCalculator'

const message = getShineMessage(85)
// Returns: "Still looking great! Keep up the good care."
```

#### `daysUntilRefreshNeeded(lastServiceDate, threshold)`
Calculates days remaining until shine drops below threshold.

```tsx
import { daysUntilRefreshNeeded } from '@/lib/utils/shineCalculator'

const days = daysUntilRefreshNeeded("2026-01-28", 50)
// Returns: 41 (approximate)
```

## 🎨 Styling

All components use the **Premium Automotive Tech** design system:

- **Colors**: Obsidian black, Electric blue, Slate metal
- **Effects**: Glow, glassmorphism, racing stripes
- **Typography**: Bold, italic, uppercase headers
- **Responsive**: Mobile-first with large touch targets

## 📱 Responsive Design

- **Mobile**: Single column layout, large buttons
- **Tablet**: 2-column grid
- **Desktop**: 2-3 column grid

Touch targets are 48px+ for optimal mobile usability.

## 🔮 Future Enhancements

- [ ] Add vehicle images/photos
- [ ] Service history timeline
- [ ] Push notifications when shine < 30%
- [ ] Recommended service packages based on shine
- [ ] Weather impact on shine degradation
- [ ] Seasonal adjustment factors

## 🎯 Best Practices

1. **Always use `calculateShineStatus()`** for real-time accuracy
2. **Store last service date in ISO format** (`YYYY-MM-DD`)
3. **Update shine status** when services are completed
4. **Send reminders** when shine drops below 40%
5. **Reward early bookings** to maintain high shine scores

---

Built with ❤️ for Arise & Shine VT
