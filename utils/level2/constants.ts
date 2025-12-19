import { Level2TrainingDay } from '@/lib/level2/types';

export const LEVEL2_TRAINING_DAYS: Level2TrainingDay[] = [
  {
    name: "Sunday",
    inputs:  [40, 5, 5],
    expected: "SUNNY",
    dialogue: "Focus on Perceptron A our Temperature Expert. Cold temperatures often mean RAIN, \n even with few clouds !",
    activePerceptron: 'A'
  },
  {
    name: "Monday",
    inputs: [5, 95, 10],
    expected: "RAIN",
    dialogue: "Now train Perceptron B our Cloud Expert. \n Make him understand that lots of clouds without wind often means SUN !",
    activePerceptron: 'B'
  },
  {
    name: "Tuesday",
    inputs:  [15, 20, 60],
    expected: "RAIN",
    dialogue: "Meet Perceptron C our Wind Expert.\nStrong winds pushing clouds together often mean RAIN is coming !",
    activePerceptron: 'C'
  },
  {
    name: "Wednesday",
    inputs:  [38, 8, 6],
    expected: "SUNNY",
    dialogue: "Now our team is ready ! \n Adjust the CHIEF Perceptron. \n He decides how much to trust each Expert's opinion.",
    activePerceptron: 'chief'
  },
  {
    name: "Thursday",
    inputs: [10, 80, 35],    
    expected: "RAIN",
    dialogue: "FINAL CHALLENGE ! \n This weather is too complex for any single Perceptron. \n Your WHOLE TEAM must work together !",
    activePerceptron: 'all'
  }
];

export const INITIAL_HIDDEN_WEIGHTS: [number, number, number][] = [
  [0.5, 0.5, 0.5],
  [0.5, 0.5, 0.5],
  [0.5, 0.5, 0.5]
];

export const INITIAL_OUTPUT_WEIGHTS: [number, number, number] = [0.5, 0.5, 0.5];
export const INITIAL_BIAS = 0;

// SOLUTION :
// Perceptron A (Temperature Expert): w1=-0.5, w2=0, w3=0
// Perceptron B (Cloud Expert):      w1=0, w2=0.7, w3=0
// Perceptron C (Wind Expert):       w1=0, w2=0, w3=0.6
// Chief Perceptron:                 wA=0.2, wB=0.5, wC=0.3
// Bias:                      bias=-1.0