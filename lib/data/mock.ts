import type {
  Bookmark,
  Comment,
  Community,
  Follow,
  Group,
  Like,
  Membership,
  MusicTrack,
  QtEntry,
  SubscriptionPlan,
  UserProfile,
  VisibilityScope
} from "@/lib/db/schema";

export const demoUserId = "user-hana";

export const profiles: UserProfile[] = [
  {
    id: "user-hana",
    handle: "hana-kim",
    displayName: "Hana Kim",
    bio: "A young professional trying to rebuild a steady morning QT rhythm without doing it alone.",
    favoriteVerse: "Psalm 119:105",
    churchName: "Grace Harbor Church",
    churchVisible: true,
    profileVisibility: "church",
    avatarLabel: "HK",
    avatarTone: "from-rose-200 via-orange-100 to-amber-100",
    isOpenAccount: false,
    isVerifiedCreator: false,
    streakDays: 18,
    privacy: {
      defaultEntryVisibility: "private",
      panicPrivateModeEnabled: false,
      openQtProfileEnabled: false,
      profileVisibility: "church"
    }
  },
  {
    id: "user-jun",
    handle: "pastor-jun",
    displayName: "Pastor Jun Park",
    bio: "Sharing short, thoughtful QT reflections for believers who want depth without noise.",
    favoriteVerse: "John 15:5",
    churchName: "Grace Harbor Church",
    churchVisible: true,
    profileVisibility: "public",
    avatarLabel: "PJ",
    avatarTone: "from-teal-200 via-emerald-100 to-lime-100",
    isOpenAccount: true,
    isVerifiedCreator: true,
    spiritualRole: "Teaching Pastor",
    streakDays: 220,
    privacy: {
      defaultEntryVisibility: "followers",
      panicPrivateModeEnabled: false,
      openQtProfileEnabled: true,
      profileVisibility: "public"
    }
  },
  {
    id: "user-mina",
    handle: "mina-park",
    displayName: "Mina Park",
    bio: "A young adult leader who loves turning QT into a practical rhythm for daily life.",
    favoriteVerse: "Galatians 2:20",
    churchName: "Grace Harbor Church",
    churchVisible: true,
    profileVisibility: "public",
    avatarLabel: "MP",
    avatarTone: "from-violet-200 via-fuchsia-100 to-pink-100",
    isOpenAccount: true,
    isVerifiedCreator: false,
    spiritualRole: "Young Adult Leader",
    streakDays: 64,
    privacy: {
      defaultEntryVisibility: "followers",
      panicPrivateModeEnabled: false,
      openQtProfileEnabled: true,
      profileVisibility: "public"
    }
  },
  {
    id: "user-daniel",
    handle: "daniel-lee",
    displayName: "Daniel Lee",
    bio: "Serving on the worship team and trying to keep ministry from replacing intimacy with God.",
    favoriteVerse: "Psalm 27:4",
    churchName: "Grace Harbor Church",
    churchVisible: false,
    profileVisibility: "church",
    avatarLabel: "DL",
    avatarTone: "from-sky-200 via-cyan-100 to-teal-100",
    isOpenAccount: false,
    isVerifiedCreator: false,
    streakDays: 9,
    privacy: {
      defaultEntryVisibility: "group",
      panicPrivateModeEnabled: false,
      openQtProfileEnabled: false,
      profileVisibility: "church"
    }
  }
];

export const communities: Community[] = [
  {
    id: "community-grace",
    slug: "grace-harbor",
    name: "Grace Harbor Church",
    kind: "church",
    summary: "A church-wide QT space where members can share devotional reflections with care and clarity.",
    churchName: "Grace Harbor Church",
    memberCount: 1248,
    weeklyTheme: "Small obedience changes the shape of a day."
  },
  {
    id: "community-young",
    slug: "young-adults",
    name: "Young Adults Ministry",
    kind: "ministry",
    summary: "A ministry space for work, calling, relationships, and a steady devotional rhythm.",
    churchName: "Grace Harbor Church",
    memberCount: 312,
    weeklyTheme: "Seeing God in a crowded city week."
  }
];

