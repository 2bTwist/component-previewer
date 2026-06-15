import { Avatar } from './Avatar';

// `square` is a boolean (Switch control); `size` a number; `name` text — three
// inferred control kinds in one story, all editable live.
export default { title: 'Avatar', component: Avatar, args: { name: 'Edmond Ndanji', size: 72, square: false } };

export const Medium = { args: { size: 72 } };
export const Large = { args: { size: 128, name: 'Grace Hopper' } };
export const Square = { args: { square: true } };
