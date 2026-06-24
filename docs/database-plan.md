# Streakrat Database Plan

This document details the local/offline data models proposed for the Streakrat application.

## 1. Choice of Database

We plan to use an offline-first database.

- **SQLite / Expo-SQLite**: Recommended for simple relational storage with high performance.
- **WatermelonDB**: Recommended if complex sync queues and highly reactive lists are needed.

For now, the schema planning is focused on Relational Entity models.

---

## 2. Entity Schemas

### A. Users Table

Stores local session metrics and preferences.

```typescript
interface User {
  id: string; // UUID
  username: string;
  avatarUrl: string;
  level: number;
  experiencePoints: number;
  createdAt: string; // ISO string
}
```

### B. Streaks Table

The main configuration table for a habit or goal.

```typescript
interface Streak {
  id: string; // UUID
  userId: string; // FK
  title: string;
  description: string;
  category: 'health' | 'finance' | 'mind' | 'work' | 'other';
  frequency: 'daily' | 'weekly' | 'custom';
  customDays?: number[]; // [0-6] representing Sunday-Saturday if frequency is custom
  currentCount: number;
  longestCount: number;
  status: 'active' | 'frozen' | 'paused' | 'archived';
  createdAt: string;
  updatedAt: string;
}
```

### C. CheckIns Table

Maintains the history of verified streak progress.

```typescript
interface CheckIn {
  id: string; // UUID
  streakId: string; // FK
  checkInDate: string; // Date string format YYYY-MM-DD
  notes?: string;
  createdAt: string;
}
```

### D. Achievements Table

Tracks earned milestones.

```typescript
interface Achievement {
  id: string; // UUID
  userId: string;
  badgeId: string; // Identifier (e.g., 'streak_10_days')
  unlockedAt: string;
}
```
