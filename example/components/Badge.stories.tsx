import { Badge } from './Badge';

// `argTypes` makes `tone` a select (dropdown of pills) instead of a plain text
// field — the one control kind that can't be inferred from a single value.
export default {
  title: 'Badge',
  component: Badge,
  args: { label: 'NEW', tone: 'neutral' },
  argTypes: { tone: { control: 'select', options: ['neutral', 'success', 'danger'] } },
};

export const Neutral = { args: { tone: 'neutral' } };
export const Success = { args: { tone: 'success', label: 'DONE' } };
export const Danger = { args: { tone: 'danger', label: 'ERROR' } };
