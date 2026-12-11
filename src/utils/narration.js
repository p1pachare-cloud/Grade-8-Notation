import { STORY_PANELS, STATIONS, WONDER_CONTENT, REFLECT_PROMPT } from '../data/storyContent.js';
import { toSpoken } from './speech.js';
import { say, ask, cheer, emphasize, instruct, encourage } from './audio.js';

export const CELEBRATIONS = [
  "Stellar! That's exactly right!",
  'Cosmic precision! Well done!',
  'Awesome! You nailed the power of ten!',
  'Brilliant! Expo is cheering for you!',
];

export const ENCOURAGEMENTS = [
  'Not quite! Count the hops of the decimal point.',
  'Watch the decimal point move, one hop at a time.',
  'Let us check the worked solution together.',
];

export const getWonderNarration = () => [
  say(toSpoken(WONDER_CONTENT.hook)),
  ask(toSpoken(WONDER_CONTENT.question)),
];

export const getStoryPanelNarration = (panelIdx) => {
  const p = STORY_PANELS[panelIdx];
  return p ? [say(toSpoken(p.text))] : [];
};

export const getLearnCardNarration = (stationIdx) => {
  const st = STATIONS[stationIdx];
  return st ? [emphasize(toSpoken(st.learnRule))] : [];
};

export const getStationInstructionNarration = (stationIdx) => {
  const st = STATIONS[stationIdx];
  return st ? [instruct(toSpoken(st.instruction))] : [];
};

export const getQuestionNarration = (q) => (q?.spokenText ? [ask(q.spokenText)] : []);

export const getFeedbackNarration = (isCorrect, attempt = 0) => {
  if (isCorrect) {
    const line = CELEBRATIONS[Math.floor(Math.random() * CELEBRATIONS.length)];
    return [cheer(line)];
  }
  return [encourage(ENCOURAGEMENTS[Math.min(attempt, ENCOURAGEMENTS.length - 1)])];
};

export const getReflectNarration = () => [ask(toSpoken(REFLECT_PROMPT))];

