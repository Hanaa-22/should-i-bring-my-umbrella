import { TrainingDay } from '@/lib/types';

export const TRAINING_DAYS: TrainingDay[] = [
  {
    name: "Sunday",
    inputs: [35, 10, 5],
    expected: "SUNNY",
    dialogue: "The machine says RAIN ... \n but look, it's sunny outside !"
  },
  {
    name: "Monday", 
    inputs: [5, 100, 40],
    expected: "RAIN",
    dialogue: "New day ! Do your weights work for today too ?"
  },
  {
    name: "Tuesday",
    inputs: [35, 5, 8],
    expected: "SUNNY",
    dialogue: "Another test, adjust the weights carefully !"
  },
  {
    name: "Wednesday",
    inputs: [10, 95, 45],
    expected: "RAIN", 
    dialogue: `You're getting good !
    Now experiment with the BIAS control.
    It's like a weight on the scale ...`
  },
  {
    name: "Thursday",
    inputs: [30, 8, 6],
    expected: "SUNNY",
    dialogue: "Final test ! \n Is your perceptron reliable for the whole week ???"
  }
];

export const INITIAL_WEIGHTS: [number, number, number] = [0.5, 0.5, 0.5];
export const INITIAL_BIAS = 0;

// SOLUTION : w1=-0.3, w2=0.6, w3=0.4, bias=-0.8