export interface MenuItem {
  name: string;
  description: string;
  image: string;
  alt: string;
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

// Prices are intentionally omitted — add them when verified information is available.
export const menu: MenuCategory[] = [
  {
    category: 'Small Plates',
    items: [
      {
        name: 'Garden Bruschetta',
        description:
          'Toasted artisan bread topped with heirloom tomatoes, fresh basil, and a drizzle of olive oil.',
        image:
          'https://images.pexels.com/photos/18635876/pexels-photo-18635876.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Fresh caprese salad with tomatoes, mozzarella, and edible flowers',
      },
      {
        name: 'Crispy Croquettes',
        description:
          'Golden-fried vegetable croquettes on a creamy base, garnished with beet leaves.',
        image:
          'https://images.pexels.com/photos/7505105/pexels-photo-7505105.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Deep-fried croquettes served on a creamy base with beet leaves',
      },
      {
        name: 'Stuffed Eggplant Rolls',
        description:
          'Tender eggplant rolls filled with cheese and herbs, finished with fresh greens.',
        image:
          'https://images.pexels.com/photos/14608731/pexels-photo-14608731.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Cheese-stuffed eggplant rolls garnished with greens',
      },
    ],
  },
  {
    category: 'Main Plates',
    items: [
      {
        name: 'Seasonal Vegetable Plate',
        description:
          'A beautifully plated vegetarian meal with fresh sprouts, creamy sauce, and garden greens.',
        image:
          'https://images.pexels.com/photos/18058349/pexels-photo-18058349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Plated vegetarian meal with fresh sprouts and creamy sauce',
      },
      {
        name: 'Eggplant & Cheese',
        description:
          'A vibrant gourmet eggplant dish with melted cheese and fresh greens on a rustic plate.',
        image:
          'https://images.pexels.com/photos/27774176/pexels-photo-27774176.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Gourmet eggplant dish with cheese and fresh greens',
      },
      {
        name: 'Garden Harvest Bowl',
        description:
          'Fresh arugula, cherry tomatoes, and a crispy garnish over a vibrant seasonal base.',
        image:
          'https://images.pexels.com/photos/38485728/pexels-photo-38485728.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Gourmet dish with fresh arugula, cherry tomatoes, and crispy garnish',
      },
    ],
  },
  {
    category: 'Beverages',
    items: [
      {
        name: 'Signature Latte',
        description:
          'Artisan espresso with hand-poured milk and delicate latte art by our baristas.',
        image:
          'https://images.pexels.com/photos/36972497/pexels-photo-36972497.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Barista pouring milk to create latte art',
      },
      {
        name: 'Craft Mocktail',
        description:
          'A sophisticated alcohol-free cocktail with fresh herbs and garden garnish.',
        image:
          'https://images.pexels.com/photos/8084688/pexels-photo-8084688.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Stylish red cocktail with thyme garnish',
      },
      {
        name: 'Evening Pour',
        description:
          'A warm, aromatic beverage crafted for slow evenings in the garden.',
        image:
          'https://images.pexels.com/photos/12907225/pexels-photo-12907225.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Coffee and cocktail arrangement on a dark backdrop',
      },
    ],
  },
  {
    category: 'Desserts',
    items: [
      {
        name: 'Berry & Citrus',
        description:
          'An artistic dessert featuring oranges, blueberries, and edible flowers.',
        image:
          'https://images.pexels.com/photos/17035085/pexels-photo-17035085.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Gourmet dessert with oranges, blueberries, and edible flowers',
      },
      {
        name: 'Pink Cream Delight',
        description:
          'A close-up of gourmet pink ice cream served on a stylish plate.',
        image:
          'https://images.pexels.com/photos/17770765/pexels-photo-17770765.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Gourmet dessert with pink ice cream on a stylish plate',
      },
      {
        name: 'Plated Art',
        description:
          'A hand-plated dessert with edible flowers, crafted as an artistic presentation.',
        image:
          'https://images.pexels.com/photos/12258206/pexels-photo-12258206.png?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Hand plating a gourmet dessert with edible flowers',
      },
    ],
  },
];
