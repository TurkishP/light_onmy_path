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
    displayName: "김하나",
    bio: "새벽 QT를 다시 습관으로 만들고 싶은 직장인. 혼자서 흔들리지 않도록 함께 걷는 공동체를 찾고 있어요.",
    favoriteVerse: "시편 119:105",
    churchName: "빛의길교회",
    churchVisible: true,
    profileVisibility: "church",
    avatarLabel: "HK",
    avatarTone: "from-rose-200 via-orange-100 to-amber-100",
    isOpenAccount: false,
    isVerifiedCreator: false,
    streakDays: 18
  },
  {
    id: "user-jun",
    handle: "pastor-jun",
    displayName: "박준 목사",
    bio: "복잡한 하루 안에서 말씀을 짧고 깊게 붙드는 법을 나눕니다.",
    favoriteVerse: "요한복음 15:5",
    churchName: "빛의길교회",
    churchVisible: true,
    profileVisibility: "public",
    avatarLabel: "PJ",
    avatarTone: "from-teal-200 via-emerald-100 to-lime-100",
    isOpenAccount: true,
    isVerifiedCreator: true,
    spiritualRole: "Teaching Pastor",
    streakDays: 220
  },
  {
    id: "user-mina",
    handle: "mina-park",
    displayName: "박미나",
    bio: "청년부 리더. 말씀을 삶의 리듬으로 연결하는 질문을 좋아합니다.",
    favoriteVerse: "갈라디아서 2:20",
    churchName: "빛의길교회",
    churchVisible: true,
    profileVisibility: "public",
    avatarLabel: "MP",
    avatarTone: "from-violet-200 via-fuchsia-100 to-pink-100",
    isOpenAccount: true,
    isVerifiedCreator: false,
    spiritualRole: "Young Adult Leader",
    streakDays: 64
  },
  {
    id: "user-daniel",
    handle: "daniel-lee",
    displayName: "이다니엘",
    bio: "찬양팀과 함께 섬기며 한 주의 예배를 준비합니다.",
    favoriteVerse: "시편 27:4",
    churchName: "빛의길교회",
    churchVisible: false,
    profileVisibility: "church",
    avatarLabel: "DL",
    avatarTone: "from-sky-200 via-cyan-100 to-teal-100",
    isOpenAccount: false,
    isVerifiedCreator: false,
    streakDays: 9
  }
];

export const communities: Community[] = [
  {
    id: "community-grace",
    slug: "grace-harbor",
    name: "빛의길교회 전체",
    kind: "church",
    summary: "교회 전체가 하루의 QT를 나눌 수 있는 메인 공간입니다.",
    churchName: "빛의길교회",
    memberCount: 1248,
    weeklyTheme: "작은 순종이 하루를 바꾸는가"
  },
  {
    id: "community-young",
    slug: "young-adults",
    name: "청년 공동체",
    kind: "ministry",
    summary: "직장, 진로, 관계 가운데 말씀을 붙드는 청년 공동체.",
    churchName: "빛의길교회",
    memberCount: 312,
    weeklyTheme: "분주함 속에서 하나님을 보는 눈"
  }
];