export const groups: Group[] = [
  {
    id: "group-dawn",
    slug: "dawn-prayer",
    communityId: "community-grace",
    name: "6AM Dawn Prayer Team",
    summary: "Members share one short QT and one prayer request before the workday begins.",
    cadence: "Daily at 6:00 AM",
    privacy: "community",
    memberCount: 48
  },
  {
    id: "group-new-family",
    slug: "new-family",
    communityId: "community-grace",
    name: "New Family QT Circle",
    summary: "A safer first step for members who still find QT unfamiliar or intimidating.",
    cadence: "Tuesday and Saturday",
    privacy: "invite",
    memberCount: 22
  },
  {
    id: "group-worship",
    slug: "worship-team",
    communityId: "community-young",
    name: "Young Adult Worship Team",
    summary: "A team space for worship leaders to share Scripture and prayer before serving.",
    cadence: "Wednesday and Sunday",
    privacy: "community",
    memberCount: 17
  }
];

export const memberships: Membership[] = [
  { id: "member-1", userId: "user-hana", communityId: "community-grace", role: "member" },
  { id: "member-2", userId: "user-hana", communityId: "community-young", role: "member" },
  { id: "member-3", userId: "user-hana", groupId: "group-dawn", role: "member" },
  { id: "member-4", userId: "user-jun", communityId: "community-grace", role: "admin" },
  { id: "member-5", userId: "user-mina", communityId: "community-young", role: "leader" },
  { id: "member-6", userId: "user-mina", groupId: "group-worship", role: "leader" },
  { id: "member-7", userId: "user-daniel", communityId: "community-young", role: "member" },
  { id: "member-8", userId: "user-daniel", groupId: "group-worship", role: "member" }
];

