// Client facts for the homepage. Source: veon/client.json and design/concept.md. Nothing here is invented.
export const FUTURE_NOTE = "Розділ у розробці";

export const phones = [
  { href: "tel:+380980224000", label: "098 022 40 00", operator: "Kyivstar" },
  { href: "tel:+380666111552", label: "066 611 15 52", operator: "Vodafone" },
] as const;

export const primaryPhone = phones[0];
export const email = "info@elitavto.dp.ua";

export const hours = [
  { days: "Пн–Пт", full: "Понеділок – пʼятниця", time: "9:00–18:00" },
  { days: "Сб", full: "Субота", time: "9:00–15:00" },
] as const;
export const hoursShort = "Пн–Пт 9:00–18:00, Сб 9:00–15:00";

export const address = {
  street: "Вартових неба, 26",
  city: "Дніпро",
  entrance: "вхід з боку вул. Січових Стрільців",
};
export const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Дніпро, вул. Вартових неба, 26");

const body = (lines: string[]) => encodeURIComponent(lines.join("\r\n"));
export const mailto = (subject: string, lines: string[] = []) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${lines.length ? `&body=${body(lines)}` : ""}`;

export const mailOil = mailto("Підбір масла", [
  "Добрий день!",
  "",
  "Марка, модель і рік авто:",
  "VIN (якщо є):",
  "Яке масло потрібне (моторне, трансмісійне…):",
  "Телефон для звʼязку:",
]);
export const mailSto = mailto("Постачання для СТО", [
  "Добрий день!",
  "",
  "Назва СТО і місто:",
  "Що потрібно постачати:",
  "Контактна особа і телефон:",
]);

export const nav = [
  { href: "#marky", label: "Запчастини" },
  { href: "#pidbir", label: "Запит за VIN" },
  { href: "#masla", label: "Масла" },
  { href: "#dostavka", label: "Доставка" },
  { href: "#sto", label: "Для СТО" },
  { href: "#kontakty", label: "Контакти" },
] as const;

// Brands from the client's catalogue; `oil` = the maker's own oil is in the client's oil filter (C-009).
export const brands: { name: string; oil?: string }[] = [
  { name: "Audi", oil: "є масло VAG" },
  { name: "BMW", oil: "є оригінальне масло BMW" },
  { name: "Chevrolet" },
  { name: "Ford", oil: "є оригінальне масло Ford" },
  { name: "Honda", oil: "є оригінальне масло Honda" },
  { name: "Hyundai", oil: "є оригінальне масло Hyundai" },
  { name: "Kia" },
  { name: "Land Rover", oil: "є оригінальне масло Land Rover" },
  { name: "Mazda", oil: "є оригінальне масло Mazda" },
  { name: "Mercedes-Benz", oil: "є оригінальне масло Mercedes-Benz" },
  { name: "Mitsubishi", oil: "є оригінальне масло Mitsubishi" },
  { name: "Nissan", oil: "є оригінальне масло Nissan" },
  { name: "Renault" },
  { name: "Skoda", oil: "є масло VAG" },
  { name: "Toyota", oil: "є оригінальне масло Toyota" },
  { name: "VW", oil: "є масло VAG" },
];

export const oilTypes = ["Моторні", "Трансмісійні", "Гідравлічні", "Компресорні", "Індустріальні", "Універсальні"];
export const oilMakers = ["BMW", "Ford", "Hyundai", "Land Rover", "Mazda", "Mercedes-Benz", "Mitsubishi Motors", "MOBIS", "Nissan", "Toyota", "VAG"];
export const oilBrands = ["Castrol", "Elf", "Mobil", "Motul", "SWAG", "VATOIL"];

export const motul = [
  { img: "motul-8100-x-clean-fe", name: "Motul 8100 X-clean FE 5W-30", use: "для авто" },
  { img: "motul-7100-4t", name: "Motul 7100 4T 15W-50", use: "для мото" },
  { img: "motul-outboard-tech-4t", name: "Motul Outboard Tech 4T 10W-40", use: "для човнів" },
];