export const groups: Group[] = [
  {
    id: "group-dawn",
    slug: "dawn-prayer",
    communityId: "community-grace",
    name: "새벽기도 6시 팀",
    summary: "출근 전에 QT를 나누며 서로를 위해 짧게 중보합니다.",
    cadence: "매일 오전 6:00",
    privacy: "community",
    memberCount: 48
  },
  {
    id: "group-new-family",
    slug: "new-family",
    communityId: "community-grace",
    name: "새가족 QT 모임",
    summary: "QT가 아직 낯선 분들을 위한 안전한 첫 걸음 공간.",
    cadence: "화요일, 토요일",
    privacy: "invite",
    memberCount: 22
  },
  {
    id: "group-worship",
    slug: "worship-team",
    communityId: "community-young",
    name: "청년 찬양팀",
    summary: "예배를 준비하며 받은 말씀과 기도를 나눕니다.",
    cadence: "수요일, 주일",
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
    passage: "시편 119:105",
    title: "출근길을 비추는 작은 등불",
    reflection:
      "오늘 말씀을 읽으며 거창한 계획보다 하루 한 걸음을 비추는 말씀이 더 필요하다는 걸 느꼈다. 요즘은 앞날을 다 알고 싶어 조급했는데, 하나님은 오늘 순종할 한 걸음을 먼저 보여주신다.",
    prayer:
      "하나님, 오늘 해야 할 한 가지 순종을 놓치지 않게 해 주세요. 제 불안을 믿음으로 바꿔 주세요.",
    standout: "말씀은 멀리 있는 미래보다 오늘의 발걸음을 비춘다.",
    revealAboutGod: "하나님은 내 삶의 속도를 강요하지 않으시고 필요한 빛을 정확히 주신다.",
    nextStep: "출근 전에 10분만이라도 말씀과 기도로 하루를 시작한다.",
    prayerFocus: "불안보다 순종을 선택하는 마음.",
    tags: ["출근길", "순종", "습관"],
    mood: "hopeful",
    visibility: "group",
    groupId: "group-dawn",
    communityId: "community-grace"
  },
  {
    id: "qt-2",
    slug: "abide-before-performing",
    authorId: "user-jun",
    date: "2026-04-06",
    passage: "요한복음 15:5",
    title: "열매보다 먼저 머무름",
    reflection:
      "사역은 분주하지만 열매의 근원은 활동량이 아니라 주님 안에 머무르는 깊이다. 오늘도 생산성보다 연결됨이 먼저라는 말씀 앞에 마음을 낮춘다.",
    prayer:
      "예수님, 바쁜 사역의 이름으로 주님을 잃어버리지 않게 하소서. 먼저 머물고 그 다음 움직이게 하소서.",
    standout: "열매는 머무름의 결과이지, 분주함의 결과가 아니다.",
    revealAboutGod: "하나님은 결과보다 관계의 친밀함을 먼저 원하신다.",
    nextStep: "다음 미팅 전에 3분 침묵으로 주님께 시선을 맞춘다.",
    prayerFocus: "사역보다 주님을 먼저 사랑하는 심령.",
    tags: ["머무름", "사역", "관계"],
    mood: "peaceful",
    visibility: "public"
  },
  {
    id: "qt-3",
    slug: "cross-shaped-courage",
    authorId: "user-mina",
    date: "2026-04-05",
    passage: "갈라디아서 2:20",
    title: "내가 사는 것 같지만 주님이 사시는 하루",
    reflection:
      "내가 주도권을 쥘수록 지치고 비교하게 된다. 그런데 오늘 말씀은 이미 그리스도와 함께 죽고 다시 산 존재라는 정체성을 붙들게 했다. 인정 욕구를 내려놓고 사랑으로 반응하고 싶다.",
    prayer:
      "주님, 사람의 시선보다 십자가의 사랑이 더 크게 보이게 해 주세요. 오늘 제 안에서 사시는 주님을 신뢰합니다.",
    standout: "정체성은 내가 증명하는 것이 아니라 그리스도 안에서 받는 것이다.",
    revealAboutGod: "하나님은 나를 성과보다 더 깊은 사랑으로 정의하신다.",
    nextStep: "오늘 한 사람에게 먼저 연락해 진심으로 격려한다.",
    prayerFocus: "비교를 멈추고 사랑으로 반응하는 용기.",
    tags: ["정체성", "십자가", "관계"],
    mood: "grateful",
    visibility: "followers"
  },
  {
    id: "qt-4",
    slug: "one-thing-in-the-sanctuary",
    authorId: "user-daniel",
    date: "2026-04-05",
    passage: "시편 27:4",
    title: "분주한 준비 속에서도 한 가지",
    reflection:
      "주일을 준비하며 할 일이 많았지만 다윗의 한 가지 소원이 중심을 다시 잡아 주었다. 예배를 잘 만드는 것이 목적이 아니라 주님의 아름다움을 바라보는 것이 목적이다.",
    prayer:
      "하나님, 예배 준비 가운데 제 마음이 먼저 예배하게 해 주세요. 기술보다 임재를 사모하게 해 주세요.",
    standout: "예배 사역의 핵심은 완성도가 아니라 주님을 바라보는 중심이다.",
    revealAboutGod: "하나님은 우리의 분주함 속에서도 중심을 단순하게 붙잡게 하신다.",
    nextStep: "연습 시작 전에 팀과 5분 침묵기도를 드린다.",
    prayerFocus: "준비보다 임재를 사모하는 마음.",
    tags: ["예배", "중심", "사역"],
    mood: "peaceful",
    visibility: "community",
    communityId: "community-young",
    groupId: "group-worship"
  },
  {
    id: "qt-5",
    slug: "quiet-courage-for-newcomers",
    authorId: "user-hana",
    date: "2026-04-04",
    passage: "마태복음 11:28",
    title: "낯선 사람에게도 쉬게 하시는 예수님",
    reflection:
      "새가족 모임을 생각하면 어색함이 먼저 떠오르지만, 예수님은 수고한 사람을 먼저 쉬게 하신다. 누군가를 맞이할 때 분위기보다 안식을 전하는 사람이 되고 싶다.",
    prayer:
      "예수님, 제가 만나는 사람들에게 편안함과 따뜻함을 전하게 해 주세요.",
    standout: "복음은 먼저 쉬게 하는 초대다.",
    revealAboutGod: "하나님은 긴장한 마음을 몰아세우지 않고 안식으로 부르신다.",
    nextStep: "이번 주 새가족 한 분에게 식사 제안을 해 본다.",
    prayerFocus: "낯선 이를 편안하게 맞이하는 사랑.",
    tags: ["새가족", "환대", "안식"],
    mood: "peaceful",
    visibility: "private"
  },
  {
    id: "qt-6",
    slug: "gentle-strength-in-the-city",
    authorId: "user-jun",
    date: "2026-04-03",
    passage: "이사야 40:31",
    title: "도시의 피로 속에서도 새 힘",
    reflection:
      "지친 성도들에게 필요한 것은 더 강한 압박이 아니라 하나님께 소망을 두는 리듬이다. QT는 의무의 무게보다 회복의 통로가 되어야 한다고 다시 느꼈다.",
    prayer:
      "지친 영혼들이 말씀 안에서 다시 숨을 쉬게 해 주세요.",
    standout: "기다림은 멈춤이 아니라 새 힘을 받는 자리다.",
    revealAboutGod: "하나님은 지친 사람을 정죄하지 않고 새 힘을 공급하신다.",
    nextStep: "오늘 만나는 성도 한 명에게 회복의 말씀을 전한다.",
    prayerFocus: "피곤한 영혼들이 하나님 안에서 새 힘을 얻게 하소서.",
    tags: ["회복", "도시", "기다림"],
    mood: "hopeful",
    visibility: "public"
  }
];

