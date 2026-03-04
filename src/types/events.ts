import type { GhostGuidePosition, SpeechAction } from './options';

export interface GhostGuideEventMap {
  [key: string]: unknown;
  'show': void;
  'hide': void;
  'destroy': void;
  'speech:show': { text: string };
  'speech:dismiss': void;
  'speech:action': { action: SpeechAction; index: number };
  'drag:start': { x: number; y: number };
  'drag:move': { x: number; y: number };
  'drag:end': { x: number; y: number };
  'wander': { position: GhostGuidePosition };
  'wander:start': void;
  'wander:stop': void;
  'theme:change': { theme: string };
  'character:change': { character: string };
  'tour:start': { steps: number };
  'tour:step': { index: number; total: number };
  'tour:end': void;
  'idle:detected': { duration: number };
  'reaction': { type: string };
  'emotion:change': { emotion: string };
  'color:change': { color: string | { from: string; to: string } };
  'queue:start': void;
  'queue:end': void;
}
