'use client';
import { Level2TrainingDay } from '@/lib/level2/types';
import WeightSlider from '@/components/ui/WeightSlider';
import DialogBox from '@/components/ui/DialogBox';
import CharacterSprite from '@/components/ui/CharacterSprite';
import UndertaleButton from '@/components/ui/UndertaleButton';
import EquationDisplay from './EquationDisplay';

interface DayStepProps {
  dayData: Level2TrainingDay;
  hiddenWeights: [number, number, number][];
  outputWeights: [number, number, number];
  bias: number;
  onHiddenWeightsChange: (perceptronIndex: number, weights: [number, number, number]) => void;
  onOutputWeightsChange: (weights: [number, number, number]) => void;
  onBiasChange: (bias: number) => void;
  onDayComplete: () => void;
}

const WeatherIcon = ({ type, className = "w-6 h-6" }: { type: string; className?: string }) => (
  <img 
    src={`/images/weather/${type}.png`} 
    alt={type}
    className={`inline-block ${className}`}
  />
);

export default function DayStep({ 
  dayData, 
  hiddenWeights, 
  outputWeights, 
  bias, 
  onHiddenWeightsChange, 
  onOutputWeightsChange, 
  onBiasChange, 
  onDayComplete 
}: DayStepProps) {
  const calculatePredictions = () => {
    const hiddenResults: number[] = [];
    
    for (let i = 0; i < hiddenWeights.length; i++) {
      const result = dayData.inputs[0] * hiddenWeights[i][0] + 
                    dayData.inputs[1] * hiddenWeights[i][1] + 
                    dayData.inputs[2] * hiddenWeights[i][2] + 
                    bias;
      hiddenResults.push(result);
    }

    const finalResult = hiddenResults[0] * outputWeights[0] + 
                        hiddenResults[1] * outputWeights[1] + 
                        hiddenResults[2] * outputWeights[2] + 
                        bias;

    const finalPrediction: "SUNNY" | "RAIN" = finalResult > 0 ? "RAIN" : "SUNNY";

    return {
      hiddenResults,
      finalPrediction
    };
  };

  const { hiddenResults, finalPrediction } = calculatePredictions();
  const isCorrect = finalPrediction === dayData.expected;
  const showCharacter = dayData.name === "Thursday" ? 'rio' : 'dr-neuron';
  const characterExpression = isCorrect ? 'happy' : 'confused';

  const getWeatherEmoji = (weather: "SUNNY" | "RAIN") => {
    return weather === 'RAIN' ? '⛈️' : '☀️';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4">
        <div className="space-y-6">
          <div className="undertale-border bg-gradient-to-br from-blue-300 to-purple-200 p-6 undertale-shadow">
            <div className="flex items-center justify-center gap-4 mb-4">
              <img src="/images/ui/machine.png" alt="Neural Network Machine" className="w-16 h-16 object-contain"/>
              <h2 className="text-2xl font-bold">NEURAL NETWORK MACHINE</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-bold mb-3 text-blue-800">PERCEPTRONS'S TEAM</h3>
              
              <div className="mb-4 pb-4 border-b-2 border-blue-800">
                <h4 className="font-bold mb-2">Perceptron A (Temperature Expert)</h4>
                <WeightSlider 
                  label="Temperature" 
                  value={hiddenWeights[0][0]} 
                  onChange={(v) => onHiddenWeightsChange(0, [v, hiddenWeights[0][1], hiddenWeights[0][2]])}
                  icon={<WeatherIcon type="temperature" className="w-6 h-6" />}
                />
                <WeightSlider 
                  label="Cloud Cover" 
                  value={hiddenWeights[0][1]} 
                  onChange={(v) => onHiddenWeightsChange(0, [hiddenWeights[0][0], v, hiddenWeights[0][2]])}
                  icon={<WeatherIcon type="cloud" className="w-6 h-6" />}
                />
                <WeightSlider 
                  label="Wind Strength" 
                  value={hiddenWeights[0][2]} 
                  onChange={(v) => onHiddenWeightsChange(0, [hiddenWeights[0][0], hiddenWeights[0][1], v])}
                  icon={<WeatherIcon type="wind" className="w-6 h-6" />}
                />
              </div>

              <div className="mb-4 pb-4 border-b-2 border-blue-800">
                <h4 className="font-bold mb-2">Perceptron B (Cloud Expert)</h4>
                <WeightSlider 
                  label="Temperature" 
                  value={hiddenWeights[1][0]} 
                  onChange={(v) => onHiddenWeightsChange(1, [v, hiddenWeights[1][1], hiddenWeights[1][2]])}
                  icon={<WeatherIcon type="temperature" className="w-6 h-6" />}
                />
                <WeightSlider 
                  label="Cloud Cover" 
                  value={hiddenWeights[1][1]} 
                  onChange={(v) => onHiddenWeightsChange(1, [hiddenWeights[1][0], v, hiddenWeights[1][2]])}
                  icon={<WeatherIcon type="cloud" className="w-6 h-6" />}
                />
                <WeightSlider 
                  label="Wind Strength" 
                  value={hiddenWeights[1][2]} 
                  onChange={(v) => onHiddenWeightsChange(1, [hiddenWeights[1][0], hiddenWeights[1][1], v])}
                  icon={<WeatherIcon type="wind" className="w-6 h-6" />}
                />
              </div>

              <div className="mb-4 pb-4 border-b-2 border-blue-800">
                <h4 className="font-bold mb-2">Perceptron C (Wind Expert)</h4>
                <WeightSlider 
                  label="Temperature" 
                  value={hiddenWeights[2][0]} 
                  onChange={(v) => onHiddenWeightsChange(2, [v, hiddenWeights[2][1], hiddenWeights[2][2]])}
                  icon={<WeatherIcon type="temperature" className="w-6 h-6" />}
                />
                <WeightSlider 
                  label="Cloud Cover" 
                  value={hiddenWeights[2][1]} 
                  onChange={(v) => onHiddenWeightsChange(2, [hiddenWeights[2][0], v, hiddenWeights[2][2]])}
                  icon={<WeatherIcon type="cloud" className="w-6 h-6" />}
                />
                <WeightSlider 
                  label="Wind Strength" 
                  value={hiddenWeights[2][2]} 
                  onChange={(v) => onHiddenWeightsChange(2, [hiddenWeights[2][0], hiddenWeights[2][1], v])}
                  icon={<WeatherIcon type="wind" className="w-6 h-6" />}
                />
              </div>
            </div>

            <div className="mb-6 pb-4 border-b-2 border-blue-800">
              <h3 className="text-lg font-bold mb-3 text-blue-800">CHIEF PERCEPTRON</h3>
              <WeightSlider 
                label="Weight Expert A" 
                value={outputWeights[0]} 
                onChange={(v) => onOutputWeightsChange([v, outputWeights[1], outputWeights[2]])}
                icon={<span className="text-lg">👤</span>}
              />
              <WeightSlider 
                label="Weight Expert B" 
                value={outputWeights[1]} 
                onChange={(v) => onOutputWeightsChange([outputWeights[0], v, outputWeights[2]])}
                icon={<span className="text-lg">👤</span>}
              />
              <WeightSlider 
                label="Weight Expert C" 
                value={outputWeights[2]} 
                onChange={(v) => onOutputWeightsChange([outputWeights[0], outputWeights[1], v])}
                icon={<span className="text-lg">👤</span>}
              />
            </div>
            
            <WeightSlider 
              label="Bias" 
              value={bias} 
              onChange={onBiasChange}
              min={-2}
              max={2}
              icon={<WeatherIcon type="bias" className="w-6 h-6" />}
            />

            <div className={`text-center text-xl font-bold mt-4 ${isCorrect ? 'text-green-700' : 'text-red-600'}`}>
              {isCorrect ? '✅ CORRECT!' : '❌ TRY AGAIN'}
            </div>

            {isCorrect && (
              <div className="text-center mt-4">
                <UndertaleButton onClick={onDayComplete} variant='yellow'>
                  Continue to Next Day
                </UndertaleButton>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex justify-center space-x-8">
            <CharacterSprite 
              character={showCharacter}
              expression={characterExpression}
              className="w-32 h-32"
            />
            <CharacterSprite 
              character="dr-neuron"
              expression="thinking"
              className="w-32 h-32"
            />
          </div>

          <DialogBox 
            text={dayData.dialogue}
            character={showCharacter === 'rio' ? 'RIO' : 'DR. NEURON'}
          />

          <EquationDisplay 
            inputs={dayData.inputs}
            hiddenWeights={hiddenWeights}
            outputWeights={outputWeights}
            bias={bias}
            prediction={finalPrediction}
          />

          <div className="undertale-card p-6">
            <h3 className="text-xl font-bold mb-4 text-center text-blue-800">WEATHER DATA</h3>
            <div className="text-lg space-y-2">
              <p><WeatherIcon type="temperature" /> Temperature: {dayData.inputs[0]}°C</p>
              <p><WeatherIcon type="cloud" /> Cloud Cover: {dayData.inputs[1]}%</p>
              <p><WeatherIcon type="wind" /> Wind Strength: {dayData.inputs[2]} km/h</p>
              <p className="font-bold mt-4 text-green-700">
                Actual: {dayData.expected} {getWeatherEmoji(dayData.expected)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}