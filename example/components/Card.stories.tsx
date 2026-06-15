import React from 'react';
import { View } from 'react-native';
import { Card } from './Card';

export default { title: 'Card', component: Card };

export const Mocked = {
  args: { title: 'Mocked card', body: "Props from the story file — the data-seeding analog." },
};

export const Second = {
  args: { title: 'Second state', body: 'Each state is just another render.' },
};

// Demonstrates a CSF decorator: it runs INSIDE the real AppShell (which supplies
// theme), wrapping just this story in extra padding/background.
export const Boxed = {
  args: { title: 'Boxed', body: 'This story has a per-story decorator, applied inside the real shell.' },
  decorators: [
    (Story: React.ComponentType) => (
      <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#222' }}>
        <Story />
      </View>
    ),
  ],
};