export const qtEntries: QtEntry[] = [
  {
    id: "qt-1",
    slug: "light-for-the-commute",
    authorId: "user-hana",
    date: "2026-04-06",
    passage: "Psalm 119:105",
    title: "A lamp for the commute",
    reflection:
      "This morning reminded me that God rarely gives the whole map. He gives enough light for today. My anxiety wants a full plan, but the passage keeps pulling me back to one obedient step.",
    prayer:
      "Lord, help me obey what You already made clear instead of delaying until I feel fully ready.",
    standout: "Scripture often lights the next step, not the entire future.",
    revealAboutGod: "God leads with patient clarity instead of pressure.",
    nextStep: "Start the workday with ten quiet minutes before opening messages.",
    prayerFocus: "Trade anxiety for obedient trust.",
    tags: ["commute", "obedience", "habit"],
    mood: "hopeful",
    visibility: "group",
    groupId: "group-dawn",
    communityId: "community-grace",
    visibilityUpdatedAt: "2026-04-06T06:12:00+09:00"
  },
  {
    id: "qt-2",
    slug: "abide-before-performing",
    authorId: "user-jun",
    date: "2026-04-06",
    passage: "John 15:5",
    title: "Abide before you perform",
    reflection:
      "Ministry can become busy enough to disguise spiritual dryness. This passage reminds me that fruit grows out of abiding, not activity. Connection comes before output.",
    prayer:
      "Jesus, keep me from doing spiritual work without staying near to You.",
    standout: "Fruit is a result of abiding, not frantic effort.",
    revealAboutGod: "God values relational nearness more than visible busyness.",
    nextStep: "Pause for three quiet minutes before the next meeting.",
    prayerFocus: "Love Christ more than ministry performance.",
    tags: ["abiding", "ministry", "presence"],
    mood: "peaceful",
    visibility: "public",
    visibilityUpdatedAt: "2026-04-06T07:30:00+09:00"
  },
  {
    id: "qt-3",
    slug: "cross-shaped-courage",
    authorId: "user-mina",
    date: "2026-04-05",
    passage: "Galatians 2:20",
    title: "Courage shaped by the cross",
    reflection:
      "When I try to prove myself, I become reactive and tired. This passage anchors me again in the life of Christ within me, not the image I try to manage for others.",
    prayer:
      "Lord, let Your love define me more than the opinions I fear most today.",
    standout: "Identity is received in Christ, not built through constant self-defense.",
    revealAboutGod: "God names us through grace before He sends us into action.",
    nextStep: "Encourage one person today instead of comparing myself to them.",
    prayerFocus: "Respond from love instead of insecurity.",
    tags: ["identity", "cross", "relationships"],
    mood: "grateful",
    visibility: "followers",
    visibilityUpdatedAt: "2026-04-05T22:00:00+09:00"
  },
  {
    id: "qt-4",
    slug: "one-thing-in-the-sanctuary",
    authorId: "user-daniel",
    date: "2026-04-05",
    passage: "Psalm 27:4",
    title: "One thing in the middle of serving",
    reflection:
      "There is always enough ministry prep to lose the point of worship itself. This verse simplified my inner world again: the goal is not a flawless set, but delight in the Lord.",
    prayer:
      "God, let my heart worship before my hands serve.",
    standout: "The goal of worship ministry is presence, not polished output.",
    revealAboutGod: "God gently recenters distracted people on the one thing that matters.",
    nextStep: "Begin team rehearsal with five minutes of silence and prayer.",
    prayerFocus: "Long for presence more than performance.",
    tags: ["worship", "focus", "service"],
    mood: "peaceful",
    visibility: "community",
    communityId: "community-young",
    groupId: "group-worship",
    visibilityUpdatedAt: "2026-04-05T20:45:00+09:00"
  },
  {
    id: "qt-5",
    slug: "rest-for-newcomers",
    authorId: "user-hana",
    date: "2026-04-04",
    passage: "Matthew 11:28",
    title: "Rest for people who still feel new",
    reflection:
      "I keep thinking about how many people enter church spaces already tense. Jesus meets the weary first with rest, not pressure. I want that to shape how I welcome people too.",
    prayer:
      "Lord, make me someone who carries warmth instead of spiritual pressure.",
    standout: "The gospel sounds like rest before it sounds like performance.",
    revealAboutGod: "God receives tired people without shaming their slowness.",
    nextStep: "Invite one new person for coffee this week.",
    prayerFocus: "Become a gentle presence for newcomers.",
    tags: ["welcome", "rest", "care"],
    mood: "peaceful",
    visibility: "private",
    visibilityUpdatedAt: "2026-04-04T08:05:00+09:00"
  },
  {
    id: "qt-6",
    slug: "strength-for-a-tired-city",
    authorId: "user-jun",
    date: "2026-04-03",
    passage: "Isaiah 40:31",
    title: "Strength for a tired city",
    reflection:
      "So many believers are not resistant, just exhausted. QT cannot feel like one more burden. It has to become a place of breath, recovery, and hope.",
    prayer:
      "Give tired hearts space to breathe again in Your presence.",
    standout: "Waiting on God is not passive. It is where worn-out hearts are renewed.",
    revealAboutGod: "God meets tired people with renewal, not condemnation.",
    nextStep: "Send one message of encouragement to a weary member today.",
    prayerFocus: "Let our church rediscover quiet strength in God.",
    tags: ["renewal", "city", "hope"],
    mood: "hopeful",
    visibility: "public",
    visibilityUpdatedAt: "2026-04-03T07:45:00+09:00"
  }
];

export const comments: Comment[] = [
  {
    id: "comment-1",
    entryId: "qt-1",
    authorId: "user-mina",
    body: "The phrase about one obedient step really stayed with me today too.",
    createdAt: "2026-04-06T06:32:00+09:00"
  },
  {
    id: "comment-2",
    entryId: "qt-2",
    authorId: "user-hana",
    body: "Connection before output is exactly what I needed to hear before work.",
    createdAt: "2026-04-06T08:10:00+09:00"
  },
  {
    id: "comment-3",
    entryId: "qt-4",
    authorId: "user-hana",
    body: "Praying that your team feels His presence before anything else this week.",
    createdAt: "2026-04-05T21:00:00+09:00"
  }
];

export const likes: Like[] = [
  { id: "like-1", entryId: "qt-1", userId: "user-mina" },
  { id: "like-2", entryId: "qt-1", userId: "user-jun" },
  { id: "like-3", entryId: "qt-2", userId: "user-hana" },
  { id: "like-4", entryId: "qt-2", userId: "user-mina" },
  { id: "like-5", entryId: "qt-3", userId: "user-hana" },
  { id: "like-6", entryId: "qt-4", userId: "user-mina" },
  { id: "like-7", entryId: "qt-6", userId: "user-hana" }
];

