/**
 * ============================================================
 * MIEL & BLOOM — УПРАВЛЕНИЕ САЙТОМ И КАТАЛОГОМ БЕЗ БАЗЫ ДАННЫХ
 * ============================================================
 * Чтобы обновить контакты или добавить новый букет:
 * просто отредактируйте этот файл и сохраните его на GitHub!
 */

window.SITE_CONFIG = {
  brandName: "Miel & Bloom",
  subtitle: "Мастерская Маргариты",
  city: "Стерлитамак",
  district: "р-н Сода (Краснознаменский)",

  // ВАЖНО: Замените на реальные данные маминой второй симки!
  // Формат WhatsApp: только цифры, начиная с 7 (без + и пробелов)
  whatsappNumber: "79173677764",
  // Юзернейм в Telegram БЕЗ символа @ (например: "miel_bloom_str")
  telegramUsername: "miel_bloom_str",
  // Ссылки на соцсети и Авито (если пока нет, оставьте пустые кавычки "")
  vkUrl: "https://vk.com/",
  avitoUrl: "https://avito.ru/user/d7383907e4a840795f4e33c43aa7e47e/profile",
  pinterestUrl: ""
};

/**
 * Справочник размеров (как у одежды) — отображается в шпаргалке и карточках
 */
window.SIZE_GUIDE = {
  XXS: { label: "XXS", desc: "Комплимент (~8–12 см)", hint: "Фигурки и мини-наборы в коробочке" },
  XS:  { label: "XS",  desc: "Мини (~14–18 см)",      hint: "Идеально на рабочий стол или полку" },
  S:   { label: "S",   desc: "Уютный (~19–23 см)",    hint: "Аккуратный подарок в кашпо или корзинке" },
  M:   { label: "M",   desc: "Классика (~24–30 см)",  hint: "Полноценный букет, который сразу замечают" },
  L:   { label: "L",   desc: "Эффектный (~31–38 см)", hint: "Пышная композиция для особого повода" },
  XL:  { label: "XL",  desc: "Гранд (от 40 см)",      hint: "Роскошный главный подарок или декор" }
};

/**
 * КАТАЛОГ ТОВАРОВ
 * Как добавить новую работу:
 * Скопируйте любой блок { ... }, вставьте его в НАЧАЛО списка (чтобы новинка была первой),
 * поменяйте id (на уникальное число), title, price, category, size и image.
 *
 * Категории:
 * - "cashpot"    -> В кашпо и декоре (домики, велосипеды, лейки, бокалы)
 * - "boxes"      -> Шляпные коробки и корзины
 * - "stabilized" -> Стабилизированные цветы
 * - "gifts"      -> Наборы и праздники (Новый год, фигурки, комплименты)
 */
