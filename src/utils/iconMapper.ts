import { 
  faStore, 
  faCreditCard, 
  faCoffee, 
  faShoppingBag,
  faMobile,
  faBuilding,
  faUtensils,
  faGasPump,
  faGamepad,
  faCircle
} from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

const iconMap: Record<string, IconDefinition> = {
  apple: faCircle, // Using circle as placeholder for Apple
  store: faStore,
  payment: faCreditCard,
  coffee: faCoffee,
  shopping: faShoppingBag,
  mobile: faMobile,
  building: faBuilding,
  restaurant: faUtensils,
  gas: faGasPump,
  game: faGamepad,
};

export const getIcon = (iconName: string): IconDefinition => {
  return iconMap[iconName] || faStore;
};

// Generate random dark background color for icon
export const getRandomDarkColor = (seed: string): string => {
  // Use seed to generate consistent color for same icon name
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Generate dark colors (low brightness)
  const hue = Math.abs(hash) % 360;
  const saturation = 40 + (Math.abs(hash) % 30); // 40-70%
  const lightness = 25 + (Math.abs(hash) % 15); // 25-40% (dark)
  
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};
