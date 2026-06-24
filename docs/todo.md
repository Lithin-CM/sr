# Streakrat Task List (Todo)

This list tracks the immediate action items for setting up and expanding Streakrat.

## Active Phase: Milestone 1 - Project Setup & Architecture

- [x] Create project using Expo SDK 56 default template
- [x] Strip out boilerplate files from `src/` and restructure to root-level folders
- [x] Configure Tailwind CSS with NativeWind (v4)
- [x] Integrate Reanimated, Gesture Handler, and SVG support
- [x] Configure `@/*` path alias in `tsconfig.json` and ensure absolute imports work
- [x] Set up ESLint 9 (Flat Config) & Prettier configurations
- [x] Verify environment variable support (.env files)
- [x] Scaffold placeholder tab screens (Home, Streaks, Check In, Discover, Profile)
- [x] Create `constants/theme.ts` for styling constants
- [x] Write architectural documentation in `docs/`
- [x] Initialize Git and write standard `.gitignore`
- [x] Confirm `npx expo start` starts without errors and all tabs are functional

## Next Phase: Milestone 2 - Design System

- [ ] Install Google Fonts (e.g., Inter, Outfit) using `expo-font`
- [ ] Configure Tailwind theme extensions in `tailwind.config.js` to match `constants/theme.ts`
- [ ] Create basic styled elements in a generic UI components folder:
  - [ ] Typography component (`<AppText />`)
  - [ ] Button components with active/disabled states (`<Button />`)
  - [ ] Input field component with validation styling (`<Input />`)
  - [ ] Card wrapper with rounded borders (`<Card />`)
- [ ] Implement Reanimated micro-interactions for tab transitions
- [ ] Configure light/dark theme context provider

## Future Phase: State & Data

- [ ] Implement Zustand stores for streaks state management
- [ ] Write schema models for streak entities
- [ ] Implement check-in history tracking store
- [ ] Set up Mock data generator in `mocks/` for local previewing
