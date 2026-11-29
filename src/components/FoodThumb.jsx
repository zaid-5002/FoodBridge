import { Apple, Croissant, Milk, ChefHat, Wheat, Coffee, Snowflake, Package } from 'lucide-react';
import { CATEGORY_ICONS } from '../lib/storage.js';

const ICONS = { Apple, Croissant, Milk, ChefHat, Wheat, Coffee, Snowflake, Package };

export default function FoodThumb({ category, large, children }) {
  const Icon = ICONS[CATEGORY_ICONS[category] || 'Package'];
  const size = large ? 56 : 42;
  return (
    <div className={`food-thumb cat-${category}`}>
      <Icon size={size} />
      {children}
    </div>
  );
}
