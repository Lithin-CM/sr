/**
 * Global TypeScript types for Streakrat.
 */

export type StreakCategory = 'health' | 'finance' | 'mind' | 'work' | 'other';

export interface Streak {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: StreakCategory;
  frequency: 'daily' | 'weekly' | 'custom';
  customDays?: number[];
  currentCount: number;
  longestCount: number;
  status: 'active' | 'frozen' | 'paused' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface CheckIn {
  id: string;
  streakId: string;
  checkInDate: string; // YYYY-MM-DD
  notes?: string;
  createdAt: string;
}
