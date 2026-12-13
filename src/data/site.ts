import type { LucideIcon } from "lucide-react";
import {
  DraftingCompass,
  Gauge,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";

export const company = {
  shortName: "ООО «ИКЦ ЭкспертПро»",
  name: "Инженерно-консалтинговый центр «ЭкспертПро»",
  site: "https://expertpro96.ru/",
  feedback: "https://expertpro96.ru/feedback/",
  privacy:
    "https://expertpro96.ru/soglasie--na-obrabotku-personalnykh-dannykh/",
  cookies: "https://expertpro96.ru/cookie/",
  email: "2063053@mail.ru",
  telegram: "https://t.me/+79327070555",
  max: "https://max.ru/u/f9LHodD0cOKUIEKfUUUjiW2lOGs6UWX6JoXUQ326sznbzGHQYhV3qsyKnD8",
} as const;

export const navigation = [
  { label: "Услуги", href: "#uslugi" },
  { label: "О компании", href: "#o-kompanii" },
  { label: "Проекты", href: "#proekty" },
  { label: "Контакты", href: "#kontakty" },
] as const;

export type ServiceDirection = {
  id: string;
  number: string;
  title: string;
  icon: LucideIcon;
  items: string[];
  href: string;
};

export const serviceDirections: ServiceDirection[] = [
  {
    id: "prombezopasnost",
    number: "01",
    title: "Промышленная безопасность. Услуги",
    icon: ShieldCheck,
    items: [
      "Регистрация ОПО в Ростехнадзоре с присвоением класса опасности",
      "Лицензия Ростехнадзора на эксплуатацию ОПО I, II и III класса опасности",
      "Положение о производственном контроле",
      "План мероприятий по локализации и ликвидации последствий аварий на ОПО",
    ],
    href: "https://expertpro96.ru/service/ekspluataciya_opasnyh_proizvodstvennyh_obektov/",
  },
  {
    id: "ekspertiza",
    number: "02",
    title: "Экспертиза промышленной безопасности",
    icon: SearchCheck,
    items: [
      "Экспертиза зданий и сооружений на опасных производственных объектах",
      "Экспертиза технических устройств на ОПО",
      "Экспертиза сетей газопотребления и газораспределения",
      "Экспертиза проектной документации",
    ],
    href: "https://expertpro96.ru/service/ekspertiza-promyshlennoy-bezopasnosti/",
  },
  {
    id: "proektirovanie",
    number: "03",
    title: "Проектирование опасных производственных объектов",
    icon: DraftingCompass,
    items: [
      "Технологический регламент ОПО",
      "Проект технического перевооружения опасного производственного объекта",
      "Проект на консервацию опасного производственного объекта",
      "Технологические решения для ОПО",
    ],
    href: "https://expertpro96.ru/service/proektirovanie-opasnykh-proizvodstvennykh-obektov/",
  },
  {
    id: "diagnostika",
    number: "04",
    title: "Техническое диагностирование и обследование",
    icon: Gauge,
    items: [
      "Обследование зданий и сооружений",
      "Обследование промышленных дымовых труб котельных",
      "Освидетельствование оборудования, работающего под избыточным давлением",
      "Обследование защитных сооружений гражданской обороны",
    ],
    href: "https://expertpro96.ru/service/tekhnicheskoe-diagnostirovanie-i-obsledovanie/",
  },
];

export const heroFacts = [
  {
    value: "4 офиса",
    label: "Екатеринбург, Тюмень, Пермь, Калининград",
  },
  { value: "с 2014 года", label: "работа инженерно-консалтингового центра" },
  {
    value: "Лаборатория НК",
    label: "собственная лаборатория неразрушающего контроля",
  },
  {
    value: "Опыт 5+ лет",
    label: "профессиональный опыт аттестованных специалистов",
  },
];

export const principles = [
  {
    number: "01",
    title: "Максимум качества",
    text: "От полного погружения в потребности заказчика до категорического соблюдения оговоренных сроков.",
  },
  {
    number: "02",
    title: "Максимум эффективности",
    text: "Решение любого правового или юридического вопроса в области промышленной безопасности с помощью опытного в нужной области специалиста.",
  },
  {
    number: "03",
    title: "Минимизация сложностей",
    text: "Долгосрочные договоры о сотрудничестве и удобные формы оплаты.",
  },
] as const;

export type ProjectCase = {
  number: string;
  client: string;
  tags: string[];
  href: string;
};

export const projectCases: ProjectCase[] = [
  {
    number: "01",
    client: "АО «Вухин»",
    tags: ["Консервация ОПО", "Экспертиза ПБ", "Исключение ОПО"],
    href: "https://expertpro96.ru/portfolio/konservatsiya--likvidatsiya--tekh-perevooruzhenie-/ao-vukhin/",
  },
  {
    number: "02",
    client: "ООО «ЯМАЛ-ЭНЕРГО»",
    tags: ["Лицензия Ростехнадзора"],
    href: "https://expertpro96.ru/portfolio/litsenziya-rostekhnadzora/ooo-yamal-energo/",
  },
  {
    number: "03",
    client: "АО «Уральский завод гражданской авиации»",
    tags: ["Техническое диагностирование"],
    href: "https://expertpro96.ru/portfolio/tekhnicheskoe-diagnostirovanie/ao-uralskiy-zavod-grazhdanskoy-aviatsii/",
  },
];

export type Office = {
  city: string;
  address: string;
  phone: string;
  phoneHref: string;
};

export const offices: Office[] = [
  {
    city: "Екатеринбург",
    address: "620012, г. Екатеринбург, ул. Машиностроителей д.19, оф. 507",
    phone: "+7 (343) 206-30-53",
    phoneHref: "tel:+73432063053",
  },
  {
    city: "Тюмень",
    address: "625046, Тюмень, ул. Широтная, д.129, кор.2",
    phone: "+7 (3452) 61-36-79",
    phoneHref: "tel:+73452613679",
  },
  {
    city: "Пермь",
    address: "614094, г. Пермь, ул. Вильвенская, 2.",
    phone: "+7 (342) 248-67-48",
    phoneHref: "tel:+73422486748",
  },
  {
    city: "Калининград",
    address: "236022, Калининград, ул. Носова, 5-11.",
    phone: "+7 (401) 247-10-47",
    phoneHref: "tel:+74012471047",
  },
];

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
