export type Language = "ru" | "ro";

export type ProjectMockupId = "aura-nails" | "roast-and-go" | "luxe-gift-box";

export interface PortfolioCase {
  id: ProjectMockupId;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href: string;
  details: {
    task: string;
    features: string[];
    timeline: string;
    stack: string[];
  };
}

export interface PricingAddon {
  id: string;
  name: string;
  amount: number;
}

export interface PricingTier {
  id: string;
  name: string;
  short: string;
  amount: number;
  price: string;
  telegramText: string;
  addons: PricingAddon[];
}

export interface ProcessStep {
  num: string;
  badge: string;
  title: string;
  detail: string;
}

export interface PortfolioTranslations {
  hero: {
    status: string;
    statusShort: string;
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
    detailsLabel: string;
    sheet: {
      task: string;
      features: string;
      timeline: string;
      stack: string;
      openSite: string;
      wantSame: string;
      wantSameMessage: string;
      close: string;
    };
    items: PortfolioCase[];
  };
  pricing: {
    title: string;
    hint: string;
    baseLabel: string;
    addonsLabel: string;
    totalLabel: string;
    sendCta: string;
    messageIntro: string;
    messageEstimate: string;
    items: PricingTier[];
  };
  process: {
    title: string;
    subtitle: string;
    stepsLabel: string;
    riskFreeLabel: string;
    riskFreeValue: string;
    conceptCta: string;
    conceptMessage: string;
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
      statusShort: "Online",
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
      detailsLabel: "Подробнее",
      sheet: {
        task: "Задача",
        features: "Что сделано",
        timeline: "Срок",
        stack: "Стек",
        openSite: "Открыть сайт",
        wantSame: "Хочу так же",
        wantSameMessage:
          "Привет! Посмотрел кейс «{title}» — хочу похожий сайт для своего бизнеса.",
        close: "Закрыть",
      },
      items: [
        {
          id: "aura-nails",
          title: "Aura Nails Chișinău",
          subtitle: "Сайт-визитка вместо Taplink",
          description:
            "Минималистичная страница для бьюти-мастера с интерактивным прайсом, галереей и записью в WhatsApp в один клик.",
          tags: ["RU/RO", "2 дня", "Mobile-first"],
          href: SITE_CONFIG.projects.auraNails,
          details: {
            task: "Мастеру нужна была страница вместо Taplink, где клиентка за 10 секунд видит цены, работы и записывается без долгой переписки.",
            features: [
              "Прайс по вкладкам — тап по услуге открывает WhatsApp с готовым текстом",
              "Галерея работ с плавным увеличением фото",
              "Переключение RU / RO без перезагрузки",
              "Кнопка записи всегда под рукой и маршрут до салона",
            ],
            timeline: "2 дня",
            stack: ["Next.js", "Tailwind", "Framer Motion"],
          },
        },
        {
          id: "roast-and-go",
          title: "Roast & Go",
          subtitle: "Интерактивное онлайн-меню кофейни",
          description:
            "Быстрое QR-меню с выбором объёма, пересчётом цены на растительное молоко, конструктором добавок и картой точек.",
          tags: ["RU/RO", "3 дня", "QR-меню"],
          href: SITE_CONFIG.projects.roastAndGo,
          details: {
            task: "Кофейне нужно было QR-меню, которое открывается за секунду и удобно листается одной рукой прямо у стойки.",
            features: [
              "Объём 250 / 350 / 450 мл с мгновенным пересчётом цены",
              "Режим «на растительном молоке» с доплатой +15 MDL",
              "Конструктор добавок: сиропы, шоты, молоко",
              "Адреса трёх точек и часы работы в одном окне",
            ],
            timeline: "3 дня",
            stack: ["Next.js", "Tailwind", "Framer Motion"],
          },
        },
        {
          id: "luxe-gift-box",
          title: "Luxe Gift Box",
          subtitle: "Каталог боксов с заказом в Telegram",
          description:
            "Эстетичный витринный каталог премиальных наборов с мгновенной фильтрацией по поводу, выбором открытки и оформлением в Telegram без громоздкой корзины.",
          tags: ["RU/RO", "4 дня", "Каталог", "Telegram"],
          href: SITE_CONFIG.projects.luxeGiftBox,
          details: {
            task: "Сервису подарков нужен был стильный каталог, где заказ оформляется в Telegram — без корзины и онлайн-оплаты.",
            features: [
              "Фильтры по поводу и бюджету с плавной анимацией",
              "Карточка бокса с полным составом и заказом в 1 тап",
              "Форма подбора, которая собирает готовое сообщение",
              "Отдельный журнальный дизайн для телефона",
            ],
            timeline: "4 дня",
            stack: ["Next.js", "Tailwind", "Framer Motion", "Lenis"],
          },
        },
      ],
    },
    pricing: {
      title: "Форматы и цены",
      hint: "Соберите сайт — стоимость посчитается сама",
      baseLabel: "Формат",
      addonsLabel: "Дополнительно",
      totalLabel: "Итого, ориентир",
      sendCta: "Обсудить в Telegram",
      messageIntro: "Привет! Хочу сайт:",
      messageEstimate: "Ориентир по калькулятору:",
      items: [
        {
          id: "taplink-card",
          name: "Сайт-визитка (Taplink)",
          short: "Визитка",
          amount: 1000,
          price: "от 1 000 MDL",
          telegramText:
            "Привет! Интересует формат «Сайт-визитка (вместо Taplink)» (от 1 000 MDL).",
          addons: [
            { id: "gallery", name: "Галерея работ", amount: 300 },
            { id: "booking", name: "Прайс с записью", amount: 250 },
            { id: "reviews", name: "Блок отзывов", amount: 200 },
            { id: "domain", name: "Подключение домена", amount: 350 },
          ],
        },
        {
          id: "service-landing",
          name: "Лендинг под услугу",
          short: "Лендинг",
          amount: 2000,
          price: "от 2 000 MDL",
          telegramText:
            "Привет! Интересует формат «Лендинг под услугу (RU/RO)» (от 2 000 MDL).",
          addons: [
            { id: "reviews", name: "Отзывы и кейсы", amount: 300 },
            { id: "lead-form", name: "Форма заявки", amount: 350 },
            { id: "analytics", name: "Аналитика заявок", amount: 300 },
            { id: "domain", name: "Подключение домена", amount: 350 },
          ],
        },
        {
          id: "menu-catalog",
          name: "Онлайн-меню",
          short: "Меню",
          amount: 2500,
          price: "от 2 500 MDL",
          telegramText:
            "Привет! Интересует формат «Онлайн-меню» (от 2 500 MDL).",
          addons: [
            { id: "modifiers", name: "Объёмы и добавки", amount: 400 },
            { id: "filters", name: "Фильтры и поиск", amount: 350 },
            { id: "locations", name: "Сеть точек + QR", amount: 300 },
            { id: "quick-order", name: "Заказ с корзиной", amount: 450 },
          ],
        },
      ],
    },
    process: {
      title: "Как работаем",
      subtitle: "Прозрачно, быстро и без созвонов",
      stepsLabel: "Этапы",
      riskFreeLabel: "Черновой концепт до оплаты",
      riskFreeValue: "0 MDL",
      conceptCta: "Получить бесплатный концепт",
      conceptMessage:
        "Привет! Хочу получить бесплатный черновой концепт сайта для моего бизнеса.",
      steps: [
        {
          num: "01",
          badge: "15 мин",
          title: "Бриф в чате",
          detail: "Присылаете фото, прайс и ссылку на Instagram — без брифов на 10 страниц",
        },
        {
          num: "02",
          badge: "1–2 дня",
          title: "Живой прототип",
          detail: "Открываете готовый макет прямо на телефоне, вносим до 2 кругов правок",
        },
        {
          num: "03",
          badge: "День 3–4",
          title: "Запуск под ключ",
          detail: "Подключаю домен, настраиваю языки и передаю полностью готовый сайт",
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
      statusShort: "Online",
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
      detailsLabel: "Detalii",
      sheet: {
        task: "Sarcina",
        features: "Ce am făcut",
        timeline: "Termen",
        stack: "Tehnologii",
        openSite: "Deschide site-ul",
        wantSame: "Vreau la fel",
        wantSameMessage:
          "Salut! Am văzut proiectul «{title}» — vreau un site asemănător pentru afacerea mea.",
        close: "Închide",
      },
      items: [
        {
          id: "aura-nails",
          title: "Aura Nails Chișinău",
          subtitle: "Site-vizită în loc de Taplink",
          description:
            "Pagină minimalistă pentru salon de manichiură cu prețuri interactive, galerie și programare rapidă pe WhatsApp.",
          tags: ["RU/RO", "2 zile", "Mobile-first"],
          href: SITE_CONFIG.projects.auraNails,
          details: {
            task: "Maestra avea nevoie de o pagină în loc de Taplink, unde clienta vede în 10 secunde prețurile, lucrările și se programează fără corespondență lungă.",
            features: [
              "Prețuri pe file — un tap pe serviciu deschide WhatsApp cu mesaj gata",
              "Galerie de lucrări cu mărire fină a fotografiilor",
              "Comutare RU / RO fără reîncărcare",
              "Buton de programare mereu la îndemână și traseu până la salon",
            ],
            timeline: "2 zile",
            stack: ["Next.js", "Tailwind", "Framer Motion"],
          },
        },
        {
          id: "roast-and-go",
          title: "Roast & Go",
          subtitle: "Meniu online pentru cafenea",
          description:
            "Meniu QR rapid cu selectare de volum, recalculare pentru lapte vegetal, extra-uri și harta locațiilor.",
          tags: ["RU/RO", "3 zile", "Meniu QR"],
          href: SITE_CONFIG.projects.roastAndGo,
          details: {
            task: "Cafeneaua avea nevoie de un meniu QR care se deschide într-o secundă și se răsfoiește comod cu o mână, direct la tejghea.",
            features: [
              "Volum 250 / 350 / 450 ml cu recalcularea instantă a prețului",
              "Mod «lapte vegetal» cu supliment de +15 MDL",
              "Constructor de extra-uri: siropuri, shot-uri, lapte",
              "Adresele celor trei locații și programul într-o singură fereastră",
            ],
            timeline: "3 zile",
            stack: ["Next.js", "Tailwind", "Framer Motion"],
          },
        },
        {
          id: "luxe-gift-box",
          title: "Luxe Gift Box",
          subtitle: "Catalog cadouri cu comandă în Telegram",
          description:
            "Catalog curat pentru seturi cadou premium cu filtrare după ocazie, felicitare personalizată și comandă directă pe Telegram.",
          tags: ["RU/RO", "4 zile", "Catalog", "Telegram"],
          href: SITE_CONFIG.projects.luxeGiftBox,
          details: {
            task: "Serviciul de cadouri avea nevoie de un catalog elegant, unde comanda se face în Telegram — fără coș și plată online.",
            features: [
              "Filtre după ocazie și buget cu animație fină",
              "Fișa cutiei cu conținut complet și comandă într-un tap",
              "Formular de selecție care compune mesajul gata",
              "Design separat, în stil de revistă, pentru telefon",
            ],
            timeline: "4 zile",
            stack: ["Next.js", "Tailwind", "Framer Motion", "Lenis"],
          },
        },
      ],
    },
    pricing: {
      title: "Formate și prețuri",
      hint: "Configurează site-ul — prețul se calculează singur",
      baseLabel: "Format",
      addonsLabel: "Opțiuni",
      totalLabel: "Total estimativ",
      sendCta: "Discutăm pe Telegram",
      messageIntro: "Salut! Vreau un site:",
      messageEstimate: "Estimare din calculator:",
      items: [
        {
          id: "taplink-card",
          name: "Site-vizită (Taplink)",
          short: "Vizită",
          amount: 1000,
          price: "de la 1 000 MDL",
          telegramText:
            "Salut! Mă interesează formatul «Site-vizită (Taplink)» (de la 1 000 MDL).",
          addons: [
            { id: "gallery", name: "Galerie lucrări", amount: 300 },
            { id: "booking", name: "Prețuri cu programare", amount: 250 },
            { id: "reviews", name: "Bloc recenzii", amount: 200 },
            { id: "domain", name: "Conectare domeniu", amount: 350 },
          ],
        },
        {
          id: "service-landing",
          name: "Landing servicii",
          short: "Landing",
          amount: 2000,
          price: "de la 2 000 MDL",
          telegramText:
            "Salut! Mă interesează formatul «Landing servicii (RU/RO)» (de la 2 000 MDL).",
          addons: [
            { id: "reviews", name: "Recenzii și cazuri", amount: 300 },
            { id: "lead-form", name: "Formular de cerere", amount: 350 },
            { id: "analytics", name: "Analiză cereri", amount: 300 },
            { id: "domain", name: "Conectare domeniu", amount: 350 },
          ],
        },
        {
          id: "menu-catalog",
          name: "Meniu online",
          short: "Meniu",
          amount: 2500,
          price: "de la 2 500 MDL",
          telegramText:
            "Salut! Mă interesează formatul «Meniu online» (de la 2 500 MDL).",
          addons: [
            { id: "modifiers", name: "Volume și extra-uri", amount: 400 },
            { id: "filters", name: "Filtre și căutare", amount: 350 },
            { id: "locations", name: "Mai multe locații + QR", amount: 300 },
            { id: "quick-order", name: "Comandă cu selecție", amount: 450 },
          ],
        },
      ],
    },
    process: {
      title: "Cum lucrăm",
      subtitle: "Transparent, rapid și fără apeluri",
      stepsLabel: "Etape",
      riskFreeLabel: "Concept inițial înainte de plată",
      riskFreeValue: "0 MDL",
      conceptCta: "Primește un concept gratuit",
      conceptMessage:
        "Salut! Vreau să primesc un concept gratuit de site pentru afacerea mea.",
      steps: [
        {
          num: "01",
          badge: "15 min",
          title: "Brief în chat",
          detail: "Îmi trimiți poze, prețuri și Instagramul — fără chestionare lungi",
        },
        {
          num: "02",
          badge: "1–2 zile",
          title: "Prototip live",
          detail: "Îl deschizi direct pe telefon și facem până la 2 runde de ajustări",
        },
        {
          num: "03",
          badge: "Ziua 3–4",
          title: "Lansare la cheie",
          detail: "Conectez domeniul, setez limbile și îți predau site-ul gata",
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