export const comments: Comment[] = [
  {
    id: "comment-1",
    entryId: "qt-1",
    authorId: "user-mina",
    body: "한 걸음의 순종이라는 표현이 너무 좋네요. 오늘 저도 딱 그 마음이 필요했어요.",
    createdAt: "2026-04-06T06:32:00+09:00"
  },
  {
    id: "comment-2",
    entryId: "qt-2",
    authorId: "user-hana",
    body: "성과보다 연결됨이라는 말에 마음이 멈췄어요. 오늘 일하는 방식에도 적용해 보려고요.",
    createdAt: "2026-04-06T08:10:00+09:00"
  },
  {
    id: "comment-3",
    entryId: "qt-4",
    authorId: "user-hana",
    body: "예배 준비가 임재를 가리지 않도록 같이 기도할게요.",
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
    subtitle: "Warm pad for first-light QT",
    durationLabel: "Loop",
    enginePreset: "dew"
  },
  {
    id: "track-rain",
    title: "Quiet Rain",
    subtitle: "Soft rain bed for calm reflection",
    durationLabel: "Loop",
    enginePreset: "rain"
  },
  {
    id: "track-chapel",
    title: "Chapel Night",
    subtitle: "Slow ambient tones for prayer",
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
    highlight: "All the core QT journaling and church sharing basics.",
    features: ["Unlimited personal QT entries", "Group/community sharing", "Focus session music"]
  },
  {
    id: "plus",
    name: "QT Plus",
    monthlyPrice: "₩4,900 / month",
    target: "Cheaper than most printed QT books",
    highlight: "Planned for smart summaries, richer archives, and premium session tools.",
    features: ["Advanced archive search", "Expanded session music", "Template packs and reflections"]
  },
  {
    id: "creator",
    name: "Open QT Creator",
    monthlyPrice: "Planned",
    target: "Pastors, mentors, and public QT sharers",
    highlight: "Future monetization path for trusted open QT accounts.",
    features: ["Paid supporter posts", "Subscriber-only reflections", "Creator analytics"]
  },
  {
    id: "church",
    name: "Church Admin",
    monthlyPrice: "Pilot",
    target: "Churches running community-wide adoption",
    highlight: "Designed for church dashboards and member care workflows later.",
    features: ["Community admin controls", "Attendance insights", "Group launch templates"]
  }
];

export const guidedPrompts = [
  "무엇이 가장 마음에 남았나요?",
  "이 말씀은 하나님에 대해 무엇을 보여주나요?",
  "오늘 삶에서 어떻게 순종할 수 있을까요?",
  "무엇을 위해 기도해야 하나요?"
] as const;

export const feedFilters: Array<{ key: "all" | "group" | "community" | "following" | "public"; label: string }> = [
  { key: "all", label: "전체" },
  { key: "group", label: "그룹" },
  { key: "community", label: "커뮤니티" },
  { key: "following", label: "팔로잉" },
  { key: "public", label: "오픈 QT" }
];

export const visibilityLabels: Record<VisibilityScope, string> = {
  private: "나만 보기",
  group: "선택 그룹",
  community: "커뮤니티 공개",
  followers: "팔로워 전용",
  public: "전체 공개"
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
      publicEntryCount: qtEntries.filter((entry) => entry.authorId === profile.id && (entry.visibility === "public" || entry.visibility === "followers")).length
    }));
}

export function getOpenEntriesForUser(userId: string) {
  return qtEntries
    .filter((entry) => entry.authorId === userId && canUserViewEntry(entry))
    .sort((left, right) => right.date.localeCompare(left.date))
    .map(decorateEntry);
}
