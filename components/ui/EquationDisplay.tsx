import { Weather } from '@/lib/types';

interface EquationDisplayProps {
  inputs: [number, number, number];
  weights: [number, number, number];
  bias: number;
  prediction: Weather;
}

export default function EquationDisplay({ inputs, weights, bias, prediction }: EquationDisplayProps) {
  const calculateResult = () => {
    return inputs[0] * weights[0] + inputs[1] * weights[1] + inputs[2] * weights[2] + bias;
  };

  const result = calculateResult();
  const isPositive = result > 0;

  return (
    <div className="undertale-border bg-white p-4 undertale-shadow">
      <div className="text-center font-bold text-lg mb-2 text-blue-800">PERCEPTRON CALCULATION</div>
      
      <div className="text-center mb-3 text-sm">
        ({inputs[0]} × {weights[0].toFixed(2)}) + 
        ({inputs[1]} × {weights[1].toFixed(2)}) + 
        ({inputs[2]} × {weights[2].toFixed(2)}) + 
        ({bias.toFixed(2)})
      </div>
      
      <div className="text-center text-xl font-bold mb-2">
        = {result.toFixed(2)}
      </div>
      
      <div className={`text-center text-2xl font-bold ${isPositive ? 'text-blue-700' : 'text-yellow-600'}`}>
        → {prediction} {prediction === 'RAIN' ? '⛈️' : '☀️'}
      </div>
    </div>
  );
}