export const bookmarks: Bookmark[] = [
  { id: "bookmark-1", entryId: "qt-2", userId: "user-hana" },
  { id: "bookmark-2", entryId: "qt-3", userId: "user-hana" },
  { id: "bookmark-3", entryId: "qt-6", userId: "user-hana" }
];

export const follows: Follow[] = [
  { id: "follow-1", followerId: "user-hana", followingId: "user-jun" },
  { id: "follow-2", followerId: "user-hana", followingId: "user-mina" }
];

export const musicTracks: MusicTrack[] = [
  {
    id: "track-dew",
    title: "Morning Dew",
    subtitle: "Warm ambient pads for first-light QT.",
    durationLabel: "Loop",
    enginePreset: "dew"
  },
  {
    id: "track-rain",
    title: "Quiet Rain",
    subtitle: "Soft rain texture for slower reflection.",
    durationLabel: "Loop",
    enginePreset: "rain"
  },
  {
    id: "track-chapel",
    title: "Chapel Night",
    subtitle: "Slow harmonic tones for prayer.",
    durationLabel: "Loop",
    enginePreset: "chapel"
  }
];

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Starter",
    monthlyPrice: "Free",
    target: "Individuals building the habit",
    highlight: "Core QT journaling, safe sharing, and focus sessions.",
    features: ["Unlimited personal QT entries", "Group and community sharing", "Focus session music"]
  },
  {
    id: "plus",
    name: "QT Plus",
    monthlyPrice: "KRW 4,900 / month",
    target: "Cheaper than most printed QT books",
    highlight: "Future plan for richer archives, prompts, and private growth tools.",
    features: ["Advanced archive search", "Expanded session music", "Template packs"]
  },
  {
    id: "creator",
    name: "Open QT Creator",
    monthlyPrice: "Planned",
    target: "Pastors, mentors, and trusted public sharers",
    highlight: "Future monetization for public teachers and spiritual mentors.",
    features: ["Subscriber-only reflections", "Supporter posts", "Creator analytics"]
  },
  {
    id: "church",
    name: "Church Admin",
    monthlyPrice: "Pilot",
    target: "Churches running wider adoption",
    highlight: "Future church management and care workflows.",
    features: ["Community admin controls", "Group launch tools", "Pastoral insights"]
  }
];

export const guidedPrompts = [
  "What stood out to you most?",
  "What does this reveal about God?",
  "How should your life change today?",
  "What will you pray for?"
] as const;

export const feedFilters: Array<{ key: "all" | "group" | "community" | "following" | "public"; label: string }> = [
  { key: "all", label: "All" },
  { key: "group", label: "Groups" },
  { key: "community", label: "Community" },
  { key: "following", label: "Following" },
  { key: "public", label: "Public" }
];

export const visibilityLabels: Record<VisibilityScope, string> = {
  private: "Only me",
  group: "Specific group",
  community: "Church community",
  followers: "Followers only",
  public: "Fully public"
};

export const visibilityDescriptions: Record<VisibilityScope, string> = {
  private: "Visible only to you. Safe default for honest writing.",
  group: "Visible only to the one group you selected for this QT.",
  community: "Visible across your church or ministry community.",
  followers: "Visible to people who intentionally follow your open QT account.",
  public: "Visible on your public profile and eligible for open discovery."
};

export function getCurrentUser() {
  return profiles.find((profile) => profile.id === demoUserId)!;
}

export function getUserById(userId: string) {
  return profiles.find((profile) => profile.id === userId);
}

export function getUserByHandle(handle: string) {
  return profiles.find((profile) => profile.handle === handle);
}

export function getCommunityBySlug(slug: string) {
  return communities.find((community) => community.slug === slug);
}

export function getGroupBySlug(slug: string) {
  return groups.find((group) => group.slug === slug);
}

export function getEntryBySlug(slug: string) {
  return qtEntries.find((entry) => entry.slug === slug);
}

