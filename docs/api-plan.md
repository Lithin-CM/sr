# Streakrat API Plan

This document details the remote synchronizing endpoints proposed for Streakrat.

## 1. Sync Strategy: Offline-First Queue

1. All user check-ins and edits are saved locally immediately.
2. Changes are appended to an **Outgoing Sync Queue** in local storage.
3. A background process detects connectivity and posts transactions to `/api/v1/sync`.
4. The server merges changes using conflict resolution rules (e.g., Client-wins or Timestamp-wins) and returns the verified database state.

---

## 2. API Endpoints

### A. Authentication

- `POST /api/v1/auth/signup` - Sign up.
- `POST /api/v1/auth/login` - Authenticate and fetch JWT.
- `POST /api/v1/auth/refresh` - Refresh tokens.

### B. Syncing

- `POST /api/v1/sync`
  - **Payload**:
    ```json
    {
      "lastSyncTimestamp": "2026-06-23T12:00:00Z",
      "changes": {
        "streaks": {
          "created": [],
          "updated": [],
          "deleted": []
        },
        "checkIns": {
          "created": [],
          "deleted": []
        }
      }
    }
    ```
  - **Response**:
    ```json
    {
      "syncTimestamp": "2026-06-23T22:00:00Z",
      "changes": {
        "streaks": { "created": [], "updated": [], "deleted": [] },
        "checkIns": { "created": [], "deleted": [] }
      }
    }
    ```

### C. Discover Recommendations

- `GET /api/v1/discover/challenges` - Fetch active curated challenges.
- `GET /api/v1/discover/challenges/:id` - Fetch details.
