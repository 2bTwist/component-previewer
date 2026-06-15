import { WeatherCard } from './WeatherCard';

// The hero demo story. `condition` is a select (can't be inferred from one
// value); `temp`/`high`/`low`/`blur` are numbers; `city` is text — every
// control kind, all editable live on-device.
export default {
  title: 'WeatherCard',
  component: WeatherCard,
  args: { city: 'Yaoundé', temp: 27, condition: 'cloudy', high: 30, low: 21, blur: 40 },
  argTypes: {
    condition: { control: 'select', options: ['sunny', 'cloudy', 'rain', 'snow'] },
    temp: { control: 'range', min: -10, max: 45, step: 1 },
    blur: { control: 'range', min: 0, max: 100, step: 5 },
  },
};

export const Default = {}; // uses the meta args (Yaoundé, cloudy)
export const Sunny = { args: { city: 'Lagos', temp: 31, condition: 'sunny', high: 33, low: 24, blur: 50 } };
export const Rainy = { args: { city: 'London', temp: 14, condition: 'rain', high: 16, low: 9, blur: 55 } };
export const Snowy = { args: { city: 'Reykjavík', temp: -2, condition: 'snow', high: 1, low: -5, blur: 65 } };
