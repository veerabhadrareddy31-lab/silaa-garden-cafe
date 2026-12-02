export interface Review {
  excerpt: string;
  author: string;
  context: string;
}

// Review excerpts are configurable placeholders.
// Replace with verified, publicly available review snippets when available.
export const reviews: Review[] = [
  {
    excerpt:
      'The ambience is unreal. It feels like you have stepped out of the city into a secret garden.',
    author: 'A Google Reviewer',
    context: 'Visited for brunch',
  },
  {
    excerpt:
      'Beautiful place with amazing food and live music. Perfect for a slow evening with friends.',
    author: 'A Google Reviewer',
    context: 'Visited for dinner',
  },
  {
    excerpt:
      'One of the most aesthetic cafes in Hyderabad. The garden setting makes every visit special.',
    author: 'A Google Reviewer',
    context: 'Visited on a weekend',
  },
  {
    excerpt:
      'Great food, lovely music, and a vibe that makes you want to stay longer than you planned.',
    author: 'A Google Reviewer',
    context: 'Visited for a jam session',
  },
];

export const rating = {
  score: 4.7,
  count: 2400,
  source: 'Google Reviews',
  summary: 'Loved for the ambience, food and live music.',
};
