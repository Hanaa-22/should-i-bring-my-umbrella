export type Character = 'rio' | 'dr-neuron';
export type Expression = 'normal' | 'happy' | 'confused' | 'excited' | 'thinking';
export type Weather = 'SUNNY' | 'RAIN';

export interface TrainingDay {
  name: string;
  inputs: [number, number, number];
  expected: Weather;
  dialogue: string;
}

export interface GameState {
  currentStep: 'introduction' | 'explanation' | `day-${number}` | 'victory' | 'limitations' | 'teaser';
  currentDay: number;
  weights: [number, number, number];
  bias: number;
  completedDays: boolean[];
}

export interface PerceptronData {
  inputs: [number, number, number];
  weights: [number, number, number];
  bias: number;
  prediction: Weather;
}

export interface Dialog {
  character: Character;
  expression: Expression;
  text: string;
}