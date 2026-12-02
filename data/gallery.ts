export interface GalleryImage {
  src: string;
  alt: string;
  span: 'tall' | 'wide' | 'square' | 'large';
}

export const gallery: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/36590022/pexels-photo-36590022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Tranquil outdoor cafe surrounded by vibrant plants and trees',
    span: 'large',
  },
  {
    src: 'https://images.pexels.com/photos/36972497/pexels-photo-36972497.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Barista pouring milk to create latte art',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/34401151/pexels-photo-34401151.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Inviting outdoor cafe setting with empty chairs and wooden table surrounded by plants',
    span: 'wide',
  },
  {
    src: 'https://images.pexels.com/photos/14513890/pexels-photo-14513890.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Warmly lit outdoor restaurant with cozy seating and hanging lights at night',
    span: 'square',
  },
  {
    src: 'https://images.pexels.com/photos/2735037/pexels-photo-2735037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Intimate musical gathering under string lights',
    span: 'wide',
  },
  {
    src: 'https://images.pexels.com/photos/17035085/pexels-photo-17035085.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Gourmet dessert with oranges, blueberries, and edible flowers',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/32957624/pexels-photo-32957624.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cozy outdoor cafe surrounded by lush greenery',
    span: 'square',
  },
  {
    src: 'https://images.pexels.com/photos/37601311/pexels-photo-37601311.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Charming outdoor restaurant illuminated by string lights at night',
    span: 'large',
  },
];
