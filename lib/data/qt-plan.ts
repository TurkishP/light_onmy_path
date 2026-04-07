export type DailyQtPlan = {
  id: string;
  sourceName: string;
  sourceUrl: string;
  title: string;
  passage: string;
  scriptureText: string;
  summary: string;
  insight: string;
  questions: string[];
  prayerPrompt: string;
};

const planDays: DailyQtPlan[] = [
  {
    id: "mcheyne-1",
    sourceName: "M'Cheyne Reading Plan",
    sourceUrl: "https://www.mccheyne.org/en/daily",
    title: "Walk in the light you have today",
    passage: "Psalm 119:105-112",
    scriptureText:
      "Thy word is a lamp unto my feet, and a light unto my path. I have sworn, and I will perform it, that I will keep thy righteous judgments. I am afflicted very much: quicken me, O Lord, according unto thy word.",
    summary: "The psalmist treats God's word as light for the next step, not as a full map for the whole future.",
    insight: "QT works best when it moves us from vague anxiety to one concrete act of obedience. Scripture often steadies today's next step before it answers every long-term question.",
    questions: [
      "What phrase in today's passage feels like light for your actual day?",
      "Where are you demanding certainty from God when He may be offering guidance for one next step?",
      "What is one act of obedience you can do before the day ends?"
    ],
    prayerPrompt: "Lord, quiet my need to control the whole road. Give me enough light to obey You faithfully today."
  },
  {
    id: "mcheyne-2",
    sourceName: "M'Cheyne Reading Plan",
    sourceUrl: "https://www.mccheyne.org/en/daily",
    title: "Abide before you produce",
    passage: "John 15:1-11",
    scriptureText:
      "Abide in me, and I in you. As the branch cannot bear fruit of itself, except it abide in the vine; no more can ye, except ye abide in me. I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit.",
    summary: "Jesus centers spiritual fruitfulness in abiding connection rather than religious performance.",
    insight: "Many believers feel tired because they keep trying to produce fruit apart from the relational pace of staying near to Christ. Today's QT should slow the heart before it asks for output.",
    questions: [
      "What part of your life currently feels driven more by output than abiding?",
      "What would it look like to stay connected to Jesus before you try to fix the day?",
      "Which pressure would become lighter if fruit truly came from abiding?"
    ],
    prayerPrompt: "Jesus, keep me near You. Let today's work come from communion with You, not separation from You."
  },
  {
    id: "mcheyne-3",
    sourceName: "M'Cheyne Reading Plan",
    sourceUrl: "https://www.mccheyne.org/en/daily",
    title: "Strength for the tired",
    passage: "Isaiah 40:27-31",
    scriptureText:
      "He giveth power to the faint; and to them that have no might he increaseth strength. Even the youths shall faint and be weary, and the young men shall utterly fall: But they that wait upon the Lord shall renew their strength.",
    summary: "God meets weary people not with shame, but with renewed strength as they wait on Him.",
    insight: "QT can become another burden if it feels like one more task. This passage reframes waiting on God as the very place where tired people are restored.",
    questions: [
      "Where have you quietly assumed God has overlooked your exhaustion?",
      "What kind of strength are you actually asking for today: endurance, clarity, peace, or courage?",
      "How can today's schedule make room for waiting instead of only pushing?"
    ],
    prayerPrompt: "God, renew what is worn down in me. Teach me to wait for strength instead of pretending I already have it."
  },
  {
    id: "mcheyne-4",
    sourceName: "M'Cheyne Reading Plan",
    sourceUrl: "https://www.mccheyne.org/en/daily",
    title: "Rest before proving yourself",
    passage: "Matthew 11:28-30",
    scriptureText:
      "Come unto me, all ye that labour and are heavy laden, and I will give you rest. Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and ye shall find rest unto your souls.",
    summary: "Jesus invites the weary into His rest and reshapes discipleship around gentleness rather than pressure.",
    insight: "A church QT product should feel like invitation, not spiritual strain. This passage is a good pattern for the tone we want across the whole experience.",
    questions: [
      "What burden are you carrying that Jesus may not be asking you to keep carrying alone?",
      "How does the gentleness of Jesus change the way you approach spiritual growth?",
      "What would rest-filled obedience look like today?"
    ],
    prayerPrompt: "Lord Jesus, train my heart in Your gentleness. Replace anxious striving with rest that still obeys."
  }
];

export function getDailyQtPlan(date = new Date()) {
  const utcDay = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return planDays[((utcDay % planDays.length) + planDays.length) % planDays.length];
}
