import path from "path";
import cloudinary from "../config/cloudinary.js";
import { uploadLocalImage } from "../helper/uploadLocalImage.js";

export const bouquet = [
  {
    id: 1,
    title: "Peach Meadow",
    description:
      "A soft and radiant arrangement of peach and blush roses with lush greenery in a straw basket — light and natural.",
    price: 55,
    image: "/image/peach-meadow@1x.jpg",
  },
  {
    id: 2,
    title: "Blush Romance",
    description:
      "A premium bouquet of deep pink and ivory roses, complemented by silver eucalyptus — sophisticated and intimate.",
    price: 34,
    image: "/image/blush-romance@1x.jpg",
  },
  {
    id: 3,
    title: "Pastel Garden",
    description:
      "A pastel-toned mix of spray roses and greenery in a woven basket — gentle, airy, and perfect for any occasion.",
    price: 40,
    image: "/image/pastel-garden@1x.jpg",
  },
  {
    id: 4,
    title: "Tulip Charm",
    description: "A vivid bouquet of bright tulips and roses in a lavender box — cheerful and full of charm.",
    price: 61,
    image: "/image/tulip-charm@1x.jpg",
  },
  {
    id: 5,
    title: "Berry Bloom",
    description: "A lush mix of rich pink, purple, and cream blooms with textured greens — romantic and elegant.",
    price: 32,
    image: "/image/berry-bloom@1x.jpg",
  },
  {
    id: 6,
    title: "Sweet Whisper",
    description:
      "A charming spring bouquet with peonies, roses, and lilac-toned accents — fresh, lively, and expressive.",
    price: 40,
    image: "/image/sweet-whisper@1x.jpg",
  },
  {
    id: 7,
    title: "Field Joy",
    description: "A rustic hand-tied bouquet of sunflowers, lisianthus, and daisies — perfect for brightening the day.",
    price: 49,
    image: "/image/field-joy@1x.jpg",
  },
  {
    id: 8,
    title: "Soft Bloom",
    description:
      "A delicate bouquet of pink carnations and roses wrapped in satin paper — soft, stylish, and versatile.",
    price: 37,
    image: "/image/soft-bloom@1x.jpg",
  },
  {
    id: 9,
    title: "Peach Meadow",
    description:
      "A soft and radiant arrangement of peach and blush roses with lush greenery in a straw basket — light and natural.",
    price: 55,
    image: "/image/peach-meadow@1x.jpg",
  },
  {
    id: 10,
    title: "Blush Romance",
    description:
      "A premium bouquet of deep pink and ivory roses, complemented by silver eucalyptus — sophisticated and intimate.",
    price: 34,
    image: "/image/blush-romance@1x.jpg",
  },
  {
    id: 11,
    title: "Pastel Garden",
    description:
      "A pastel-toned mix of spray roses and greenery in a woven basket — gentle, airy, and perfect for any occasion.",
    price: 40,
    image: "/image/pastel-garden@1x.jpg",
  },
  {
    id: 12,
    title: "Tulip Charm",
    description: "A vivid bouquet of bright tulips and roses in a lavender box — cheerful and full of charm.",
    price: 61,
    image: "/image/tulip-charm@1x.jpg",
  },
  {
    id: 13,
    title: "Berry Bloom",
    description: "A lush mix of rich pink, purple, and cream blooms with textured greens — romantic and elegant.",
    price: 32,
    image: "/image/berry-bloom@1x.jpg",
  },
  {
    id: 14,
    title: "Sweet Whisper",
    description:
      "A charming spring bouquet with peonies, roses, and lilac-toned accents — fresh, lively, and expressive.",
    price: 40,
    image: "/image/sweet-whisper@1x.jpg",
  },
  {
    id: 15,
    title: "Field Joy",
    description: "A rustic hand-tied bouquet of sunflowers, lisianthus, and daisies — perfect for brightening the day.",
    price: 49,
    image: "/image/field-joy@1x.jpg",
  },
  {
    id: 16,
    title: "Soft Bloom",
    description:
      "A delicate bouquet of pink carnations and roses wrapped in satin paper — soft, stylish, and versatile.",
    price: 37,
    image: "/image/soft-bloom@1x.jpg",
  },
  {
    id: 17,
    title: "Lavender Dream",
    description: "A delicate blend of peonies, tulips, and roses — perfect for springtime gifting and bright smiles.",
    price: 35,
    image: "/image/lavender-dream@1x.jpg",
    favorite: true,
  },
  {
    id: 18,
    title: "Spring Elegance",
    description:
      "A stylish composition of roses, seasonal greenery, and vibrant berries — a bold and elegant floral statement.",
    price: 40,
    image: "/image/spring-elegance@1x.jpg",
    favorite: true,
  },
  {
    id: 19,
    title: "Berry Chic",
    description:
      "A rich bouquet with lavender, lisianthus, and roses — ideal for those who love deep hues and gentle fragrance.",
    price: 55,
    image: "/image/berry-chic@1x.jpg",
    favorite: true,
  },
  {
    id: 20,
    title: "Peach Meadow",
    description:
      "A soft and radiant arrangement of peach and blush roses with lush greenery in a straw basket — light and natural.",
    price: 55,
    image: "/image/peach-meadow@1x.jpg",
    favorite: true,
  },
  {
    id: 21,
    title: "Blush Romance",
    description:
      "A premium bouquet of deep pink and ivory roses, complemented by silver eucalyptus — sophisticated and intimate.",
    price: 34,
    image: "/image/blush-romance@1x.jpg",
    favorite: true,
  },
  {
    id: 22,
    title: "Pastel Garden",
    description:
      "A pastel-toned mix of spray roses and greenery in a woven basket — gentle, airy, and perfect for any occasion.",
    price: 40,
    image: "/image/pastel-garden@1x.jpg",
    favorite: true,
  },
  {
    id: 23,
    title: "Tulip Charm",
    description: "A vivid bouquet of bright tulips and roses in a lavender box — cheerful and full of charm.",
    price: 61,
    image: "/image/tulip-charm@1x.jpg",
    favorite: true,
  },
  {
    id: 24,
    title: "Berry Bloom",
    description: "A lush mix of rich pink, purple, and cream blooms with textured greens — romantic and elegant.",
    price: 32,
    image: "/image/berry-bloom@1x.jpg",
    favorite: true,
  },
  {
    id: 25,
    title: "Sweet Whisper",
    description:
      "A charming spring bouquet with peonies, roses, and lilac-toned accents — fresh, lively, and expressive.",
    price: 40,
    image: "/image/sweet-whisper@1x.jpg",
    favorite: true,
  },
  {
    id: 26,
    title: "Field Joy",
    description: "A rustic hand-tied bouquet of sunflowers, lisianthus, and daisies — perfect for brightening the day.",
    price: 49,
    image: "/image/field-joy@1x.jpg",
    favorite: true,
  },
  {
    id: 27,
    title: "Soft Bloom",
    description:
      "A delicate bouquet of pink carnations and roses wrapped in satin paper — soft, stylish, and versatile.",
    price: 37,
    image: "/image/soft-bloom@1x.jpg",
    favorite: true,
  },
];

export async function seedBouqeut(prisma) {
  let count = 0;
  console.log("🚀 Load image in Cloudinary...");

  for (const item of bouquet) {
    const finalImageUrl = await uploadLocalImage(item.image, item.title);
    await prisma.bouquet.create({
      data: {
        id: item.id,
        title: item.title,
        description: item.description,
        price: item.price,
        image: finalImageUrl,
        favorite: item.favorite ?? false,
      },
    });

    console.log(`✅ Save: ${item.title}`);
    count++;
  }

  return count;
}
