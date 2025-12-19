interface EquationDisplayProps {
  inputs: [number, number, number];
  hiddenWeights: [number, number, number][];
  outputWeights: [number, number, number];
  bias: number;
  prediction: "SUNNY" | "RAIN";
}

export default function EquationDisplay({ inputs, hiddenWeights, outputWeights, bias, prediction }: EquationDisplayProps) {
  const calculateHiddenResults = () => {
    const results: number[] = [];
    for (let i = 0; i < hiddenWeights.length; i++) {
      const result = inputs[0] * hiddenWeights[i][0] + 
                    inputs[1] * hiddenWeights[i][1] + 
                    inputs[2] * hiddenWeights[i][2] + 
                    bias;
      results.push(result);
    }
    return results;
  };

  const hiddenResults = calculateHiddenResults();
  const finalResult = hiddenResults[0] * outputWeights[0] + 
                      hiddenResults[1] * outputWeights[1] + 
                      hiddenResults[2] * outputWeights[2] + 
                      bias;
  const isPositive = finalResult > 0;

  return (
    <div className="undertale-border bg-white p-4 undertale-shadow">
      <div className="text-center font-bold text-lg mb-2 text-blue-800">NEURAL NETWORK CALCULATIONS</div>
      
      <div className="space-y-2 mb-3 text-sm">
        <div><strong>Perceptron A:</strong> ({inputs[0]}×{hiddenWeights[0][0].toFixed(2)}) + ({inputs[1]}×{hiddenWeights[0][1].toFixed(2)}) + ({inputs[2]}×{hiddenWeights[0][2].toFixed(2)}) + {bias.toFixed(2)} = <strong>{hiddenResults[0].toFixed(2)}</strong></div>
        <div><strong>Perceptron B:</strong> ({inputs[0]}×{hiddenWeights[1][0].toFixed(2)}) + ({inputs[1]}×{hiddenWeights[1][1].toFixed(2)}) + ({inputs[2]}×{hiddenWeights[1][2].toFixed(2)}) + {bias.toFixed(2)} = <strong>{hiddenResults[1].toFixed(2)}</strong></div>
        <div><strong>Perceptron C:</strong> ({inputs[0]}×{hiddenWeights[2][0].toFixed(2)}) + ({inputs[1]}×{hiddenWeights[2][1].toFixed(2)}) + ({inputs[2]}×{hiddenWeights[2][2].toFixed(2)}) + {bias.toFixed(2)} = <strong>{hiddenResults[2].toFixed(2)}</strong></div>
      </div>

      <div className="text-center mb-2 text-sm border-t pt-2">
        <strong>Chief:</strong> ({hiddenResults[0].toFixed(2)}×{outputWeights[0].toFixed(2)}) + ({hiddenResults[1].toFixed(2)}×{outputWeights[1].toFixed(2)}) + ({hiddenResults[2].toFixed(2)}×{outputWeights[2].toFixed(2)}) + {bias.toFixed(2)}
      </div>
      
      <div className="text-center text-xl font-bold mb-2">
        = {finalResult.toFixed(2)}
      </div>
      
      <div className={`text-center text-2xl font-bold ${isPositive ? 'text-blue-700' : 'text-yellow-600'}`}>
        → {prediction} {prediction === 'RAIN' ? '⛈️' : '☀️'}
      </div>
    </div>
  );
}