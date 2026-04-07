export type AuthProviderKey = "google" | "kakao" | "apple" | "naver";
export type VisibilityScope = "private" | "group" | "community" | "followers" | "public";
export type ProfileVisibility = "private" | "church" | "public";
export type CommunityKind = "church" | "ministry" | "department" | "fellowship" | "small-group";
export type GroupPrivacy = "invite" | "community" | "open";
export type Mood = "peaceful" | "grateful" | "hopeful" | "restless" | "heavy";
export type SubscriptionTier = "free" | "plus" | "creator" | "church";

export interface PrivacySettings {
  defaultEntryVisibility: VisibilityScope;
  panicPrivateModeEnabled: boolean;
  openQtProfileEnabled: boolean;
  profileVisibility: ProfileVisibility;
}

export interface UserProfile {
  id: string;
  handle: string;
  displayName: string;
  bio: string;
  favoriteVerse: string;
  churchName?: string;
  churchVisible: boolean;
  profileVisibility: ProfileVisibility;
  avatarLabel: string;
  avatarTone: string;
  isOpenAccount: boolean;
  isVerifiedCreator: boolean;
  spiritualRole?: string;
  streakDays: number;
  privacy: PrivacySettings;
}

export interface Community {
  id: string;
  slug: string;
  name: string;
  kind: CommunityKind;
  summary: string;
  churchName: string;
  memberCount: number;
  weeklyTheme: string;
}

export interface Group {
  id: string;
  slug: string;
  communityId: string;
  name: string;
  summary: string;
  cadence: string;
  privacy: GroupPrivacy;
  memberCount: number;
}

export interface Membership {
  id: string;
  userId: string;
  communityId?: string;
  groupId?: string;
  role: "member" | "leader" | "admin";
}

export interface QtEntry {
  id: string;
  slug: string;
  authorId: string;
  date: string;
  passage: string;
  title: string;
  reflection: string;
  prayer: string;
  standout: string;
  revealAboutGod: string;
  nextStep: string;
  prayerFocus: string;
  tags: string[];
  mood?: Mood;
  visibility: VisibilityScope;
  communityId?: string;
  groupId?: string;
  visibilityUpdatedAt?: string;
}

export interface Comment {
  id: string;
  entryId: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface Like {
  id: string;
  entryId: string;
  userId: string;
}

export interface Bookmark {
  id: string;
  entryId: string;
  userId: string;
}

export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  enginePreset: "dew" | "rain" | "chapel";
}

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  monthlyPrice: string;
  target: string;
  highlight: string;
  features: string[];
}

export const schemaBlueprint = [
  {
    table: "profiles",
    purpose: "Store account identity, onboarding metadata, privacy defaults, panic mode, and open-QT status."
  },
  {
    table: "communities / groups / memberships",
    purpose: "Represent the church graph from church-wide spaces down to ministries and small groups."
  },
  {
    table: "qt_entries",
    purpose: "Core devotional journal record with guided prompts, mood, tags, and fine-grained visibility."
  },
  {
    table: "likes / comments / bookmarks / follows",
    purpose: "Feed engagement and open-QT relationship graph."
  },
  {
    table: "music_tracks / subscriptions",
    purpose: "Focus session catalog and future monetization placeholders."
  }
] as const;

export const schemaSql = `
create table profiles (
  id uuid primary key,
  handle text unique not null,
  display_name text not null,
  bio text not null default '',
  favorite_verse text,
  church_name text,
  church_visible boolean not null default false,
  profile_visibility text not null check (profile_visibility in ('private', 'church', 'public')),
  default_entry_visibility text not null default 'private' check (default_entry_visibility in ('private', 'group', 'community', 'followers', 'public')),
  panic_private_mode_enabled boolean not null default false,
  open_qt_profile_enabled boolean not null default false,
  avatar_label text not null,
  avatar_tone text not null,
  is_open_account boolean not null default false,
  is_verified_creator boolean not null default false,
  spiritual_role text,
  streak_days integer not null default 0,
  created_at timestamptz not null default now()
);

create table communities (
  id uuid primary key,
  slug text unique not null,
  name text not null,
  kind text not null,
  summary text not null,
  church_name text not null,
  member_count integer not null default 0,
  weekly_theme text not null,
  created_at timestamptz not null default now()
);

create table groups (
  id uuid primary key,
  community_id uuid not null references communities(id) on delete cascade,
  slug text unique not null,
  name text not null,
  summary text not null,
  cadence text not null,
  privacy text not null check (privacy in ('invite', 'community', 'open')),
  member_count integer not null default 0
);

create table memberships (
  id uuid primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  community_id uuid references communities(id) on delete cascade,
  group_id uuid references groups(id) on delete cascade,
  role text not null check (role in ('member', 'leader', 'admin'))
);

create table qt_entries (
  id uuid primary key,
  author_id uuid not null references profiles(id) on delete cascade,
  group_id uuid references groups(id) on delete set null,
  community_id uuid references communities(id) on delete set null,
  slug text unique not null,
  entry_date date not null,
  passage text not null,
  title text not null,
  reflection text not null,
  prayer text not null,
  standout text not null,
  reveal_about_god text not null,
  next_step text not null,
  prayer_focus text not null,
  tags text[] not null default '{}',
  mood text,
  visibility text not null check (visibility in ('private', 'group', 'community', 'followers', 'public')),
  visibility_updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table comments (
  id uuid primary key,
  entry_id uuid not null references qt_entries(id) on delete cascade,
  author_id uuid not null references profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table likes (
  id uuid primary key,
  entry_id uuid not null references qt_entries(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  unique (entry_id, user_id)
);

create table bookmarks (
  id uuid primary key,
  entry_id uuid not null references qt_entries(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  unique (entry_id, user_id)
);

create table follows (
  id uuid primary key,
  follower_id uuid not null references profiles(id) on delete cascade,
  following_id uuid not null references profiles(id) on delete cascade,
  unique (follower_id, following_id)
);

create table music_tracks (
  id text primary key,
  title text not null,
  subtitle text not null,
  duration_label text not null,
  engine_preset text not null
);

create table subscription_plans (
  id text primary key,
  name text not null,
  monthly_price text not null,
  target text not null,
  highlight text not null,
  features text[] not null default '{}'
);
`.trim();
