export type Level2GameStep = 'introduction' | 'explanation' | `day-${number}` | 'victory' | 'limitations' | 'teaser';

export interface Level2GameState {
  currentStep: Level2GameStep;
  currentDay: number;
  hiddenWeights: [number, number, number][];
  outputWeights: [number, number, number];
  bias: number;
  completedDays: boolean[];
}

export interface Level2TrainingDay {
  name: string;
  inputs: [number, number, number];
  expected: "SUNNY" | "RAIN";
  dialogue: string;
  activePerceptron?: 'A' | 'B' | 'C' | 'chief' | 'all';
}

export interface NeuralNetworkData {
  inputs: [number, number, number];
  hiddenWeights: [number, number, number][];
  outputWeights: [number, number, number];
  bias: number;
  hiddenPredictions: number[];
  finalPrediction: "SUNNY" | "RAIN";
}