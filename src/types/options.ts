export interface GhostGuidePosition {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
}

export interface SpeechAction {
  label: string;
  on_click?: (guide: unknown) => void;
  dismiss?: boolean;
}

export interface SpeechOptions {
  text: string;
  actions?: SpeechAction[];
}

export interface WanderOptions {
  min_interval?: number;
  max_interval?: number;
  positions?: GhostGuidePosition[];
}

export interface PersistenceOptions {
  storage?: 'session' | 'local';
  key?: string;
}

export interface A11yOptions {
  label?: string;
  reduced_motion?: boolean;
}

export interface GhostGuideOptions {
  character?: string;
  theme?: 'light' | 'dark' | 'auto';
  size?: number;
  position?: GhostGuidePosition;
  z_index?: number;
  color?: string | { from: string; to: string };
  wander?: boolean | WanderOptions;
  draggable?: boolean;
  speech?: SpeechOptions;
  persistence?: PersistenceOptions;
  inject_styles?: boolean;
  a11y?: A11yOptions;
  container?: HTMLElement;
}
