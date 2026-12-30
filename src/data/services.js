import {
  AudioLines, Bike, CarFront, ChefHat, Compass, Flower2, Leaf, Sailboat, Sparkles, Sprout, Waves,
} from "lucide-react";
import content from "../content/services.json";

// The names match the icon choices in public/admin/config.yml
const icons = {
  bicycle: Bike,
  boat: Sailboat,
  car: CarFront,
  compass: Compass,
  cooking: ChefHat,
  flower: Flower2,
  leaf: Leaf,
  plant: Sprout,
  sound: AudioLines,
  star: Sparkles,
  water: Waves,
};

export const services = content.services.map((service) => ({
  ...service,
  icon: icons[service.icon] ?? Sparkles,
}));
