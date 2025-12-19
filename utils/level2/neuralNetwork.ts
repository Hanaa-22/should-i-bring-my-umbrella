import { Weather } from '@/lib/types';

export class NeuralNetwork {
  hiddenWeights: [number, number, number][];
  outputWeights: [number, number, number];
  bias: number;

  constructor(
    hiddenWeights: [number, number, number][] = [[0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [0.5, 0.5, 0.5]],
    outputWeights: [number, number, number] = [0.5, 0.5, 0.5],
    bias: number = 0
  ) {
    this.hiddenWeights = hiddenWeights;
    this.outputWeights = outputWeights;
    this.bias = bias;
  }

  predict(inputs: [number, number, number]): { hiddenResults: number[], finalPrediction: Weather } {
    const hiddenResults: number[] = [];
    
    for (let i = 0; i < this.hiddenWeights.length; i++) {
      const result = inputs[0] * this.hiddenWeights[i][0] + 
                    inputs[1] * this.hiddenWeights[i][1] + 
                    inputs[2] * this.hiddenWeights[i][2] + 
                    this.bias;
      hiddenResults.push(result);
    }

    const finalResult = hiddenResults[0] * this.outputWeights[0] + 
                        hiddenResults[1] * this.outputWeights[1] + 
                        hiddenResults[2] * this.outputWeights[2] + 
                        this.bias;

    return {
      hiddenResults,
      finalPrediction: finalResult > 0 ? "RAIN" : "SUNNY"
    };
  }

  calculateAllResults(inputs: [number, number, number]): number {
    const { hiddenResults } = this.predict(inputs);
    return  hiddenResults[0] * this.outputWeights[0] + 
            hiddenResults[1] * this.outputWeights[1] + 
            hiddenResults[2] * this.outputWeights[2] + 
            this.bias;
  }

  updateWeights(
    newHiddenWeights: [number, number, number][], 
    newOutputWeights: [number, number, number], 
    newBias: number
  ): void {
    this.hiddenWeights = newHiddenWeights;
    this.outputWeights = newOutputWeights;
    this.bias = newBias;
  }
}