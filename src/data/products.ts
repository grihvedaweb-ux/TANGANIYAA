export interface Product {
  id: string;
  name: string;
  tagline: string;
  mood: string;
  description: string;
  story: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  sizes: { ml: number; price: number }[];
  image: string;
  accentColor: string;
}

export const products: Product[] = [
  {
    id: 'T-01',
    name: 'T-01',
    tagline: 'Fresh & Elegant',
    mood: 'Crisp. Radiant. Effortless.',
    description:
      'A breath of refined elegance. T-01 opens with luminous citrus and dewy florals, settling into a warm musky embrace that whispers sophistication. For those who enter a room and command attention without saying a word.',
    story:
      'Born from the morning mist of Himalayan valleys, T-01 captures the essence of purity. Each spray is a ritual — a declaration that elegance is not worn, it is lived.',
    topNotes: ['Bergamot', 'White Tea', 'Green Mandarin'],
    heartNotes: ['Jasmine Absolute', 'Iris', 'Rose Water'],
    baseNotes: ['Sandalwood', 'White Musk', 'Cedarwood'],
    sizes: [
      { ml: 8, price: 499 },
      { ml: 20, price: 999 },
      { ml: 50, price: 1999 },
      { ml: 70, price: 2499 },
      { ml: 100, price: 3299 },
    ],
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=800',
    accentColor: 'rgba(107,79,13,0.9)',
  },
  {
    id: 'T-02',
    name: 'T-02',
    tagline: 'Bold & Magnetic',
    mood: 'Fierce. Charismatic. Unforgettable.',
    description:
      'T-02 is a statement. A dark, seductive composition that commands the room before you enter. Bold spices and smoky wood resins create an aura that is unmistakably powerful, unmistakably you.',
    story:
      'Forged from the spirit of the performer — the one who owns every stage, every room, every moment. T-02 does not ask for attention. It demands it.',
    topNotes: ['Black Pepper', 'Cardamom', 'Grapefruit'],
    heartNotes: ['Leather', 'Dark Rose', 'Labdanum'],
    baseNotes: ['Oud', 'Vetiver', 'Ambergris'],
    sizes: [
      { ml: 8, price: 599 },
      { ml: 20, price: 1199 },
      { ml: 50, price: 2399 },
      { ml: 70, price: 2999 },
      { ml: 100, price: 3999 },
    ],
    image: 'https://images.pexels.com/photos/3059609/pexels-photo-3059609.jpeg?auto=compress&cs=tinysrgb&w=800',
    accentColor: 'rgba(180,60,30,0.7)',
  },
  {
    id: 'T-03',
    name: 'T-03',
    tagline: 'Trippy & Intense',
    mood: 'Trippy. Intense. Unforgettable.',
    description:
      'A fragrance that defies definition. T-03 weaves through layers of psychedelic spice, molten amber, and otherworldly resins to create an experience that lingers in the memory long after you have left.',
    story:
      'There are fragrances you wear. And then there is T-03 — a fragrance that wears you. An odyssey through sensation, designed for those who live at the edge of the extraordinary.',
    topNotes: ['Saffron', 'Osmanthus', 'Pink Pepper'],
    heartNotes: ['Incense', 'Patchouli', 'Dark Amber'],
    baseNotes: ['Benzoin', 'Oud Accord', 'Black Musk'],
    sizes: [
      { ml: 8, price: 699 },
      { ml: 20, price: 1399 },
      { ml: 50, price: 2799 },
      { ml: 70, price: 3499 },
      { ml: 100, price: 4599 },
    ],
    image: 'https://images.pexels.com/photos/755992/pexels-photo-755992.jpeg?auto=compress&cs=tinysrgb&w=800',
    accentColor: 'rgba(150,80,200,0.7)',
  },
  {
    id: 'T-04',
    name: 'T-04',
    tagline: 'Smooth & Classy',
    mood: 'Polished. Timeless. Assured.',
    description:
      'T-04 is the scent of quiet power. Smooth aquatic freshness yields to a heart of velvety florals and warm woods — a composition as refined as the one who wears it. Classic without being predictable.',
    story:
      'For the one who has earned their seat at the table. T-04 speaks in a refined whisper that carries further than any shout.',
    topNotes: ['Aquatic Accord', 'Lemon Verbena', 'Violet Leaf'],
    heartNotes: ['Geranium', 'Clary Sage', 'Lily'],
    baseNotes: ['Vetiver', 'Tonka Bean', 'Amber Wood'],
    sizes: [
      { ml: 8, price: 549 },
      { ml: 20, price: 1099 },
      { ml: 50, price: 2199 },
      { ml: 70, price: 2749 },
      { ml: 100, price: 3599 },
    ],
    image: 'https://images.pexels.com/photos/1557652/pexels-photo-1557652.jpeg?auto=compress&cs=tinysrgb&w=800',
    accentColor: 'rgba(80,140,180,0.7)',
  },
  {
    id: 'T-05',
    name: 'T-05',
    tagline: 'Royal & Deep',
    mood: 'Majestic. Rich. Regal.',
    description:
      'T-05 is heritage distilled into a bottle. An opulent composition of precious oud, royal rose, and ancient resins that evokes the grandeur of Mughal courts and the mystique of Eastern royalty.',
    story:
      'Some fragrances tell a story. T-05 tells a legend. Crafted for those who understand that true luxury is not worn — it is inherited.',
    topNotes: ['Rose Absolute', 'Saffron', 'Elemi'],
    heartNotes: ['Agarwood Oud', 'Orris', 'Frankincense'],
    baseNotes: ['Myrrh', 'Sandalwood', 'Amber Resin'],
    sizes: [
      { ml: 8, price: 799 },
      { ml: 20, price: 1599 },
      { ml: 50, price: 3199 },
      { ml: 70, price: 3999 },
      { ml: 100, price: 5299 },
    ],
    image: 'https://images.pexels.com/photos/2587370/pexels-photo-2587370.jpeg?auto=compress&cs=tinysrgb&w=800',
    accentColor: 'rgba(180,120,30,0.8)',
  },
  {
    id: 'T-06',
    name: 'T-06',
    tagline: 'Signature Exclusive',
    mood: 'Rare. Iconic. Yours.',
    description:
      'The crown jewel of the TANGANIYAA collection. T-06 is a bespoke masterpiece — a rare alchemy of the world\'s most precious ingredients, available exclusively to those who demand nothing but the finest.',
    story:
      'T-06 was not created for everyone. It was created for you. Limited. Exclusive. Unmistakable. Your signature, forever.',
    topNotes: ['Enfleurage Rose', 'Vintage Bergamot', 'Aged Cognac'],
    heartNotes: ['Rare Oud', 'Absolue de Jasmin', 'Golden Iris'],
    baseNotes: ['Ambergris', 'Tahitian Vanilla', 'White Sandalwood'],
    sizes: [
      { ml: 8, price: 999 },
      { ml: 20, price: 1999 },
      { ml: 50, price: 3999 },
      { ml: 70, price: 4999 },
      { ml: 100, price: 6499 },
    ],
    image: 'https://images.pexels.com/photos/1000445/pexels-photo-1000445.jpeg?auto=compress&cs=tinysrgb&w=800',
    accentColor: 'rgba(107,79,13,1)',
  },
];
