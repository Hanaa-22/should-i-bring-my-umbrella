'use client';
import { TrainingDay, Weather } from '@/lib/types';
import WeightSlider from '@/components/ui/WeightSlider';
import EquationDisplay from '@/components/ui/EquationDisplay';
import DialogBox from '@/components/ui/DialogBox';
import CharacterSprite from '@/components/ui/CharacterSprite';
import UndertaleButton from '@/components/ui/UndertaleButton';

interface DayStepProps {
  dayData: TrainingDay;
  weights: [number, number, number];
  bias: number;
  onWeightsChange: (weights: [number, number, number]) => void;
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
  weights, 
  bias, 
  onWeightsChange, 
  onBiasChange, 
  onDayComplete 
}: DayStepProps) {
  const calculatePrediction = (): Weather => {
    const result = dayData.inputs[0] * weights[0] + 
                  dayData.inputs[1] * weights[1] + 
                  dayData.inputs[2] * weights[2] + 
                  bias;
    return result > 0 ? "RAIN" : "SUNNY";
  };

  const prediction = calculatePrediction();
  const isCorrect = prediction === dayData.expected;
  const showCharacter = dayData.name === "Sunday" ? 'rio' : 'dr-neuron';
  const characterExpression = isCorrect ? 'happy' : 'confused';

  const getWeatherEmoji = (weather: Weather) => {
    return weather === 'RAIN' ? '⛈️' : '☀️';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4">
      <div className="space-y-6">
        <div className="undertale-border bg-gradient-to-br from-blue-300 to-purple-200 p-6 undertale-shadow">
          <div className="flex items-center justify-center gap-4 mb-4">
            <img src="/images/ui/machine.png" alt="Perceptron Machine" className="w-16 h-16 object-contain"/>
            <h2 className="text-2xl font-bold">PERCEPTRON MACHINE</h2>
          </div>
          
          <WeightSlider 
            label="Temperature" 
            value={weights[0]} 
            onChange={(v) => onWeightsChange([v, weights[1], weights[2]])}
            icon={<WeatherIcon type="temperature" className="w-8 h-8" />}
          />
          
          <WeightSlider 
            label="Cloud Cover" 
            value={weights[1]} 
            onChange={(v) => onWeightsChange([weights[0], v, weights[2]])}
            icon={<WeatherIcon type="cloud" className="w-8 h-8" />}
          />
          
          <WeightSlider 
            label="Wind Strength" 
            value={weights[2]} 
            onChange={(v) => onWeightsChange([weights[0], weights[1], v])}
            icon={<WeatherIcon type="wind" className="w-8 h-8" />}
          />
          
          <WeightSlider 
            label="Bias" 
            value={bias} 
            onChange={onBiasChange}
            min={-2}
            max={2}
            icon={<WeatherIcon type="bias" className="w-8 h-8" />}
          />

          <EquationDisplay 
            inputs={dayData.inputs}
            weights={weights}
            bias={bias}
            prediction={prediction}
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
  );
}