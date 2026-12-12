export type Language = "ru" | "ro";

export type ProjectMockupId = "aura-nails" | "roast-and-go" | "luxe-gift-box";

export interface PortfolioCase {
  id: ProjectMockupId;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  telegramText: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  detail: string;
}

export interface PortfolioTranslations {
  hero: {
    status: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    telegramIntro: string;
    copied: string;
  };
  meta: {
    languageLabel: string;
    localTimeLabel: string;
    contactsLabel: string;
  };
  cases: {
    sectionLabel: string;
    openLabel: string;
    items: PortfolioCase[];
  };
  pricing: {
    title: string;
    hint: string;
    items: PricingTier[];
  };
  process: {
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  footer: {
    copyright: string;
    freeConceptCta: string;
    freeConceptMessage: string;
  };
}

import { SITE_CONFIG } from "./config";

export const translations: Record<Language, PortfolioTranslations> = {
  ru: {
    hero: {
      status: "Доступен для заказов",
      title: "Сайты, после которых вам пишут сами",
      subtitle:
        "Вместо скучного Taplink — быстрый сайт за 2–4 дня, который продаёт на телефоне. На русском и румынском, без созвонов и с бесплатным концептом.",
      primaryCta: "Написать в Telegram",
      secondaryCta: "Смотреть работы",
      telegramIntro: "Привет! Хочу обсудить создание сайта для моего бизнеса.",
      copied: "Скопировано",
    },
    meta: {
      languageLabel: "Язык",
      localTimeLabel: "Кишинёв",
      contactsLabel: "Связь",
    },
    cases: {
      sectionLabel: "Избранные работы",
      openLabel: "Открыть кейс",
      items: [
        {
          id: "aura-nails",
          title: "Aura Nails Chișinău",
          subtitle: "Сайт-визитка вместо Taplink",
          description:
            "Минималистичная страница для бьюти-мастера с интерактивным прайсом, галереей и записью в WhatsApp в один клик.",
          tags: ["RU/RO", "2 дня", "Mobile-first"],
          href: SITE_CONFIG.projects.auraNails,
        },
        {
          id: "roast-and-go",
          title: "Roast & Go",
          subtitle: "Интерактивное онлайн-меню кофейни",
          description:
            "Быстрое QR-меню с выбором объёма, пересчётом цены на растительное молоко, конструктором добавок и картой точек.",
          tags: ["RU/RO", "3 дня", "QR-меню"],
          href: SITE_CONFIG.projects.roastAndGo,
        },
        {
          id: "luxe-gift-box",
          title: "Luxe Gift Box",
          subtitle: "Каталог боксов с заказом в Telegram",
          description:
            "Эстетичный витринный каталог премиальных наборов с мгновенной фильтрацией по поводу, выбором открытки и оформлением в Telegram без громоздкой корзины.",
          tags: ["RU/RO", "4 дня", "Каталог", "Telegram"],
          href: SITE_CONFIG.projects.luxeGiftBox,
        },
      ],
    },
    pricing: {
      title: "Форматы и цены",
      hint: "Нажмите на формат — откроется чат в Telegram",
      items: [
        {
          id: "taplink-card",
          name: "Сайт-визитка (Taplink)",
          price: "от 1 000 MDL",
          telegramText:
            "Привет! Интересует формат «Сайт-визитка (вместо Taplink)» (от 1 000 MDL).",
        },
        {
          id: "service-landing",
          name: "Лендинг под услугу",
          price: "от 2 000 MDL",
          telegramText:
            "Привет! Интересует формат «Лендинг под услугу (RU/RO)» (от 2 000 MDL).",
        },
        {
          id: "menu-catalog",
          name: "Онлайн-меню / Каталог",
          price: "от 2 500 MDL",
          telegramText:
            "Привет! Интересует формат «Онлайн-меню / Каталог» (от 2 500 MDL).",
        },
      ],
    },
    process: {
      title: "Как работаем",
      subtitle: "Прозрачно, быстро и без созвонов",
      steps: [
        {
          num: "01",
          title: "Бриф в чате",
          detail: "Вы присылаете фото, прайс и ссылку на Instagram",
        },
        {
          num: "02",
          title: "Прототип за 1–2 дня",
          detail: "Смотрите прямо с телефона, до 2 кругов правок",
        },
        {
          num: "03",
          title: "Запуск и передача",
          detail: "Подключаю домен, настраиваю и передаю готовый сайт",
        },
      ],
    },
    footer: {
      copyright: "Ekiliot • Chișinău, Moldova",
      freeConceptCta: "Накину черновой концепт бесплатно → Telegram",
      freeConceptMessage:
        "Привет! Хочу бесплатный черновой концепт сайта для моего проекта.",
    },
  },
  ro: {
    hero: {
      status: "Disponibil pentru proiecte",
      title: "Site-uri după care clienții îți scriu singuri",
      subtitle:
        "În loc de un Taplink banal — un site rapid în 2–4 zile care vinde de pe telefon. În română și rusă, fără apeluri și cu concept gratuit.",
      primaryCta: "Scrie pe Telegram",
      secondaryCta: "Vezi lucrările",
      telegramIntro:
        "Salut! Aș dori să discutăm despre crearea unui site pentru afacerea mea.",
      copied: "Copiat",
    },
    meta: {
      languageLabel: "Limbă",
      localTimeLabel: "Chișinău",
      contactsLabel: "Contact",
    },
    cases: {
      sectionLabel: "Lucrări selectate",
      openLabel: "Deschide proiectul",
      items: [
        {
          id: "aura-nails",
          title: "Aura Nails Chișinău",
          subtitle: "Site-vizită în loc de Taplink",
          description:
            "Pagină minimalistă pentru salon de manichiură cu prețuri interactive, galerie și programare rapidă pe WhatsApp.",
          tags: ["RU/RO", "2 zile", "Mobile-first"],
          href: SITE_CONFIG.projects.auraNails,
        },
        {
          id: "roast-and-go",
          title: "Roast & Go",
          subtitle: "Meniu online pentru cafenea",
          description:
            "Meniu QR rapid cu selectare de volum, recalculare pentru lapte vegetal, extra-uri și harta locațiilor.",
          tags: ["RU/RO", "3 zile", "Meniu QR"],
          href: SITE_CONFIG.projects.roastAndGo,
        },
        {
          id: "luxe-gift-box",
          title: "Luxe Gift Box",
          subtitle: "Catalog cadouri cu comandă în Telegram",
          description:
            "Catalog curat pentru seturi cadou premium cu filtrare după ocazie, felicitare personalizată și comandă directă pe Telegram.",
          tags: ["RU/RO", "4 zile", "Catalog", "Telegram"],
          href: SITE_CONFIG.projects.luxeGiftBox,
        },
      ],
    },
    pricing: {
      title: "Formate și prețuri",
      hint: "Apasă pe format — se deschide chatul pe Telegram",
      items: [
        {
          id: "taplink-card",
          name: "Site-vizită (Taplink)",
          price: "de la 1 000 MDL",
          telegramText:
            "Salut! Mă interesează formatul «Site-vizită (Taplink)» (de la 1 000 MDL).",
        },
        {
          id: "service-landing",
          name: "Landing servicii",
          price: "de la 2 000 MDL",
          telegramText:
            "Salut! Mă interesează formatul «Landing servicii (RU/RO)» (de la 2 000 MDL).",
        },
        {
          id: "menu-catalog",
          name: "Meniu online / Catalog",
          price: "de la 2 500 MDL",
          telegramText:
            "Salut! Mă interesează formatul «Meniu online / Catalog» (de la 2 500 MDL).",
        },
      ],
    },
    process: {
      title: "Cum lucrăm",
      subtitle: "Transparent, rapid și fără apeluri",
      steps: [
        {
          num: "01",
          title: "Brief în chat",
          detail: "Îmi trimiți poze, prețuri și linkul de Instagram",
        },
        {
          num: "02",
          title: "Prototip în 1–2 zile",
          detail: "Îl testezi direct pe telefon, până la 2 runde de ajustări",
        },
        {
          num: "03",
          title: "Lansare și predare",
          detail: "Conectez domeniul, configurez și predau site-ul gata",
        },
      ],
    },
    footer: {
      copyright: "Ekiliot • Chișinău, Moldova",
      freeConceptCta: "Fac un concept gratuit → Telegram",
      freeConceptMessage:
        "Salut! Aș dori un concept gratuit pentru site-ul proiectului meu.",
    },
  },
};
