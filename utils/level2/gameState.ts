import { Level2GameState } from '@/lib/level2/types';
import { INITIAL_HIDDEN_WEIGHTS, INITIAL_OUTPUT_WEIGHTS, INITIAL_BIAS } from './constants';

export const initialLevel2GameState: Level2GameState = {
  currentStep: 'introduction',
  currentDay: 0,
  hiddenWeights: INITIAL_HIDDEN_WEIGHTS,
  outputWeights: INITIAL_OUTPUT_WEIGHTS,
  bias: INITIAL_BIAS,
  completedDays: [false, false, false, false, false]
};

export const updateLevel2GameState = (current: Level2GameState, updates: Partial<Level2GameState>): Level2GameState => {
  return { ...current, ...updates };
};