window.CATALOG_ITEMS = [
  {
    "id": 1796405124784,
    "title": "Тест2",
    "price": 1600,
    "size": "M",
    "category": "stabilized",
    "categoryLabel": "Стабилизированные",
    "stock": 1,
    "inStock": true,
    "isNew": true,
    "occasion": [
      "friend",
      "mom",
      "love",
      "holiday",
      "home"
    ],
    "material": "Стабилизированные цветы",
    "description": "Ароматная композиция,собранная с душой..",
    "image": "images/test2-1796405121060.jpg"
  },
  {
    "id": 101,
    "title": "Золотая коробка с оленем и заснеженной елью",
    "price": 2000,
    "size": "L",
    "category": "gifts",
    "categoryLabel": "Наборы и праздники",
    "stock": 1,
    "inStock": true,
    "isNew": true,
    "occasion": [
      "holiday",
      "wow",
      "home"
    ],
    "material": "Декор, хвоя, бархатная роза, шляпная коробка",
    "description": "Статусная интерьерная композиция «Счастливого Нового Года». Не боится мороза при доставке и будет украшать дом несколько зим подряд.",
    "image": "images/zolotaya-korobka-olen.jpg"
  },
  {
    "id": 102,
    "title": "Кашпо-домик с ромашками и герберами",
    "price": 850,
    "size": "S",
    "category": "cashpot",
    "categoryLabel": "В кашпо и декоре",
    "stock": 1,
    "inStock": true,
    "isNew": true,
    "occasion": [
      "friend",
      "mom",
      "teacher",
      "home"
    ],
    "material": "Мыльные цветы, гипсовое кашпо-домик",
    "description": "Тёплый солнечный домик, который приносит весну в любую комнату. Идеальный подарок на новоселье, день рождения или просто для настроения.",
    "image": "images/domik-romashki.jpg"
  },
  {
    "id": 103,
    "title": "Стабилизированные розы и лагурус в пудровых тонах",
    "price": 1600,
    "size": "L",
    "category": "stabilized",
    "categoryLabel": "Стабилизированные",
    "stock": 1,
    "inStock": true,
    "isNew": false,
    "occasion": [
      "love",
      "mom",
      "wow"
    ],
    "material": "Стабилизированные розы, сухоцветы, лагурус",
    "description": "Натуральные цветы, прошедшие бережную стабилизацию. Сохраняют свежесть и природную нежность от 3 до 5 лет без единой капли воды.",
    "image": "images/stabilizirovannye-rozy.jpg"
  },
  {
    "id": 104,
    "title": "Фея-зайка в вязаном кашпо с крылышками",
    "price": 1400,
    "size": "M",
    "category": "gifts",
    "categoryLabel": "Наборы и праздники",
    "stock": 1,
    "inStock": true,
    "isNew": true,
    "occasion": [
      "friend",
      "holiday",
      "love"
    ],
    "material": "Текстильная куколка, декор, плюшевое кашпо",
    "description": "Очень нежная зефирная композиция для девушки, сестры или дочки. Выглядит как иллюстрация из сказки.",
    "image": "images/feya-zayka.jpg"
  },
  {
    "id": 105,
    "title": "Букет пионовидных роз «Maison des Fleurs»",
    "price": 1300,
    "size": "M",
    "category": "boxes",
    "categoryLabel": "Шляпные коробки",
    "stock": 1,
    "inStock": true,
    "isNew": false,
    "occasion": [
      "mom",
      "love",
      "friend",
      "teacher"
    ],
    "material": "Мыльные пионовидные розы, гипсофила, коробка",
    "description": "Романтичная классика в нежных розово-кремовых оттенках с тонким цветочным ароматом. Готовый букет, которому не нужна ваза.",
    "image": "images/maison-rozy.jpg"
  },
  {
    "id": 106,
    "title": "Композиция в бокале с белочкой и голубой совой",
    "price": 1350,
    "size": "M",
    "category": "gifts",
    "categoryLabel": "Наборы и праздники",
    "stock": 1,
    "inStock": true,
    "isNew": true,
    "occasion": [
      "holiday",
      "friend",
      "home"
    ],
    "material": "Стеклянный бокал, гипсовый поднос, мыльная сова",
    "description": "Двойная композиция на стильном белом гипсовом подносе: зимний бокал с белочкой и отдельная милая голубая совушка из мыла.",
    "image": "images/bokal-belochka-sova.jpg"
  },
  {
    "id": 107,
    "title": "Подсолнухи в белом кашпо (интерьерный букет)",
    "price": 1500,
    "size": "M",
    "category": "stabilized",
    "categoryLabel": "Стабилизированные",
    "stock": 1,
    "inStock": true,
    "isNew": false,
    "occasion": [
      "home",
      "friend",
      "mom"
    ],
    "material": "Сухоцветы и стабилизированные акценты",
    "description": "Яркий солнечный акцент, который заряжает уютом даже в пасмурный день. Отлично смотрится на кухне, в гостиной или кабинете.",
    "image": "images/podsolnuhi.jpg"
  },
  {
    "id": 108,
    "title": "Сиренево-розовый букет в желтом велосипеде",
    "price": 1300,
    "size": "M",
    "category": "cashpot",
    "categoryLabel": "В кашпо и декоре",
    "stock": 1,
    "inStock": true,
    "isNew": false,
    "occasion": [
      "friend",
      "mom",
      "teacher"
    ],
    "material": "Мыльные лилии и розы, декоративное кашпо-велосипед",
    "description": "Необычная форма вместо привычной обертки: кашпо-велосипед останется радовать интерьер и после того, как вы захотите использовать лепестки.",
    "image": "images/velosiped-zhelty.jpg"
  },
  {
    "id": 109,
    "title": "Розовый зайчик в красных саночках",
    "price": 1100,
    "size": "S",
    "category": "gifts",
    "categoryLabel": "Наборы и праздники",
    "stock": 1,
    "inStock": true,
    "isNew": true,
    "occasion": [
      "holiday",
      "friend",
      "teacher"
    ],
    "material": "Мыльная фигурка зайчика, деревянные санки, звезда",
    "description": "Очаровательный зимний подарок в деревянных саночках. Пахнет праздником, не растает и не завянет.",
    "image": "images/sanochki-zayka.jpg"
  },
  {
    "id": 110,
    "title": "Нежный букет в голубом велосипеде",
    "price": 1200,
    "size": "M",
    "category": "cashpot",
    "categoryLabel": "В кашпо и декоре",
    "stock": 1,
    "inStock": true,
    "isNew": false,
    "occasion": [
      "friend",
      "mom",
      "home"
    ],
    "material": "Мыльные розы, ромашки, декоративный велосипед",
    "description": "Воздушная пастельная композиция — бестселлер среди подарков подругам, учителям и молодым мамам.",
    "image": "images/velosiped-goluboy.jpg"
  },
  {
    "id": 111,
    "title": "Весенняя корзинка с розовыми лилиями",
    "price": 900,
    "size": "S",
    "category": "boxes",
    "categoryLabel": "Шляпные коробки",
    "stock": 1,
    "inStock": true,
    "isNew": false,
    "occasion": [
      "teacher",
      "mom",
      "friend"
    ],
    "material": "Мыльные лилии и бутоны роз, белая корзинка",
    "description": "Лёгкий и нежный букетик с ручкой — удобно нести в подарок, комфортный бюджет и всегда аккуратный вид.",
    "image": "images/korzinka-lilii.jpg"
  },
  {
    "id": 112,
    "title": "Нежные цветы из мыла в бокале",
    "price": 800,
    "size": "XS",
    "category": "cashpot",
    "categoryLabel": "В кашпо и декоре",
    "stock": 1,
    "inStock": true,
    "isNew": false,
    "occasion": [
      "teacher",
      "friend"
    ],
    "material": "Стеклянный бокал, мыльные цветы и зелень",
    "description": "Компактный знак внимания для рабочего стола, салона красоты или туалетного столика.",
    "image": "images/bokal-nezhny.jpg"
  },
  {
    "id": 113,
    "title": "Уютный мыльный букет в декоративной лейке",
    "price": 700,
    "size": "XS",
    "category": "cashpot",
    "categoryLabel": "В кашпо и декоре",
    "stock": 1,
    "inStock": true,
    "isNew": false,
    "occasion": [
      "teacher",
      "friend",
      "home"
    ],
    "material": "Металлическая мини-лейка (терракота/крем), мыльные цветы",
    "description": "Милый недорогой комплимент с характером. В наличии 2 оттенка кашпо: теплый терракотовый и нежный кремовый.",
    "image": "images/leyka.jpg"
  },
  {
    "id": 114,
    "title": "Подарочный набор «Дед Мороз и Снегурочка» / «Снеговик»",
    "price": 350,
    "size": "XXS",
    "category": "gifts",
    "categoryLabel": "Наборы и праздники",
    "stock": 3,
    "inStock": true,
    "isNew": true,
    "occasion": [
      "holiday",
      "teacher"
    ],
    "material": "Фигурное ароматное мыло ручной работы, коробка с лентой",
    "description": "Идеальный бюджетный комплимент коллегам, воспитателям, соседям или детям. При покупке нескольких наборов — уточните наличие нужных фигурок!",
    "image": "images/nabor-ded-moroz.jpg"
  }
];
