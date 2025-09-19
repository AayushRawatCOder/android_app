# SANA777 Gaming App

A React Native gaming application built with enterprise-level architecture and TypeScript support.

## Table of Contents Below

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Development Guidelines](#development-guidelines)
- [Architecture Decisions](#architecture-decisions)
- [API Integration](#api-integration)
- [Styling Guidelines](#styling-guidelines)
- [Component Development](#component-development)
- [Screen Development](#screen-development)
- [State Management](#state-management)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)

## Project Overview

SANA777 is a comprehensive gaming application featuring:
- User authentication (Login, Signup, OTP verification)
- Multiple game types (Single digit, Jodi, Pana betting)
- Real-time game status tracking
- Wallet management and transactions
- Betting history and results
- Push notifications
- Multi-language support

**Timeline:** 20-day development sprint
**Target Platform:** Android (iOS expansion planned)

## Tech Stack

### Core Technologies
- **React Native 0.81.4** - Cross-platform mobile framework
- **TypeScript** - Type safety and better developer experience
- **React Navigation 6** - Navigation and routing

### State Management
- **Zustand** - Lightweight state management (faster than Redux for this timeline)
- **React Query** - Server state management and caching

### UI & Styling
- **React Native StyleSheet** - Component styling
- **React Native Elements** - Pre-built UI components
- **React Native Vector Icons** - Icon library

### Backend Integration
- **Axios** - HTTP client for API calls
- **Socket.io Client** - Real-time game updates

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking

## Project Structure

```
Sana777App/
├── android/                    # Android native code
├── ios/                        # iOS native code
├── src/                        # Source code
│   ├── screens/               # Screen components
│   │   ├── auth/              # Authentication screens
│   │   │   ├── LandingScreen/
│   │   │   │   ├── LandingScreen.tsx
│   │   │   │   ├── LandingScreen.styles.ts
│   │   │   │   └── index.ts
│   │   │   ├── LoginScreen/
│   │   │   ├── SignupScreen/
│   │   │   └── OTPScreen/
│   │   ├── home/              # Main app screens
│   │   │   ├── HomeScreen/
│   │   │   └── GameScreen/
│   │   ├── profile/           # User profile screens
│   │   ├── games/             # Game-specific screens
│   │   ├── wallet/            # Wallet and transactions
│   │   └── history/           # Betting history
│   ├── components/            # Reusable components
│   │   ├── common/            # Generic UI components
│   │   │   ├── Button/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Button.styles.ts
│   │   │   │   └── index.ts
│   │   │   ├── Input/
│   │   │   ├── Card/
│   │   │   └── Modal/
│   │   ├── game/              # Game-specific components
│   │   └── forms/             # Form components
│   ├── services/              # API and external services
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   ├── games.ts
│   │   └── websocket.ts
│   ├── store/                 # State management
│   │   ├── useStore.ts
│   │   ├── slices/
│   │   └── types.ts
│   ├── utils/                 # Utility functions
│   │   ├── validation.ts
│   │   ├── formatters.ts
│   │   └── helpers.ts
│   ├── constants/             # App constants
│   │   ├── colors.ts
│   │   ├── fonts.ts
│   │   ├── dimensions.ts
│   │   └── index.ts
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts
│   └── assets/                # Static assets
│       ├── images/
│       └── fonts/
├── App.tsx                    # Root component
├── index.js                   # App entry point
├── package.json               # Dependencies
└── README.md                  # This file
```

## Setup Instructions

### Prerequisites
- Node.js 20.9.0 or higher
- Android Studio with Android SDK
- Java 11 or higher
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Sana777App.git
   cd Sana777App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Android Setup**
   ```bash
   # Ensure Android environment variables are set
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```

4. **Start Metro bundler**
   ```bash
   npx react-native start
   ```

5. **Run on Android**
   ```bash
   npx react-native run-android
   ```

### Environment Configuration

Create environment-specific files:
```bash
# Development
.env.development

# Production  
.env.production
```

## Development Guidelines

### Folder Naming Convention
- **Screens**: PascalCase (e.g., `LoginScreen/`)
- **Components**: PascalCase (e.g., `Button/`)
- **Files**: PascalCase for components, camelCase for utilities
- **Constants**: camelCase

### File Structure for Components
Each component/screen follows this structure:
```
ComponentName/
├── ComponentName.tsx          # Main component
├── ComponentName.styles.ts    # Styles
├── ComponentName.test.tsx     # Tests (optional)
└── index.ts                   # Export
```

### Import Organization
```typescript
// React and React Native imports
import React from 'react';
import { View, Text } from 'react-native';

// Third-party imports
import { NavigationContainer } from '@react-navigation/native';

// Internal imports
import { colors, fonts } from '../../constants';
import { NavigationProps } from '../../types';
import Button from '../../components/common/Button';
```

## Architecture Decisions

### Why Zustand over Redux?
- Faster development for 20-day timeline
- Less boilerplate code
- Better TypeScript integration
- Easier to learn for new developers

### Why React Navigation 6?
- Industry standard for React Native
- Excellent TypeScript support
- Active community and documentation

### Component-First Architecture
- Each screen is broken into reusable components
- Design system approach with consistent styling
- Easy to maintain and scale

## API Integration

### Base API Setup
```typescript
// src/services/api.ts
const API_BASE = 'https://your-backend-url.com/api';

// Example API call
export const authAPI = {
  login: (data: LoginRequest) => api.post('/auth/login', data),
  register: (data: RegisterRequest) => api.post('/auth/register', data),
};
```

### API Response Structure
```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}
```

## Styling Guidelines

### Using Constants
Always use constants for consistent styling:
```typescript
import { colors, fonts, dimensions } from '../../constants';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    padding: dimensions.padding.container,
    fontSize: fonts.sizes.md,
  },
});
```

### Color Usage
- **Primary**: Main brand color (#E91E63)
- **Secondary**: Accent color (#FF5722)
- **Success**: Game wins, positive actions (#4CAF50)
- **Error**: Losses, errors (#F44336)
- **Warning**: Pending states (#FF9800)

## Component Development

### Creating a New Component

1. **Create folder structure**
   ```bash
   mkdir -p src/components/common/NewComponent
   ```

2. **Create files**
   ```bash
   touch src/components/common/NewComponent/NewComponent.tsx
   touch src/components/common/NewComponent/NewComponent.styles.ts
   touch src/components/common/NewComponent/index.ts
   ```

3. **Follow TypeScript patterns**
   ```typescript
   interface NewComponentProps {
     title: string;
     onPress: () => void;
     disabled?: boolean;
   }

   const NewComponent: React.FC<NewComponentProps> = ({ 
     title, 
     onPress, 
     disabled = false 
   }) => {
     return (
       <TouchableOpacity onPress={onPress} disabled={disabled}>
         <Text>{title}</Text>
       </TouchableOpacity>
     );
   };
   ```

## Screen Development

### Creating a New Screen

1. **Determine screen category** (auth, home, games, etc.)
2. **Create folder structure**
3. **Implement with proper TypeScript types**
4. **Add to navigation**

### Screen Template
```typescript
import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { styles } from './ScreenName.styles';
import { NavigationProps } from '../../../types';

const ScreenName: React.FC<NavigationProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Screen content */}
      </View>
    </SafeAreaView>
  );
};

export default ScreenName;
```

## State Management

### Zustand Store Structure
```typescript
interface AppStore {
  // State
  user: User | null;
  games: Game[];
  
  // Actions
  setUser: (user: User) => void;
  setGames: (games: Game[]) => void;
}

export const useStore = create<AppStore>((set) => ({
  user: null,
  games: [],
  setUser: (user) => set({ user }),
  setGames: (games) => set({ games }),
}));
```

## Testing

### Component Testing
```bash
npm test ComponentName
```

### End-to-End Testing
```bash
npm run e2e
```

## Deployment

### Android Build
```bash
cd android
./gradlew assembleRelease
```

### App Signing
Configure in `android/app/build.gradle`

## Contributing

### Code Review Process
1. Create feature branch
2. Implement following guidelines
3. Create pull request
4. Code review and approval
5. Merge to main

### Commit Message Format
```
type(scope): description

feat(auth): add login screen validation
fix(games): resolve betting calculation bug
style(components): update button component styling
```

## Development Commands

```bash
# Start development
npm start

# Android development
npx react-native run-android

# iOS development (future)
npx react-native run-ios

# Type checking
npx tsc --noEmit

# Linting
npm run lint

# Testing
npm test

# Build for release
npm run build:android
```

## Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build failures**
   ```bash
   cd android && ./gradlew clean && cd ..
   npx react-native run-android
   ```

3. **Dependency conflicts**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## Performance Guidelines

- Use `React.memo` for expensive components
- Implement lazy loading for screens
- Optimize images and assets
- Use FlatList for large data sets
- Implement proper error boundaries

## Security Considerations

- Store sensitive data in secure storage
- Implement proper authentication
- Validate all user inputs
- Use HTTPS for all API calls
- Implement certificate pinning

---

**For questions or support, contact the development team.**

**Last Updated:** [Current Date]
**Version:** 1.0.0