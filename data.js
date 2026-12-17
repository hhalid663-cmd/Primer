// Настройки витрины. После правок сохраните этот файл в кодировке UTF-8.
const shopData = {
  contacts: {
    phone: "8 928 024 98 22", // Отображение на сайте и звонок
    whatsapp: "79280249822", // Только цифры, с кодом страны
    telegram: "", // Имя пользователя без @. Пустая строка скрывает кнопку.
  },

  delivery: {
    text: "Условия доставки и самовывоза уточняйте при оформлении заказа",
    pickup: "",
    area: "",
    cost: "",
    hours: "",
    terms: "",
  },
  sellerInfo: "", // Подтверждённые сведения о продавце для подвала

  // В поле photo укажите имя файла из assets/images/products/.
  // Рисунки art хранятся отдельно в assets/images/illustrations/.
  images: {
    hero: { art: "hero.webp", photo: "", alt: "Хинкали на расписной тарелке" },
    kitchen: { art: "kitchen.webp", photo: "", alt: "Лепка вареников на домашней кухне" },
    extra: { art: "34.webp", photo: "", alt: "Тесто и деревянная скалка" },
  },

  benefits: [
    { icon: "home", title: "Домашнее приготовление", text: "Знакомые домашние блюда для обеда или ужина." },
    { icon: "heart", title: "Семейное дело", text: "Мы поможем выбрать блюда для вашего семейного стола." },
    { icon: "cloche", title: "Разнообразный ассортимент", text: "От пельменей и мантов до национальных блюд и теста." },
    { icon: "clock", title: "Удобно готовить дома", text: "Подготовка уже позади. Остаётся приготовить любимое блюдо." },
  ],

  extraDough: ["Для самсы", "Для пирожков", "Для пиццы", "Для пельменей", "Для вареников", "Для галушек"],

  // art категории используется, когда нет индивидуальной иллюстрации товара.
  categories: [
    { id: "manti", name: "Манты и хинкали", art: "06.webp" },
    { id: "pelmeni", name: "Пельмени и вареники", art: "07.webp" },
    { id: "chebureki", name: "Чебуреки", art: "12.webp" },
    { id: "meat", name: "Горячее и мясное", art: "16.webp" },
    { id: "national", name: "Галушки и национальные блюда", art: "20.webp" },
    { id: "greens", name: "С начинкой из зелени", art: "26.webp" },
    { id: "dough", name: "Тесто", art: "28.webp" },
  ],

  // id — постоянный уникальный номер. Не меняйте и не повторяйте его.
  // unit — вес или количество в одной позиции. Если данных нет, оставьте "".
  products: [
    { id: 1, category: "manti", name: "Манты", unit: "1 кг", price: 450, art: "01.webp", photo: "" },
    { id: 2, category: "manti", name: "Манты розы", unit: "1 кг", price: 600, art: "02.webp", photo: "" },
    { id: 3, category: "manti", name: "Узбекские манты", unit: "1 кг", price: 550, art: "03.webp", photo: "" },
    { id: 5, category: "manti", name: "Открытые хинкали", unit: "1 кг", price: 600, art: "05.webp", photo: "" },
    { id: 6, category: "manti", name: "Грузинские хинкали", unit: "1 кг", price: 600, art: "06.webp", photo: "" },

    { id: 7, category: "pelmeni", name: "Пельмени", unit: "1 кг", price: 400, art: "07.webp", photo: "" },
    { id: 8, category: "pelmeni", name: "Мини пельмени", unit: "1 кг", price: 450, art: "08.webp", photo: "" },
    { id: 9, category: "pelmeni", name: "Косички пельмени", unit: "", price: 450, art: "09.webp", photo: "" },
    { id: 10, category: "pelmeni", name: "Вареники с творогом", unit: "1 кг", price: 400, art: "10.webp", photo: "" },
    { id: 11, category: "pelmeni", name: "Вареники с картошкой", unit: "1 кг", price: 350, art: "11.webp", photo: "" },

    { id: 12, category: "chebureki", name: "Чебуреки", unit: "5 шт", price: 350, art: "12.webp", photo: "" },
    { id: 13, category: "chebureki", name: "Чебуреки мини", unit: "1 кг", price: 500, art: "13.webp", photo: "" },

    { id: 14, category: "meat", name: "Голубцы", unit: "1 кг", price: 900, art: "14.webp", photo: "" },
    { id: 15, category: "meat", name: "Котлеты куриные", unit: "1 кг (10 шт)", price: 900, art: "15.webp", photo: "" },
    { id: 16, category: "meat", name: "Котлеты говяжие", unit: "1 кг (9 шт)", price: 1000, art: "16.webp", photo: "" },
    { id: 34, category: "meat", name: "Фрикадельки", unit: "1 кг", note: "26 шт. в 1 кг", price: 1000, art: "meatballs.webp", photo: "" },
    { id: 17, category: "meat", name: "Тефтели", unit: "1 кг (10 шт)", price: 1000, art: "17.webp", photo: "" },
    { id: 18, category: "meat", name: "Рулеты в тесте", unit: "1 кг (6 шт.)", price: 600, art: "18.webp", photo: "" },
    { id: 19, category: "meat", name: "Киевские котлеты", unit: "1 кг", price: 1400, art: "19.webp", photo: "" },

    { id: 20, category: "national", name: "Галушки", unit: "1 кг", price: 130, art: "20.webp", photo: "" },
    { id: 21, category: "national", name: "Ушки галушки", unit: "1 кг", price: 150, art: "21.webp", photo: "" },
    { id: 22, category: "national", name: "Кукурузные галушки", unit: "1 кг", price: 150, art: "22.webp", photo: "" },
    { id: 23, category: "national", name: "Бешпармак", unit: "1 кг", price: 150, art: "23.webp", photo: "" },
    { id: 24, category: "national", name: "Сискалш кукурузные", unit: "1 кг (10 шт)", price: 350, art: "24.webp", photo: "" },
    { id: 25, category: "national", name: "Тоьпш кукурузные", unit: "1 кг", price: 400, art: "25.webp", photo: "" },
    { id: 4, category: "national", name: "Паччахь галнаш", unit: "1 кг", price: 500, art: "04.webp", photo: "" },

    { id: 26, category: "greens", name: "С черемшой", unit: "1 кг", price: 900, art: "26.webp", photo: "" },
    { id: 27, category: "greens", name: "С крапивой", unit: "1 кг", price: 600, art: "27.webp", photo: "" },

    { id: 28, category: "dough", name: "Тесто для мантов", unit: "1 кг", price: 120, art: "28.webp", photo: "" },
    { id: 29, category: "dough", name: "Тесто дрожжевое", unit: "1 кг", price: 150, art: "29.webp", photo: "" },
    { id: 30, category: "dough", name: "Тесто на молоке", unit: "1 кг", price: 200, art: "30.webp", photo: "" },
    { id: 31, category: "dough", name: "Раскатанное тесто", unit: "100 шт.", price: 400, art: "31.webp", photo: "" },
    { id: 32, category: "dough", name: "Яичная лапша", unit: "250 г", price: 200, art: "32.webp", photo: "" },
    { id: 33, category: "dough", name: "Слоёное тесто", unit: "500 г", price: 250, art: "33.webp", photo: "" },
  ],
};
