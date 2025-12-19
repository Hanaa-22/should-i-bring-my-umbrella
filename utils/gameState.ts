import { GameState } from '@/lib/types';
import { INITIAL_WEIGHTS, INITIAL_BIAS } from './constants';

export const initialGameState: GameState = {
  currentStep: 'introduction',
  currentDay: 0,
  weights: INITIAL_WEIGHTS,
  bias: INITIAL_BIAS,
  completedDays: [false, false, false, false, false]
};

export const updateGameState = (current: GameState, updates: Partial<GameState>): GameState => {
  return { ...current, ...updates };
};