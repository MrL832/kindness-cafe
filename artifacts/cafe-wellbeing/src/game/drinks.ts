import { DrinkType } from './types';

export interface DrinkInfo {
  id: DrinkType;
  name: string;
  emoji: string;
  description: string;
  color: string;
  cupColor: string;
}

export const DRINKS: DrinkInfo[] = [
  {
    id: 'chamomile_tea',
    name: 'Chamomile Tea',
    emoji: '🌼',
    description: 'Soft and golden. Gentle as a slow afternoon.',
    color: '#F5E6C8',
    cupColor: '#E8C87A',
  },
  {
    id: 'hot_chocolate',
    name: 'Hot Chocolate',
    emoji: '🍫',
    description: 'Thick, warm and sweet. Like a hug in a mug.',
    color: '#8B4513',
    cupColor: '#C4956A',
  },
  {
    id: 'matcha_latte',
    name: 'Matcha Latte',
    emoji: '🍵',
    description: 'Earthy and adventurous. Something new to discover.',
    color: '#7FB069',
    cupColor: '#5A8A50',
  },
  {
    id: 'coffee',
    name: 'Coffee',
    emoji: '☕',
    description: 'Bold and honest. Gets you through the day.',
    color: '#6F4E37',
    cupColor: '#4A3728',
  },
  {
    id: 'lemonade',
    name: 'Lemonade',
    emoji: '🍋',
    description: 'Bright and refreshing. A little like a fresh start.',
    color: '#F7DC6F',
    cupColor: '#F1C40F',
  },
  {
    id: 'mint_tea',
    name: 'Mint Tea',
    emoji: '🌿',
    description: 'Clean and clear. Honest and uncomplicated.',
    color: '#A8D8A8',
    cupColor: '#68B088',
  },
];

export function getDrinkById(id: DrinkType): DrinkInfo {
  return DRINKS.find((d) => d.id === id)!;
}
