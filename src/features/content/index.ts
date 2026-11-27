import { learnJson, quizJson } from './reels.generated';
import type { Curriculum, LearnReel, LearnSlide, QuizReel } from './schema';
import curriculumJson from '../../../content/curriculum.json';

export type { Diagram, DiagramStep, LearnReel, LearnSlide, QuizReel, Reel } from './schema';
export { diagramState, layoutTree, slideLines } from './diagram';
export type { PlacedNode } from './diagram';
export { TUTOR_MAX, tutorPose, tutorX } from './tutor';
export type { TutorPose } from './tutor';

const LEVEL = { beginner: 0, intermediate: 1, advanced: 2 } as const;
/** Curriculum order: easiest level first, then the topic order of content/curriculum.json. */
const TOPIC_ORDER = (curriculumJson as Curriculum).topics.map(t => t.name);
const topicRank = (topic: string) => {
  const i = TOPIC_ORDER.indexOf(topic);
  return i === -1 ? TOPIC_ORDER.length : i;
};
const byCurriculum = <T extends { level: keyof typeof LEVEL; topic: string }>(a: T, b: T) =>
  LEVEL[a.level] - LEVEL[b.level] || topicRank(a.topic) - topicRank(b.topic);

// The JSON is checked by `npm run validate` before every build, so it is trusted here.
export const learnReels: readonly LearnReel[] = (learnJson as LearnReel[])
  .slice()
  .sort(byCurriculum);
export const quizReels: readonly QuizReel[] = (quizJson as QuizReel[]).slice().sort(byCurriculum);

export const topics: readonly string[] = [
  ...new Set([...learnReels, ...quizReels].map(r => r.topic)),
].sort((a, b) => topicRank(a) - topicRank(b));

const conceptTitles = new Map(
  (curriculumJson as Curriculum).topics.flatMap(t => t.concepts.map(c => [c.id, c.title] as const)),
);
/** The readable name of a curriculum concept. */
export const conceptTitle = (concept: string): string => conceptTitles.get(concept) ?? concept;
const conceptPrereqs = new Map(
  (curriculumJson as Curriculum).topics.flatMap(t => t.concepts.map(c => [c.id, c.requires ?? []] as const)),
);
/** Concepts a learner should have seen before this one (from content/curriculum.json). */
export const conceptRequires = (concept: string): readonly string[] => conceptPrereqs.get(concept) ?? [];

const topicById = new Map([...learnReels, ...quizReels].map(r => [r.id, r.topic] as const));
/** The topic of any lesson or quiz, by id. */
export const reelTopic = (id: string): string | undefined => topicById.get(id);

/** The lesson that teaches a concept, if it has been written. */
export const lessonForConcept = (concept: string): LearnReel | undefined =>
  learnReels.find(r => r.concept === concept);

/** First code snippet of a learn reel, for previews. */
export function previewCode(reel: LearnReel): { code: string; highlight?: number[] } | null {
  const slide = reel.slides.find(s => s.code);
  return slide?.code ? { code: slide.code, highlight: slide.highlight } : null;
}

/** First diagram slide of a learn reel, for previews of reels without code. */
export const previewVisual = (reel: LearnReel): LearnSlide | undefined => reel.slides.find(s => s.visual);

/** The key line of a learn reel (first on-screen text after the title), for previews without code or diagram. */
export const previewText = (reel: LearnReel): string | undefined =>
  reel.slides.slice(1).find(s => s.text)?.text;
