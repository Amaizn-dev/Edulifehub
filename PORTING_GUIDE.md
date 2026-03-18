# EduLifeHub - React Native Expo Port

This is a complete TypeScript/React Native port of the EduLifeHub web application using Expo Router for file-based routing.

## 📋 Project Structure

```
edulifehub/
├── app/
│   ├── _layout.tsx              # Root layout with AppProvider
│   ├── index.tsx                # Splash screen
│   └── (tabs)/
│       ├── _layout.tsx          # Tabs navigation layout
│       ├── index.tsx            # Home screen
│       ├── map.tsx              # Campus map screen
│       ├── planner.tsx          # Academic scheduler
│       ├── collab.tsx           # Study groups
│       ├── ai.tsx               # AI chatbot
│       └── settings.tsx         # Settings & customization
├── components/
│   └── ui/
│       ├── Badge.tsx            # Badge component
│       ├── Card.tsx             # Card container
│       ├── Icon.tsx             # SVG icon system
│       ├── ProgressBar.tsx      # Progress indicator
│       ├── Avatar.tsx           # User avatar
│       ├── Toggle.tsx           # Toggle switch
│       ├── StatPill.tsx         # Statistics display
│       └── index.ts             # Component exports
├── context/
│   └── AppContext.tsx           # Theme & settings context
├── constants/
│   └── theme.ts                 # Themes, colors, icons, defaults
├── types/
│   └── index.ts                 # TypeScript type definitions
├── package.json
├── tsconfig.json
├── app.json                     # Expo configuration
└── README.md
```

## 🎯 Key Features

### ✅ Ported Screens

- **Home**: Dashboard with schedule, alerts, and quick actions
- **Map**: Campus navigation and service discovery
- **Planner**: Academic schedule with timeline view
- **Collab**: Study groups and collaboration
- **AI**: Conversational AI companion
- **Settings**: Theme, notifications, profile, privacy, navigation preferences

### ✅ TypeScript Support

All screens and components are written in TypeScript with full type safety:

- `types/index.ts` - Comprehensive type definitions
- Typed context and hooks
- Typed component props

### ✅ File-Based Routing with (tabs)

- Uses Expo Router for navigation
- `(tabs)` folder for tab-grouped screens
- Automatic bottom tab navigation
- Type-safe navigation

### ✅ Theme System

- 4 pre-built themes: dark, light, midnight, forest
- 5 accent color palettes: Blue, Purple, Green, Orange, Rose
- Dynamic theme switching
- Persisted user preferences with AsyncStorage

### ✅ Component Library

Reusable UI components:

- Badge - Status indicators
- Card - Content containers
- Icon - SVG icon system
- ProgressBar - Progress visualization
- Avatar - User representations
- Toggle - Boolean controls
- StatPill - Statistics display

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`

### Installation

```bash
# Install dependencies
npm install

# Add required Expo packages
npx expo install expo-router expo-linear-gradient react-native-svg @react-native-async-storage/async-storage

# For Expo SDK 50+, ensure these are installed:
npx expo install expo-constants expo-status-bar
```

### Running the App

```bash
# Start Expo server
npm start

# or
expo start

# Press 'i' for iOS or 'a' for Android
```

## 📦 Required Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-native": "0.73.0",
    "expo": "~50.0.0",
    "expo-router": "~3.0.0",
    "expo-linear-gradient": "^12.0.0",
    "react-native-svg": "^14.0.0",
    "@react-native-async-storage/async-storage": "^1.21.0",
    "expo-constants": "~15.0.0",
    "expo-status-bar": "~1.11.0"
  }
}
```

## 🎨 Theme Customization

### Available Themes

- **Dark** - Blue-tinted dark theme
- **Light** - Clean light theme
- **Midnight** - Deep dark purple theme
- **Forest** - Green nature-inspired theme

### Available Accent Colors

- Blue
- Purple
- Green
- Orange
- Rose

Users can customize themes in Settings → Appearance

## 🔄 State Management

### AppContext

Central context for theme and settings management:

- `theme`: Current computed theme colors
- `settings`: User preferences
- `updateSetting()`: Update and persist setting

Usage:

```typescript
import { useApp } from "../../context/AppContext";

export function MyComponent() {
  const { theme, settings, updateSetting } = useApp();
  // ...
}
```

