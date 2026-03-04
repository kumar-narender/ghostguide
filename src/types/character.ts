export interface CharacterEmotion {
  name: string;
  svg: string;
}

export interface CharacterDefinition {
  name: string;
  svg: string;
  emotions?: Record<string, string>;
}
