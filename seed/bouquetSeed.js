export const bouquet = [
  {
    id: 1,
    title: "Peach Meadow",
    description:
      "A soft and radiant arrangement of peach and blush roses with lush greenery in a straw basket — light and natural.",
    price: 55,
    img1x: "/image/peach-meadow@1x.jpg",
    img2x: "/image/peach-meadow@2x.webp 2x",
  },
  {
    id: 2,
    title: "Blush Romance",
    description:
      "A premium bouquet of deep pink and ivory roses, complemented by silver eucalyptus — sophisticated and intimate.",
    price: 34,
    img1x: "/image/blush-romance@1x.jpg",
    img2x: "/image/berry-bloom@2x.webp 2x",
  },
  {
    id: 3,
    title: "Pastel Garden",
    description:
      "A pastel-toned mix of spray roses and greenery in a woven basket — gentle, airy, and perfect for any occasion.",
    price: 40,
    img1x: "/image/pastel-garden@1x.jpg",
    img2x: "/image/pastel-garden@2x.webp 2x",
  },
  {
    id: 4,
    title: "Tulip Charm",
    description: "A vivid bouquet of bright tulips and roses in a lavender box — cheerful and full of charm.",
    price: 61,
    img1x: "/image/tulip-charm@1x.jpg",
    img2x: "/image/tulip-charm@2x.webp 2x",
  },
  {
    id: 5,
    title: "Berry Bloom",
    description: "A lush mix of rich pink, purple, and cream blooms with textured greens — romantic and elegant.",
    price: 32,
    img1x: "/image/berry-bloom@1x.jpg",
    img2x: "/image/berry-bloom@2x.webp 2x",
  },
  {
    id: 6,
    title: "Sweet Whisper",
    description:
      "A charming spring bouquet with peonies, roses, and lilac-toned accents — fresh, lively, and expressive.",
    price: 40,
    img1x: "/image/sweet-whisper@1x.jpg",
    img2x: "/image/sweet-whisper@2x.webp 2x",
  },
  {
    id: 7,
    title: "Field Joy",
    description: "A rustic hand-tied bouquet of sunflowers, lisianthus, and daisies — perfect for brightening the day.",
    price: 49,
    img1x: "/image/field-joy@1x.jpg",
    img2x: "/image/field-joy@2x.webp 2x",
  },
  {
    id: 8,
    title: "Soft Bloom",
    description:
      "A delicate bouquet of pink carnations and roses wrapped in satin paper — soft, stylish, and versatile.",
    price: 37,
    img1x: "/image/soft-bloom@1x.jpg",
    img2x: "/image/soft-bloom@2x.webp 2x",
  },
  {
    id: 9,
    title: "Peach Meadow",
    description:
      "A soft and radiant arrangement of peach and blush roses with lush greenery in a straw basket — light and natural.",
    price: 55,
    img1x: "/image/peach-meadow@1x.jpg",
    img2x: "/image/peach-meadow@2x.webp 2x",
  },
  {
    id: 10,
    title: "Blush Romance",
    description:
      "A premium bouquet of deep pink and ivory roses, complemented by silver eucalyptus — sophisticated and intimate.",
    price: 34,
    img1x: "/image/blush-romance@1x.jpg",
    img2x: "/image/berry-bloom@2x.webp 2x",
  },
  {
    id: 11,
    title: "Pastel Garden",
    description:
      "A pastel-toned mix of spray roses and greenery in a woven basket — gentle, airy, and perfect for any occasion.",
    price: 40,
    img1x: "/image/pastel-garden@1x.jpg",
    img2x: "/image/pastel-garden@2x.webp 2x",
  },
  {
    id: 12,
    title: "Tulip Charm",
    description: "A vivid bouquet of bright tulips and roses in a lavender box — cheerful and full of charm.",
    price: 61,
    img1x: "/image/tulip-charm@1x.jpg",
    img2x: "/image/tulip-charm@2x.webp 2x",
  },
  {
    id: 13,
    title: "Berry Bloom",
    description: "A lush mix of rich pink, purple, and cream blooms with textured greens — romantic and elegant.",
    price: 32,
    img1x: "/image/berry-bloom@1x.jpg",
    img2x: "/image/berry-bloom@2x.webp 2x",
  },
  {
    id: 14,
    title: "Sweet Whisper",
    description:
      "A charming spring bouquet with peonies, roses, and lilac-toned accents — fresh, lively, and expressive.",
    price: 40,
    img1x: "/image/sweet-whisper@1x.jpg",
    img2x: "/image/sweet-whisper@2x.webp 2x",
  },
  {
    id: 15,
    title: "Field Joy",
    description: "A rustic hand-tied bouquet of sunflowers, lisianthus, and daisies — perfect for brightening the day.",
    price: 49,
    img1x: "/image/field-joy@1x.jpg",
    img2x: "/image/field-joy@2x.webp 2x",
  },
  {
    id: 16,
    title: "Soft Bloom",
    description:
      "A delicate bouquet of pink carnations and roses wrapped in satin paper — soft, stylish, and versatile.",
    price: 37,
    img1x: "/image/soft-bloom@1x.jpg",
    img2x: "/image/soft-bloom@2x.webp 2x",
  },
];

export async function seedBouqeut(prisma) {
  await prisma.bouquet.createMany({ data: bouquet });
  return bouquet.length;
}