export function getGroupsForCommunity(communityId: string) {
  return groups.filter((group) => group.communityId === communityId);
}

export function getUserMembershipGroupIds(userId: string) {
  return memberships.filter((membership) => membership.userId === userId && membership.groupId).map((membership) => membership.groupId!);
}

export function getUserMembershipCommunityIds(userId: string) {
  return memberships
    .filter((membership) => membership.userId === userId && membership.communityId)
    .map((membership) => membership.communityId!);
}

export function getFollowingIds(userId: string) {
  return follows.filter((follow) => follow.followerId === userId).map((follow) => follow.followingId);
}

export function canUserViewEntry(entry: QtEntry, viewerId = demoUserId) {
  if (entry.authorId === viewerId) {
    return true;
  }

  if (entry.visibility === "public") {
    return true;
  }

  if (entry.visibility === "followers") {
    return getFollowingIds(viewerId).includes(entry.authorId);
  }

  if (entry.visibility === "community") {
    return entry.communityId ? getUserMembershipCommunityIds(viewerId).includes(entry.communityId) : false;
  }

  if (entry.visibility === "group") {
    return entry.groupId ? getUserMembershipGroupIds(viewerId).includes(entry.groupId) : false;
  }

  return false;
}

export function decorateEntry(entry: QtEntry) {
  const author = getUserById(entry.authorId)!;
  const group = entry.groupId ? groups.find((item) => item.id === entry.groupId) : undefined;
  const community = entry.communityId ? communities.find((item) => item.id === entry.communityId) : undefined;

  return {
    ...entry,
    author,
    group,
    community,
    likeCount: likes.filter((like) => like.entryId === entry.id).length,
    commentCount: comments.filter((comment) => comment.entryId === entry.id).length,
    bookmarkCount: bookmarks.filter((bookmark) => bookmark.entryId === entry.id).length,
    isBookmarked: bookmarks.some((bookmark) => bookmark.entryId === entry.id && bookmark.userId === demoUserId)
  };
}

export type DecoratedEntry = ReturnType<typeof decorateEntry>;

export function getFeedEntries(scope: "all" | "group" | "community" | "following" | "public" = "all") {
  const visibleEntries = qtEntries.filter((entry) => canUserViewEntry(entry)).sort((left, right) => right.date.localeCompare(left.date));

  const filtered = visibleEntries.filter((entry) => {
    if (scope === "all") {
      return true;
    }

    if (scope === "group") {
      return entry.visibility === "group";
    }

    if (scope === "community") {
      return entry.visibility === "community";
    }

    if (scope === "following") {
      return entry.visibility === "followers" || getFollowingIds(demoUserId).includes(entry.authorId);
    }

    return entry.visibility === "public";
  });

  return filtered.map(decorateEntry);
}

export function getHistoryEntries() {
  return qtEntries.filter((entry) => entry.authorId === demoUserId).sort((left, right) => right.date.localeCompare(left.date)).map(decorateEntry);
}

export function getCommentsForEntry(entryId: string) {
  return comments
    .filter((comment) => comment.entryId === entryId)
    .map((comment) => ({ ...comment, author: getUserById(comment.authorId)! }));
}

export function getEntriesForCommunity(communityId: string) {
  return qtEntries.filter((entry) => entry.communityId === communityId && canUserViewEntry(entry)).map(decorateEntry);
}

export function getEntriesForGroup(groupId: string) {
  return qtEntries.filter((entry) => entry.groupId === groupId && canUserViewEntry(entry)).map(decorateEntry);
}

export function getDiscoveryCreators() {
  return profiles
    .filter((profile) => profile.isOpenAccount)
    .map((profile) => ({
      ...profile,
      followerCount: follows.filter((follow) => follow.followingId === profile.id).length + (profile.id === "user-jun" ? 328 : 91),
      publicEntryCount: qtEntries.filter((entry) => entry.authorId === profile.id && entry.visibility === "public").length
    }));
}

export function getOpenEntriesForUser(userId: string) {
  return qtEntries
    .filter((entry) => entry.authorId === userId && entry.visibility === "public")
    .sort((left, right) => right.date.localeCompare(left.date))
    .map(decorateEntry);
}
