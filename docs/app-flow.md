# Streakrat App Flow & Navigation

This document visualizes and lists the screen flow and user journeys in Streakrat.

## 1. Directory & Navigation Hierarchy

The application navigation is built around a bottom tab navigator using Expo Router:

```text
(root _layout.tsx)
   └── (tabs _layout.tsx)
          ├── Home (index.tsx)
          ├── Streaks (streaks.tsx)
          ├── Check In (check-in.tsx)
          ├── Discover (discover.tsx)
          └── Profile (profile.tsx)
```

---

## 2. Core User Flows

### A. Home Dashboard Flow

1. User launches the app.
2. If authenticated, land on the **Home** tab.
3. View summary metrics:
   - Daily progress circular chart.
   - List of active streaks requiring action today.
   - Quick-action swipe button to check in a streak.
4. Tapping a streak opens the **Streak Detail Modal** (inside features/streaks).

### B. Check-in Flow (Quick Action)

1. User taps the **Check In** bottom tab (or quick check-in floating button on Home).
2. The screen presents a card grid of today's pending activities.
3. User selects the active items and performs a "Swipe-to-Complete" gesture (reanimated + gesture-handler).
4. Completion animation displays success state.
5. User redirects back to the previous screen or stays on the Check-in dashboard.

### C. Discover New Streaks Flow

1. User opens the **Discover** tab.
2. Search and filter by category (Health, Finance, Mind, Work).
3. Select a curated streak challenge template (e.g., "30 Days of Coding").
4. Review challenge details, rules, and participant counts.
5. Tap "Join Challenge" to add the streak to the user's active dashboard.

### D. Profiles and Gamification Journey

1. User opens the **Profile** tab.
2. View current Level, XP progress, and Achievements.
3. Access calendar views showing historical check-ins.
4. Tap Settings icon to edit preferences (dark mode, notification reminders).