## 💾 Data Persistence

Settings are persisted using AsyncStorage:

- Automatic save on every setting change
- Loaded on app startup
- No backend required

## 🔌 Type System

### Key Types

```typescript
// User Settings
interface UserSettings {
  themeName: ThemeName;
  accentColor: AccentColorName;
  // ... 20+ settings
}

// App Context
interface AppContextType {
  theme: ThemeColors;
  settings: UserSettings;
  updateSetting: <K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K],
  ) => void;
}

// Component Props
interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}
```

## 📱 Screen Details

### Home Screen (`index.tsx`)

- Real-time clock display
- Today's class schedule
- Campus alerts
- Quick action buttons
- Leave time advisor
- Weather widget (optional)

### Map Screen (`map.tsx`)

- Service discovery (ATM, Food, Health, Cyber, Market)
- Live shuttle tracker
- Distance information
- Open/closed status
- Crowd level indicators

### Planner Screen (`planner.tsx`)

- Weekly calendar view
- Event timeline
- Event categorization (Lecture, Study, Task)
- Venue information
- Event times

### Collab Screen (`collab.tsx`)

- Study group listings
- Group activity status
- Member count
- Next meeting times
- Chat integration placeholder

### AI Screen (`ai.tsx`)

- Chat interface
- Message history
- Quick suggestion buttons
- Message sending
- AI response simulation

### Settings Screen (`settings.tsx`)

Nested sections:

- **Profile**: Name, level, department, hostel, university
- **Appearance**: Theme, accent color, font, text size, display options
- **Notifications**: 6 notification types to toggle
- **Navigation**: Default transport, crowd level display
- **Privacy**: Location sharing, study status sharing

## 🎯 Notable Changes from Web

1. **React Native Components** - Replaced HTML/CSS with React Native
2. **Navigation** - Replaced tab state with Expo Router
3. **Styling** - StyleSheet instead of inline styles/CSS
4. **Forms** - TextInput instead of HTML input
5. **Icons** - SVG components via react-native-svg
6. **Storage** - AsyncStorage instead of localStorage
7. **Animations** - React Native Animated API for splash screen

## 🛠️ Development

### Adding New Screens

1. Create new file in `app/(tabs)/newscreen.tsx`
2. Add to Tabs in `app/(tabs)/_layout.tsx`
3. Use `useApp()` for theme/settings

### Adding New Components

1. Create in `components/ui/NewComponent.tsx`
2. Export from `components/ui/index.ts`
3. Implement with StyleSheet

### Adding New Settings

1. Add to `UserSettings` interface in `types/index.ts`
2. Add default in `DEFAULT_SETTINGS` in `constants/theme.ts`
3. Update relevant settings section

## 📚 API Reference

### useApp Hook

```typescript
const { theme, settings, updateSetting } = useApp();
```

### Component Usage

```typescript
import { Card, Badge, Icon, Toggle } from '../../components/ui';

<Card>
  <Badge color={theme.primary}>Label</Badge>
  <Icon name="home" size={20} color={theme.text} />
  <Toggle value={true} onChange={(v) => console.log(v)} />
</Card>
```

## 🐛 Troubleshooting

### Blank Screen

- Clear cache: `expo start -c`
- Check dependencies are installed
- Ensure AppProvider wraps app

### Theme Not Updating

- Verify AsyncStorage is working
- Check that useApp() is within AppProvider
- Clear app cache

### Icons Not Showing

- Ensure svg paths are in ICON_PATHS
- Check Icon component renders SVG
- Verify Svg component from react-native-svg

## 📝 Notes

- All screens are fully functional UI implementations
- AI responses are simulated (not connected to real API)
- Map feature is placeholder (not real map integration)
- Focus on UI/UX and type safety
- Responsive design for various screen sizes

## 🎓 Learning Resources

- [Expo Router Documentation](https://docs.expo.dev/routing/introduction/)
- [React Native Documentation](https://reactnative.dev/)
- [TypeScript with React Native](https://www.typescriptlang.org/)
- [React Native StyleSheet](https://reactnative.dev/docs/stylesheet)

## 📄 License

Part of EduLifeHub project - Tech Force 2024

---

**Last Updated**: March 2024
