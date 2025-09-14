export interface MenuItem {
  id: number;
  name: string;
  code: string; // like "95", "DF", etc.
  price: number;
  image?: string;
  color?: string;
  category: 'fuel' | 'food' | 'drink';
  date: string;
  time?: string;
}
