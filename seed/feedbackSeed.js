export const feedback = [
  {
    rating: 4,
    author: "Emma T.",
    text: "Flora made my anniversary unforgettable with their beautiful arrangement!",
  },
  {
    rating: 5,
    author: "Daniel R.",
    text: "Absolutely stunning bouquet! It looked even better than the photo and arrived right on time.",
  },
  {
    rating: 5,
    author: "Olivia M.",
    text: "The service was exceptional, and the flowers were fresh!",
  },
  {
    rating: 3,
    author: "James L.",
    text: "I ordered for my mother's birthday and she was thrilled! The flowers lasted for two weeks, which is impressive. Highly recommend!",
  },
  {
    rating: 2,
    author: "Sophie B.",
    text: "The attention to detail in every arrangement is remarkable. The packaging was also beautiful, making it perfect for gifting.",
  },
  {
    rating: 5,
    author: "Michael C.",
    text: "Fast delivery and professional handling. The bouquet was exactly as shown in the photos. Very satisfied with the quality and service!",
  },
  {
    rating: 4,
    author: "Isabella K.",
    text: "Every flower was handpicked with care. The fragrance fills my entire room. Worth every penny!",
  },
  {
    rating: 3,
    author: "David P.",
    text: "I've ordered from Flora multiple times now. They consistently deliver excellence and creativity. Their staff is incredibly helpful!",
  },
];

export async function seedFeedback(prisma) {
  await prisma.feedback.createMany({ data: feedback });
  return feedback.length;
}
