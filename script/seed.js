import "dotenv/config";
import sequelize, { connectDB } from "../db/connect.js";
import Bouquet from "../model/bouquetModel.js";

const sampleBouquets = [
  {
    title: "Сонячний рай",
    description: "Яскравий букет із жовтих подсонячників і лимонних герберів",
    price: 120.0,
    favorite: true,
  },
  {
    title: "Червоні троянди",
    description: "Класичний букет із 21 червоної троянди",
    price: 200.0,
    favorite: true,
  },
  {
    title: "Ніжна гармонія",
    description: "Букет в пастельних тонах з пеоніями та гіпсофілою",
    price: 180.0,
    favorite: false,
  },
  {
    title: "Тропічна вечірка",
    description: "Екзотичний букет з орхідей, антуріумів і бананової пальми",
    price: 250.0,
    favorite: true,
  },
  {
    title: "Весняний настрій",
    description: "Переповнений букет із тюльпанів, гіацинтів та мімози",
    price: 150.0,
    favorite: false,
  },
  {
    title: "Шоколадне мріяння",
    description: "Романтичний букет із коричневих троянд та орхідей",
    price: 190.0,
    favorite: true,
  },
  {
    title: "Свіжа ромашка",
    description: "Простий та елегантний букет із білих ромашок",
    price: 80.0,
    favorite: false,
  },
  {
    title: "Королевський букет",
    description: "Люкс букет із роз, лізіантусів та евкаліпту в золотому оформленні",
    price: 350.0,
    favorite: true,
  },
];

async function seed() {
  try {
    console.log("🌱 Починаємо сідування БД...");

    // Connect to database
    await connectDB();

    // Clear existing bouquets
    await Bouquet.destroy({ where: {} });
    console.log("🗑️  Очищено старі букети");

    // Create sample bouquets
    const createdBouquets = await Bouquet.bulkCreate(sampleBouquets);
    console.log(`✅ Створено ${createdBouquets.length} букетів`);

    // Display created bouquets
    console.log("\n📚 Створені букети:");
    createdBouquets.forEach((bouquet, index) => {
      console.log(`${index + 1}. ${bouquet.title} - ${bouquet.price}₴`);
    });

    console.log("\n✨ Сідування завершено успішно!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Помилка при сіденні:", error.message);
    process.exit(1);
  }
}

seed();
