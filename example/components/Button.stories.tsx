import { Button } from './Button';

// A standard CSF (Component Story Format) file — the same format Storybook uses.
// No import from the previewer needed: zero-config.
export default { title: 'Button', component: Button, args: { label: 'Press me' } };

export const Primary = { args: { label: 'Primary action' } };
export const Secondary = { args: { label: 'Another button' } };
