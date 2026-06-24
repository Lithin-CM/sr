# Streakrat Roadmap

This document outlines the milestones and release plans for the Streakrat mobile application.

## Milestone 1: Project Setup (Current)

- [x] Initialize Expo SDK 56 project with TypeScript
- [x] Configure Expo Router flat tab navigation
- [x] Set up NativeWind CSS (v4)
- [x] Install Reanimated, Gesture Handler, SVG, and Font support
- [x] Create project directory structure
- [x] Set up ESLint, Prettier, and path aliases
- [x] Initialize Git and configure `.gitignore`
- [x] Create placeholder screens and central theme system
- [x] Write core design documents

## Milestone 2: Design System & Core UI Components

- [ ] Create basic atomic components (Button, Input, Card, Text) styled with NativeWind
- [ ] Implement dark/light theme switching with Reanimated and NativeWind
- [ ] Set up layout utilities (flex grid, spacing containers, responsive layout utilities)
- [ ] Build global custom components (Header, BottomTab, Loader, ErrorBoundary)

## Milestone 3: Database & State Management Setup

- [ ] Choose local database solution (e.g., WatermelonDB or SQLite with Expo)
- [ ] Set up state management store (e.g., Zustand or Redux Toolkit)
- [ ] Establish schema models (Streaks, Check-ins, User Profile, Discover Categories)
- [ ] Create mock services for initial offline testing

## Milestone 4: Feature Development

### Core Streaks

- [ ] Create Streak list and detail views
- [ ] Implement "Check In" quick-action functionality with Reanimated transitions
- [ ] Build habit creation flow (name, frequency, category, difficulty)

### Discover & Gamification

- [ ] Create Discover section for pre-made streaks/challenges
- [ ] Implement leveling, experience points, and streak milestone achievements

### Profile & Stats

- [ ] Create user stats dashboard (completion rate, longest streak, active streaks)
- [ ] Settings configuration (reminders, notifications, theme preferences)

## Milestone 5: API Integration & Backend Synchronization

- [ ] Build REST/GraphQL API clients
- [ ] Configure online synchronization strategies (offline-first sync queue)
- [ ] Set up push notification handlers and scheduling

## Milestone 6: Testing & Quality Assurance

- [ ] Implement unit tests for utility functions and state actions
- [ ] Add integration tests for key flows (creating and checking in a streak)
- [ ] Optimize load performance, image caching, and layout transitions

## Milestone 7: Launch & Deployment

- [ ] Configure EAS Build for Android and iOS
- [ ] Set up App Store and Google Play credentials
- [ ] Create staging/production environment configs
- [ ] Release public beta version
