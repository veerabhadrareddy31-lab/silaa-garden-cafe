export interface SilaaEvent {
  title: string;
  date: string;
  time: string;
  description: string;
  // Leave image empty to use a default atmospheric placeholder
  image?: string;
  tag: string;
}

// Event details are placeholders — replace with verified event information.
// Do not display fabricated dates publicly without confirmation.
export const events: SilaaEvent[] = [
  {
    title: 'Acoustic Evening',
    date: 'Every Friday',
    time: '8:00 PM onwards',
    description:
      'Soulful acoustic sets in the garden. Bring your voice, bring an instrument, stay a while.',
    tag: 'Live Music',
    image:
      'https://images.pexels.com/photos/18685043/pexels-photo-18685043.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Open Jam Session',
    date: 'Saturdays',
    time: '7:30 PM onwards',
    description:
      'An open invitation to musicians and music lovers. No stage, no pressure — just the garden and the sound.',
    tag: 'Jamming',
    image:
      'https://images.pexels.com/photos/4961559/pexels-photo-4961559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Garden Sessions',
    date: 'Select Sundays',
    time: '6:00 PM onwards',
    description:
      'Curated performances by emerging artists, paired with our seasonal menu and warm evening light.',
    tag: 'Curated',
    image:
      'https://images.pexels.com/photos/1652299/pexels-photo-1652299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];
