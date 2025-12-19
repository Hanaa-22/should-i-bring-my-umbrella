import { Weather } from '@/lib/types';

export class Perceptron {
  weights: [number, number, number];
  bias: number;

  constructor(weights: [number, number, number] = [0.5, 0.5, 0.5], bias: number = 0) {
    this.weights = weights;
    this.bias = bias;
  }

  predict(inputs: [number, number, number]): Weather {
    let sum = this.bias;
    for (let i = 0; i < inputs.length; i++) {
      sum += inputs[i] * this.weights[i];
    }
    return sum > 0 ? "RAIN" : "SUNNY";
  }

  calculateResult(inputs: [number, number, number]): number {
    let sum = this.bias;
    for (let i = 0; i < inputs.length; i++) {
      sum += inputs[i] * this.weights[i];
    }
    return sum;
  }

  updateWeights(newWeights: [number, number, number], newBias: number): void {
    this.weights = newWeights;
    this.bias = newBias;
  }
}