export const feedback = [
  {
    id: 1,
    rating: 4,
    author: "Emma T.",
    location: "Kyiv",
    text: "Flora made my anniversary unforgettable with their beautiful arrangement!",
  },
  {
    id: 2,
    rating: 5,
    author: "Daniel R.",
    location: "Lviv",
    text: "Absolutely stunning bouquet! It looked even better than the photo and arrived right on time.",
  },
  {
    id: 3,
    rating: 5,
    author: "Olivia M.",
    location: "Odesa",
    text: "The service was exceptional, and the flowers were fresh!",
  },
  {
    id: 4,
    rating: 3,
    author: "James L.",
    location: "Kharkiv",
    text: "I ordered for my mother's birthday and she was thrilled! The flowers lasted for two weeks, which is impressive. Highly recommend!",
  },
  {
    id: 5,
    rating: 2,
    author: "Sophie B.",
    location: "Dnipro",
    text: "The attention to detail in every arrangement is remarkable. The packaging was also beautiful, making it perfect for gifting.",
  },
  {
    id: 6,
    rating: 5,
    author: "Michael C.",
    location: "Kyiv",
    text: "Fast delivery and professional handling. The bouquet was exactly as shown in the photos. Very satisfied with the quality and service!",
  },
  {
    id: 7,
    rating: 4,
    author: "Isabella K.",
    location: "Vinnytsia",
    text: "Every flower was handpicked with care. The fragrance fills my entire room. Worth every penny!",
  },
  {
    id: 8,
    rating: 3,
    author: "David P.",
    location: "Chernihiv",
    text: "I've ordered from Flora multiple times now. They consistently deliver excellence and creativity. Their staff is incredibly helpful!",
  },
];

export async function seedFeedback(prisma) {
  await prisma.feedback.createMany({ data: feedback });
  return feedback.length;
}
