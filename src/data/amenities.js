import {
  Armchair, Bath, BedDouble, CalendarDays, Car, CookingPot, DoorOpen, Fan, Flame, Flower2,
  LampDesk, LockKeyhole, Refrigerator, Shirt, ShieldCheck, Snowflake, Sprout, Sun, TreePalm,
  Utensils, UtensilsCrossed, WashingMachine, Waves, Wifi, Wind, Check,
} from "lucide-react";

const groups = [
  {
    title: "Rooms and comfort",
    items: {
      "Air conditioning": Snowflake,
      "Ceiling fan": Fan,
      "Bed linens": BedDouble,
      "Mosquito nets": ShieldCheck,
      "Hot water": Bath,
      "Private living room": Armchair,
      "Clothing storage": Shirt,
      "Hair dryer": Wind,
      Essentials: Check,
    },
  },
  {
    title: "Kitchen and dining",
    items: {
      "Kitchen and equipment": CookingPot,
      Kitchen: CookingPot,
      Refrigerator: Refrigerator,
      "Cooking basics": Utensils,
      "Dishes and silverware": UtensilsCrossed,
      "Dining table": Utensils,
      "BBQ grill": Flame,
    },
  },
  {
    title: "Outdoors",
    items: {
      "Lake views": Waves,
      "Lake access": Waves,
      "Private garden": Flower2,
      "Private backyard": Sprout,
      Patio: Sun,
      Hammock: TreePalm,
    },
  },
  {
    title: "Practical",
    items: {
      "Wi-Fi": Wifi,
      "Desk space": LampDesk,
      "Washing machine": WashingMachine,
      "Private entrance": DoorOpen,
      "Safe provided": LockKeyhole,
      "Free parking on premises": Car,
      "Long-term stays allowed": CalendarDays,
    },
  },
];

/** Sorts a villa's flat amenity list into titled groups; unknown ones still show. */
export const groupAmenities = (amenities) => {
  const known = new Set(groups.flatMap((group) => Object.keys(group.items)));
  return groups
    .map(({ title, items }, index) => ({
      title,
      items: amenities
        .filter((name) => name in items || (index === groups.length - 1 && !known.has(name)))
        .map((name) => ({ name, icon: items[name] ?? Check })),
    }))
    .filter((group) => group.items.length > 0);
};
