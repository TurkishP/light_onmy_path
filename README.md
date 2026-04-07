# Light On My Path

Production-minded MVP for a church-wide Christian QT platform with personal journaling, selective church/community sharing, open QT discovery, and a peaceful focus session.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Local seeded data for demoability
- Real OAuth plumbing through NextAuth for Google, Apple, Kakao, and Naver

## Product architecture

### 1. Frontend experience

- `app/` contains a mobile-first App Router surface for landing, auth, onboarding, feed, write, archive, community, discovery, profile, settings, and focus session flows.
- `components/` holds shared product UI, feed cards, shell/navigation, and the built-in ambient audio player.

### 2. Domain model

- `lib/db/schema.ts` defines the typed app entities and a production-oriented SQL schema blueprint.
- `lib/data/mock.ts` supplies realistic seeded users, communities, groups, QT entries, follows, likes, comments, bookmarks, subscription plans, and music tracks.

### 3. Auth architecture

- `lib/auth/providers.ts` centralizes provider metadata and the production auth flow.
- `lib/auth/options.ts` enables provider-backed OAuth only when the required environment variables exist.
- `app/api/auth/[...nextauth]/route.ts` exposes the real callback and session endpoints used by the app.

### 4. Privacy model

Every QT entry supports:

- `private`
- `group`
- `community`
- `followers`
- `public`

The app now includes a privacy state layer with:

- default private visibility
- per-entry quick visibility edits
- explicit confirmation before full public sharing
- bulk visibility changes for past posts
- panic private mode to instantly hide everything
- open QT profile controls separate from normal posting

In production, this client behavior should be mirrored with row-level security and membership-aware backend policies.

## Folder structure

```text
app/
  auth/
  communities/
  discover/
  feed/
  groups/
  history/
  onboarding/
  profile/
  qt/
  session/
  settings/
  write/
components/
  feed/
  layout/
  session/
  ui/
lib/
  auth/
  data/
  db/
```

## Database schema

Core tables are modeled in `lib/db/schema.ts`:

- `profiles`
- `communities`
- `groups`
- `memberships`
- `qt_entries`
- `comments`
- `likes`
- `bookmarks`
- `follows`
- `music_tracks`
- `subscription_plans`

The same file includes a SQL starter schema suitable for a Supabase Postgres implementation.

## Auth flow

1. User taps Google, Kakao, Apple, or Naver.
2. OAuth callback creates or refreshes the auth identity.
3. A profile row is provisioned if needed.
4. Onboarding collects church, favorite verse, privacy defaults, and starter group context.
5. Feed visibility is enforced by membership plus chosen scope.

## What is implemented

- Polished landing page with startup positioning
- Social auth shell and onboarding flow
- Home feed with permission-aware seeded entries
- Guided QT writing page
- QT detail page with comments
- QT history search
- Privacy-first visibility controls across feed, detail, write, history, and settings
- Panic private mode and bulk visibility updates
- Community and group pages
- Open QT discovery and creator positioning
- Profile page
- Real OAuth entry points for Google, Apple, Kakao, and Naver
- Focus session with built-in ambient audio generated in browser
- Product and monetization placeholders

## Local run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To test real auth, copy `.env.example` into `.env.local` and fill in:

- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
- `APPLE_CLIENT_ID` / `APPLE_CLIENT_SECRET`
- `KAKAO_CLIENT_ID` / `KAKAO_CLIENT_SECRET`
- `NAVER_CLIENT_ID` / `NAVER_CLIENT_SECRET`

## Production TODOs

- Replace seed data with Supabase queries and mutations
- Persist privacy settings, visibility edits, and panic mode server-side
- Add file upload for profile photos
- Add write/edit/delete mutations for QT entries
- Add notifications, moderation, and admin surfaces
- Add billing for Plus, Creator, and Church plans
