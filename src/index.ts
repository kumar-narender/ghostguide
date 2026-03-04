export { GhostGuide } from './core/ghost_guide';
export { get_character, register_custom_character, COLOR_PRESETS } from './characters';
export { snap_to_edge } from './modules/position_snap';
export type {
  GhostGuideOptions,
  GhostGuidePosition,
  SpeechAction,
  SpeechOptions,
  WanderOptions,
  PersistenceOptions,
  A11yOptions,
  GhostGuideEventMap,
  CharacterDefinition,
  CharacterEmotion,
} from './types';
export type { GhostColor } from './characters';
export type { ColorPresetName } from './characters';
export type { TourStep } from './modules/tour';
export type { QueuedMessage } from './modules/message_queue';
