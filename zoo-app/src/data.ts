export const COLORS = {
  primary: '#2D5A27',
  secondary: '#4CAF50',
  background: '#F0F4EF',
  text: '#1B3318',
  white: '#FFFFFF',
};

export const ANIMAL_DETAILS = {
  'warty_pig': {
    name: 'Visayan Warty Pig',
    localName: 'Baboy',
    scientific: 'Sus cebifrons',
    status: 'CRITICALLY ENDANGERED',
    emoji: '🐗',
    coordinates: { latitude: 10.675312, longitude: 122.951505 },
    description:
      'A critically endangered pig species endemic to the Philippine island of Panay. Their distinctive warts help them identify each other.',
    xp: 150,
  },
  'spotted_deer': {
    name: 'Philippine Spotted Deer',
    localName: 'Usa',
    scientific: 'Rusa alfredi',
    status: 'ENDANGERED',
    emoji: '🦌',
    coordinates: { latitude: 10.675150, longitude: 122.951850 },
    description:
      'One of the rarest deer species in the world, endemic to the Western Visayan Islands. They are highly adaptable to different habitats.',
    xp: 200,
  },
  'hornbill': {
    name: 'Writhed Hornbill',
    localName: 'Kalaw',
    scientific: 'Rhyticeros waldenii',
    status: 'VULNERABLE',
    emoji: '🦅',
    coordinates: { latitude: 10.674980, longitude: 122.951250 },
    description:
      'Known for its loud, distinctive calls that echo through the forest canopy. They can live up to 50 years in the wild.',
    xp: 180,
  },
  'dove': {
    name: 'Negros Bleeding-heart Dove',
    localName: 'Kus-kus',
    scientific: 'Gallicolumba keayi',
    status: 'CRITICALLY ENDANGERED',
    emoji: '🕊️',
    coordinates: { latitude: 10.674750, longitude: 122.951100 },
    description:
      'This rare dove has a distinctive red patch on its chest that looks like a bleeding heart. One of the rarest dove species.',
    xp: 190,
  },
  'tarsier': {
    name: 'Visayan Tarctic Hornbill',
    localName: 'Kalao',
    scientific: 'Rhyticeros waldenii',
    status: 'ENDANGERED',
    emoji: '🦁',
    coordinates: { latitude: 10.674500, longitude: 122.950800 },
    description:
      'The smallest primate species, with unique adaptations for nocturnal hunting. Can rotate their head 180 degrees.',
    xp: 220,
  },
} as const;

