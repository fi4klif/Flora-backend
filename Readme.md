# Flora - Flower Shop REST API (Backend)

[English](#english) | [Українська](#українська)

- [Live Preview](https://fi4klif.github.io/UMT-markup-practice-Savchenko-Maksym/)
- [Figma](https://www.figma.com/design/2Tj16H7IO7dq1ViTvIh57V/Flora?node-id=5999-10563&p=f&t=NXqhW9cuJ0NWbx59-0)
- [Backend](https://github.com/fi4klif/Flora-backend)

## <a name="english"></a>🇬🇧 English

### Short Description

This is the server-side part of the Flora web application. It provides a robust RESTful API built with Node.js and Express to manage bouquets, customer orders, and reviews. The application uses a layered architecture, interacts with a PostgreSQL database via Prisma ORM, handles image uploads to Cloudinary, and provides standardized paginated responses.

### Tech Stack

- **Runtime & Framework:** Node.js, Express.js
- **Database & ORM:** PostgreSQL, Prisma ORM
- **Cloud Storage:** Cloudinary (via Multer & Streamifier)
- **Validation:** Joi
- **Documentation:** Swagger UI

### Architecture & Features

- **Layered Architecture:** Clear separation of concerns (`routes` -> `controllers` -> `services` -> `models`).
- **Prisma Integration:** Centralized data models (`schema.prisma`) with typed queries.
- **Dynamic DB Pagination:** Helper module translating query parameters (`page`, `perPage`, `sortBy`) directly into Prisma queries (`skip`, `take`, `orderBy`) for maximum performance.
- **Cloudinary Integration:** Direct memory-to-cloud image streaming, optimizing server resources. Includes automatic cleanup of old images.
- **Robust Seeding System:** Script to automatically clean the DB, reset sequence counters, seed test data, and upload local assets to Cloudinary.
- **Standardized Responses:** Unified API response format containing `data` (array of items) and `meta` (pagination info: `total`, `page`, `perPage`).

### How to Run Locally

1. **Clone the repository and install dependencies:**

   ```bash
   git clone <your-repo-url>
   cd Flora-backend
   npm install
   ```

2. **Environment Variables:**
   Create a `.env` file in the root directory and configure the following variables:

   ```
    PORT=3000
    DATABASE_URL="postgresql://user:password@localhost:5432/flora_db?schema=public"

    # Cloudinary Credentials
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
   ```

3. **Database Setup (Prisma):**
   Ensure your PostgreSQL server is running, then execute:

   ```
   npx prisma generate
   npx prisma db push
   ```

4. **Seed the Database (Optional but recommended):**
   Populate the database with initial bouquets and reviews:

   ```
   npm run seed
   ```

5. **Start the Development Server:**

   ```
   npm run dev
   ```

### API Documentation (Swagger)

Once the server is running, you can explore and interact with the API endpoints using the auto-generated Swagger UI.
Open your browser and navigate to: `http://localhost:3000/api-docs`

## <a name="українська"></a>🇺🇦 Українська

### Короткий опис

Це серверна частина веб-додатку Flora. Вона надає потужний RESTful API, побудований на Node.js та Express, для управління букетами, замовленнями клієнтів та відгуками. Додаток використовує шарувату архітектуру, взаємодіє з базою даних PostgreSQL через Prisma ORM, обробляє завантаження зображень у Cloudinary та повертає стандартизовані відповіді з пагінацією.

### Технологічний стек

- **Runtime та Framework:** Node.js, Express.js
- **База даних та ORM:** PostgreSQL, Prisma ORM
- **Хмарне сховище:** Cloudinary (через Multer & Streamifier)
- **Валідація:** Joi
- **Документація:** Swagger UI

### Архітектура та можливості

- **Шарувата архітектура:** Чітке розділення відповідальності (`routes` → `controllers` → `services` → `models`).
- **Інтеграція Prisma:** Централізовані моделі даних (`schema.prisma`) з типізованими запитами.
- **Динамічна пагінація БД:** Модуль-помічник, який перетворює параметри запиту (`page`, `perPage`, `sortBy`) безпосередньо в запити Prisma (`skip`, `take`, `orderBy`) для максимальної продуктивності.
- **Інтеграція Cloudinary:** Пряма передача зображень з пам’яті в хмару, що оптимізує ресурси сервера. Включає автоматичне очищення старих зображень.
- **Потужна система сідінгу:** Скрипт для автоматичного очищення БД, скидання лічильників послідовностей, заповнення тестовими даними та завантаження локальних файлів у Cloudinary.
- **Стандартизовані відповіді:** Єдиний формат відповіді API, що містить `data` (масив елементів) та `meta` (інформація про пагінацію: `total`, `page`, `perPage`).

### Як запустити локально

1. **Клонування репозиторію та встановлення залежностей:**

   ```bash
   git clone <your-repo-url>
   cd Flora-backend
   npm install
   ```

2. **Змінні середовища:**
   Створіть файл `.env` у корені проєкту та налаштуйте наступні змінні:

   ```
    PORT=3000
    DATABASE_URL="postgresql://user:password@localhost:5432/flora_db?schema=public"

    # Cloudinary Credentials
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
   ```

3. **Налаштування бази даних (Prisma):**
   Переконайтеся, що сервер PostgreSQL запущений, після чого виконайте:

   ```
   npx prisma generate
   npx prisma db push
   ```

4. **Наповнення бази даних (за бажанням, але рекомендується):**
   Заповніть базу початковими букетами та відгуками:

   ```
   npm run seed
   ```

5. **Запуск сервера розробки:**

   ```
   npm run dev
   ```

### Документація API (Swagger)

Після запуску сервера ви можете переглядати та взаємодіяти з ендпоінтами API за допомогою авто-згенерованої Swagger UI.  
Відкрийте браузер та перейдіть за адресою: `http://localhost:3000/api-docs`
