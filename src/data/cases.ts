import type { Lang } from "@/lib/i18n";

export type CaseItem = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  cover: string;
};

export type CaseImage = {
  src: string;
  width: number;
  height: number;
  /** Relative flex weight when shown alongside other images in the same row (desktop). Defaults to 1. */
  weight?: number;
};

export type CaseTextCard = {
  title: string;
  paragraphs: string[];
  image?: CaseImage;
};

export type CaseAccordionItem = {
  title: string;
  description: string;
  images: CaseImage[];
};

export type CaseRoleResultSection = {
  heading: string;
  roleTitle: string;
  roleList: string[];
  resultTitle: string;
  resultParagraphs: string[];
  ctaLabel: string;
  ctaHref: string;
};

export type CaseResultStat = {
  value: string;
  description: string;
};

export type CaseResultStatsSection = {
  paragraph: string;
  stats: CaseResultStat[];
};

/** Alternate "Решение" layout: an approach card next to a tinted card with a stat grid. */
export type CaseApproachResultSection = {
  heading: string;
  approachTitle: string;
  approachParagraphs: string[];
  resultTitle: string;
  stats: CaseResultStat[];
};

type CasePortfolioItemBase = {
  title: string;
  description: string;
};

/** A field whose images lay out as a uniform photo grid (same aspect ratio per image). */
export type CasePortfolioGridItem = CasePortfolioItemBase & {
  kind: "grid";
  /** Secondary note shown below the description, e.g. an NDA disclaimer. */
  secondaryDescription?: string;
  images: CaseImage[];
  desktopColumns: number;
  /** Renders blurred, e.g. material that can't be shown in full due to NDA. */
  blurImages?: boolean;
};

/** A field that shows tall page screenshots cropped to their top in fixed-size windows. */
export type CasePortfolioLongreadsItem = CasePortfolioItemBase & {
  kind: "longreads";
  longreads: CaseImage[];
};

/** A field with a row of cover images followed by full-width banner images. */
export type CasePortfolioPrintItem = CasePortfolioItemBase & {
  kind: "print";
  covers: CaseImage[];
  banners: CaseImage[];
};

export type CasePortfolioItem =
  | CasePortfolioGridItem
  | CasePortfolioLongreadsItem
  | CasePortfolioPrintItem;

export type CasePortfolioSection = {
  heading: string;
  items: CasePortfolioItem[];
};

export type CaseNavigationItem = {
  id: string;
  label: string;
};

export type CaseResearchItem = {
  label?: string;
  description: string;
};

export type CaseResearchSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: CaseResearchItem[];
  ordered?: boolean;
  table?: {
    headers: [string, string];
    rows: CaseResearchItem[];
  };
  image?: CaseImage;
};

export type CaseDetail = {
  tagline: string;
  role: string;
  tags: string[];
  heroBanner: {
    desktopBackground: CaseImage;
    mobileBackground: CaseImage;
    /** Gap (px) between the text block and the tags row in the mobile banner. Defaults to 32. */
    mobileContentGap?: number;
  };
  introHeading: string;
  /** Each entry is a row of 1-2 cards rendered side by side (desktop) / stacked (mobile). */
  introRows: CaseTextCard[][];
  solutionHeading?: string;
  solutionParagraphs?: string[];
  solutionImage?: CaseImage;
  accordionHeading?: string;
  accordionItems?: CaseAccordionItem[];
  /** Optional tinted highlight box shown after the accordion (e.g. a results summary). */
  resultParagraphs?: string[];
  /** Alternate "Результат" layout: a summary paragraph next to a grid of stat cards. */
  resultStatsSection?: CaseResultStatsSection;
  /** Alternate "Решение" layout: a bullet list card next to a tinted result card + CTA button. */
  roleResultSection?: CaseRoleResultSection;
  /** Alternate "Решение" layout: an approach card next to a tinted result stat grid. */
  approachResultSection?: CaseApproachResultSection;
  /** "Результат" portfolio section: a heading + a list of expandable image-grid fields. */
  portfolioSection?: CasePortfolioSection;
  /** Optional anchor navigation for long case pages. */
  navigation?: CaseNavigationItem[];
  /** Research and context sections shown before the solution. */
  researchSections?: CaseResearchSection[];
};

type Content = {
  profile: {
    name: string;
    legalName: string;
    greeting: string;
    bio: string;
    mobileBio: string;
    footerThanks: string;
  };
  cases: CaseItem[];
  profileTags: string[];
  socialLinks: { label: string; href: string }[];
  caseDetails: Partial<Record<string, CaseDetail>>;
};

// Fields shared verbatim between languages (images, tags, hrefs, role labels).
const cycleTags = ["UX/UI", "Product design", "Fintech design", "Acquire service"];
const zippyTags = ["UX/UI", "Product design", "Crypto"];
const travelCardTags = ["UX/UI", "Product design", "AI"];
const roleLabel = "UX/UI & Product designer";

const cycleHeroBanner = {
  desktopBackground: {
    src: "/images/cases/cycle/hero-bg-desktop.webp",
    width: 1360,
    height: 349,
  },
  mobileBackground: {
    src: "/images/cases/cycle/hero-bg-mobile.webp",
    width: 370,
    height: 477,
  },
};

const zippyHeroBanner = {
  desktopBackground: {
    src: "/images/cases/zippy/hero-bg-desktop.webp",
    width: 1360,
    height: 349,
  },
  mobileBackground: {
    src: "/images/cases/zippy/hero-bg-mobile.webp",
    width: 370,
    height: 477,
  },
};

const travelCardHeroBanner = {
  desktopBackground: {
    src: "/images/cases/travel-card/hero-bg-desktop.webp",
    width: 1360,
    height: 349,
  },
  mobileBackground: {
    src: "/images/cases/travel-card/hero-bg-mobile.webp",
    width: 370,
    height: 477,
  },
  mobileContentGap: 16,
};

const cycleProblemImage: CaseImage = {
  src: "/images/cases/cycle/problem.webp",
  width: 1600,
  height: 1128,
};

const cycleSolutionImage: CaseImage = {
  src: "/images/cases/cycle/solution.webp",
  width: 1600,
  height: 836,
};

const cyclePosOverviewImage: CaseImage = {
  src: "/images/cases/cycle/pos-overview.png",
  width: 914,
  height: 418,
};

const cycleRoleUiKitImage: CaseImage = {
  src: "/images/cases/cycle/role-uikit.png",
  width: 2694,
  height: 1408,
};

const cycleCurrentSolutionImage: CaseImage = {
  src: "/images/cases/cycle/current-solution-overview.png",
  width: 3246,
  height: 2288,
};

const cycleAccordionImages = {
  onboarding: [{ src: "/images/cases/cycle/onboarding.webp", width: 1600, height: 1266 }],
  transactions: [{ src: "/images/cases/cycle/transactions.webp", width: 1600, height: 1246 }],
  freeSale: [{ src: "/images/cases/cycle/free-sale.webp", width: 1600, height: 668 }],
  catalog: [{ src: "/images/cases/cycle/catalog.webp", width: 1600, height: 1514 }],
};

const zippyFlowImage: CaseImage = {
  src: "/images/cases/zippy/flow-eng.webp",
  width: 1600,
  height: 1848,
};

const zippyUiKitImage: CaseImage = {
  src: "/images/cases/zippy/ui-kit.webp",
  width: 1600,
  height: 1214,
};

const zippyAccordionImages = {
  main: [
    { src: "/images/cases/zippy/main-1.webp", width: 1600, height: 874, weight: 800 },
    { src: "/images/cases/zippy/main-2.webp", width: 1600, height: 1660, weight: 421 },
  ],
  profile: [
    { src: "/images/cases/zippy/profile-1.webp", width: 1600, height: 702, weight: 939 },
    { src: "/images/cases/zippy/profile-2.webp", width: 1600, height: 2224, weight: 296 },
  ],
  kys: [
    { src: "/images/cases/zippy/kys-1.webp", width: 1600, height: 2672, weight: 335 },
    { src: "/images/cases/zippy/kys-2.webp", width: 1600, height: 940, weight: 850 },
  ],
  afterKyc: [
    { src: "/images/cases/zippy/afterkyc-1.webp", width: 1600, height: 424, weight: 829 },
    { src: "/images/cases/zippy/afterkyc-2.webp", width: 1588, height: 1624, weight: 408 },
  ],
  buySell: [
    { src: "/images/cases/zippy/buysell-1.webp", width: 1600, height: 874, weight: 696 },
    { src: "/images/cases/zippy/buysell-2.webp", width: 1600, height: 1072, weight: 550 },
  ],
  statuses: [
    { src: "/images/cases/zippy/statuses-1.webp", width: 1600, height: 878, weight: 760 },
    { src: "/images/cases/zippy/statuses-2.webp", width: 1600, height: 1660, weight: 401 },
  ],
  email: [{ src: "/images/cases/zippy/email.webp", width: 1600, height: 658 }],
};

const travelCardCtaHref = "https://travelcard.my2can.com";

const crocTags = ["Graphic design", "UX/UI", "AI", "Branding", "Presentation"];
const crocDigitalDesignerRole = "Middle+ Digital designer";

const crocHeroBanner = {
  desktopBackground: {
    src: "/images/cases/croc-k2/hero-bg-desktop.webp",
    width: 4080,
    height: 1047,
  },
  mobileBackground: {
    src: "/images/cases/croc-k2/hero-bg-mobile.webp",
    width: 1110,
    height: 1431,
  },
};

const crocApproachResultStats: CaseResultStat[] = [
  { value: "1100+", description: "слайдов для трёх крупных конференций" },
  { value: "~600", description: "из них для K2Cloud Day за 4–5 дней" },
  { value: "~400", description: "слайдов для Orion Digital Race в одиночку" },
  { value: "5", description: "брендов в одной системе производства" },
];

const crocApproachResultStatsEn: CaseResultStat[] = [
  { value: "1100+", description: "slides for three major conferences" },
  { value: "~600", description: "of them for K2Cloud Day in 4–5 days" },
  { value: "~400", description: "slides for Orion Digital Race, solo" },
  { value: "5", description: "brands within a single production system" },
];

function crocGridImages(prefix: string, count: number, width: number, height: number): CaseImage[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `/images/cases/croc-k2/${prefix}-${String(i + 1).padStart(2, "0")}.webp`,
    width,
    height,
  }));
}

const crocOrionImages = crocGridImages("orion", 12, 1600, 900);
const crocK2CloudImages = crocGridImages("k2cloud", 8, 1600, 900);
const crocVkTechImages = crocGridImages("vktech", 8, 1600, 900);
const crocDemoDayImages = crocGridImages("demoday", 8, 1600, 900);
const crocSocialImages = crocGridImages("social", 12, 1920, 1920);

const crocLongreadImages: CaseImage[] = [
  { src: "/images/cases/croc-k2/longread-1.webp", width: 595, height: 1649 },
  { src: "/images/cases/croc-k2/longread-2.webp", width: 595, height: 2019 },
  { src: "/images/cases/croc-k2/longread-3.webp", width: 595, height: 2684 },
  { src: "/images/cases/croc-k2/longread-4.webp", width: 595, height: 3699 },
];

const crocPrintCovers: CaseImage[] = [
  { src: "/images/cases/croc-k2/print-cover-1.webp", width: 757, height: 1029 },
  { src: "/images/cases/croc-k2/print-cover-2.webp", width: 756, height: 1030 },
  { src: "/images/cases/croc-k2/print-cover-3.webp", width: 850, height: 1190 },
  { src: "/images/cases/croc-k2/print-cover-4.webp", width: 851, height: 1189 },
];

const crocPrintBanners: CaseImage[] = [
  { src: "/images/cases/croc-k2/print-banner-1.webp", width: 2490, height: 826 },
  { src: "/images/cases/croc-k2/print-banner-2.webp", width: 1417, height: 473 },
];

const socialLinks = [
  { label: "Telegram", href: "https://t.me/maffkang" },
  {
    label: "Linkedin",
    href: "https://www.linkedin.com/in/andrew-marchenko-uxuidesign",
  },
  { label: "Email", href: "mailto:andryshardrs@gmail.com" },
];

const profileTags = ["UX/UI", "Graphic design", "Fintech", "IT", "WEB3"];

const cycleCover = "/images/covers/cycle.webp";
const zippyCover = "/images/covers/zippy.webp";
const travelCardCover = "/images/covers/travel-card.webp";
const crocCover = "/images/covers/croc.webp";

const ruContent: Content = {
  profile: {
    name: "Marchenko Andrey",
    legalName: "Марченко Андрей",
    greeting: "Привет! Меня зовут Марченко Андрей",
    bio: "Цифровой дизайнер с 5 годами опыта в fintech и IT. Работаю на стыке дизайна и продукта, давно убеждён, что хороший дизайнер понимает дизайн как совокупность навыков, инструментов, концепций и практик и способен выполнять любую работу: как продуктовую, так и коммуникационную. Именно по этому принципу я и работал всю карьеру: успел поработать с криптосервисами, платёжными системами и эквайрингом, запускал MVP за считаные недели, строил дизайн-системы на 150+ экранов. Также закрывал коммуникационные задачи в CROC: конференции на 400–600 слайдов, фирменный стиль, ивент-графика, полиграфия. Работал с командами из России, Европы и ЮАР.",
    mobileBio: "Я дизайнер цифровых продуктов с 5 годами опыта в fintech и IT. Работал с командами из Европы и ЮАР. Работаю на стыке дизайна и продукта, думаю, что дизайнер — это профессионал, который понимает дизайн как совокупность навыков и инструментов, концепций и практик и способен выполнять как продуктовые, так и коммуникационные задачи.",
    footerThanks: "Спасибо за просмотр!",
  },
  cases: [
    {
      slug: "cycle",
      title: "Cycle (Acquire POS)",
      description:
        "Я работал на пересечении продуктовой команды, разработки и бизнес-направления. Взаимодействовал с продакт-менеджерами, backend и embedded-разработчиками, а также с участниками, отвечающими за платёжную инфраструктуру.",
      tags: ["UX/UI", "Product design", "Fintech"],
      cover: cycleCover,
    },
    {
      slug: "zippy",
      title: "Zippy (Crypto exchanger)",
      description:
        "Zippy — сервис покупки и продажи USDT за рубли. Целевая аудитория: люди с минимальным опытом в крипте, которым нужно быстро и безопасно купить или продать валюту.",
      tags: ["UX/UI", "Mobile", "Crypto", "Product design"],
      cover: zippyCover,
    },
    {
      slug: "travel-card",
      title: "Travel card",
      description:
        "Сервис оформления зарубежных банковских карт для пользователей из РФ в условиях жёстких сроков, где нужно было быстро собрать понятный и доверительный пользовательский опыт для сложного финансового процесса.",
      tags: ["UX/UI", "Product design", "Claude", "AI"],
      cover: travelCardCover,
    },
    {
      slug: "croc-k2",
      title: "CROC, K2 & Other brands",
      description:
        "3+ года визуального производства в enterprise-среде: конференции, айдентика, презентации, мероприятия. Работа в команде, много брендов, большой поток.",
      tags: ["Communication design", "IT", "AI", "UX/UI", "Product design"],
      cover: crocCover,
    },
  ],
  profileTags,
  socialLinks,
  caseDetails: {
    cycle: {
      tagline:
        "Проекты и задачи в Cycle Bit, которые показывают мою роль в продуктовом и UX/UI-дизайне.",
      role: roleLabel,
      tags: cycleTags,
      heroBanner: cycleHeroBanner,
      navigation: [
        { id: "cycle-overview", label: "Что такое Cycle Pos" },
        { id: "cycle-role", label: "Моя роль" },
        { id: "cycle-redesign", label: "Зачем нужен был редизайн" },
        { id: "cycle-analysis", label: "Анализ текущего решения" },
        { id: "cycle-business", label: "Цель для бизнеса" },
        { id: "cycle-mission", label: "Миссия для пользователя" },
        { id: "cycle-success", label: "Критерий успеха" },
        { id: "cycle-hypotheses", label: "Формирование гипотез" },
        { id: "cycle-design", label: "Дизайн обновлённой версии" },
      ],
      researchSections: [
        { id: "cycle-overview", title: "Что такое Cycle Pos", paragraphs: ["Cycle pos — система для управления продажами и приёма платежей в торговых точках. С её помощью можно вести каталог товаров, оформлять продажи и заказы, принимать оплату разными способами и отслеживать операции. Данные синхронизируются с облачным кабинетом Cycle, где можно управлять устройствами, запасами и отчётами."], image: cyclePosOverviewImage },
        { id: "cycle-role", title: "Моя роль", paragraphs: ["Я переработал ключевые флоу, пересобрал логику экранов и состояний, обновил визуальную систему и заложил более единый подход к компонентам через UI Kit.", "Дополнительно я спроектировал и внедрил новые продуктовые сценарии, связанные с чаевыми: добавил возможность настройки чаевых по умолчанию с привязкой к устройству и синхронизацией с личным кабинетом, реализовал чаевые как отдельную сущность в чеке и учёте. Проработал их отображение в детализации, отчётах и общей сумме, сценарии возвратов с чаевыми, кастомные значения, печать чеков и отдельный раздел в личном кабинете со статистикой и аналитикой.", "Также обновил процесс регистрации на кассе, упростив вход пользователя в систему, участвовал в доработке раздела учёта остатков и работе с модификаторами товаров, что помогло сделать повседневные операции более понятными и быстрыми."], image: cycleRoleUiKitImage },
        { id: "cycle-redesign", title: "Зачем нужен был редизайн?", paragraphs: ["Cycle POS развивался, и вместе с ним росло количество сценариев. Старый интерфейс уже не справлялся: основные операции было сложно проходить быстро и последовательно. Нужно было упростить работу с продажами, оплатой, чеками, заказами и каталогом.", "Ещё одна задача заключалась в том, чтобы навести порядок в самой дизайн-системе. Хотелось уйти от разрозненных экранов и собрать основу, с которой продукт можно будет развивать дальше."] },
        { id: "cycle-analysis", title: "Анализ текущего решения", paragraphs: ["Интерфейс складывался постепенно, поэтому экраны выглядели и работали по-разному. Не хватало понятной иерархии, часть функций и визуальных решений устарела, а продукт был рассчитан на старые размеры экранов.", "В дизайн-файлах тоже накопился беспорядок: дубли, старые версии и неактуальные элементы. Из-за этого было сложнее найти нужный экран и поддерживать единый стиль. Каждую новую задачу приходилось решать отдельно, хотя многие элементы можно было переиспользовать."], image: cycleCurrentSolutionImage },
        { id: "cycle-business", title: "Цель для бизнеса", paragraphs: ["Сделать Cycle POS удобнее для ежедневной работы и проще в развитии. Пользователям важно быстро проводить операции, а команде нужна общая система, на которой можно собирать новые функции без постоянного пересмотра уже готовых решений."] },
        { id: "cycle-mission", title: "Миссия для пользователя", paragraphs: ["Сотрудник торговой точки должен спокойно провести продажу: выбрать товары, принять оплату, выдать чек и при необходимости найти операцию или оформить возврат. Интерфейс должен помогать ему не терять время на поиски и сомнения."] },
        { id: "cycle-success", title: "Критерий успеха", paragraphs: ["Главная проверка простая: сможет ли пользователь самостоятельно выполнить основные операции и не запутается ли по пути.", "Для этого можно сравнить старую и новую версии:"], table: { headers: ["Что проверяем", "Предлагаемый критерий"], rows: [
          { label: "Простая продажа 1–3 товаров", description: "Медианное время до 45 секунд" },
          { label: "Возврат по найденному чеку", description: "Медианное время до 90 секунд" },
          { label: "Поиск операции по дате и сумме", description: "Медианное время до 20 секунд" },
          { label: "Сценарий без подсказок", description: "Не менее 5 из 6 участников завершают каждую задачу самостоятельно, без критических ошибок" },
          { label: "Онбординг и регистрация устройства", description: "Не менее 5 из 6 проходят сценарий самостоятельно; путь укладывается в предусмотренные 5–6 шагов" },
          { label: "Актуальные экраны", description: "Все ключевые сценарии проверены на поддерживаемых устройствах; нет обрезанного текста, перекрытых элементов и недоступных действий" },
          { label: "Использование UI Kit", description: "Не менее 90% повторяющихся элементов на проверенных экранах взяты из UI Kit; исключения зафиксированы" },
        ] } },
        { id: "cycle-hypotheses", title: "Формирование гипотез", ordered: true, items: [
          { description: "Если разбить регистрацию и настройку устройства на понятные шаги, пользователи быстрее начнут работать с кассой." },
          { description: "Если привести разделы и элементы интерфейса к единой логике, сотрудникам будет проще находить нужные операции." },
          { description: "Если сократить лишние действия при продаже, кассир будет быстрее проводить оплату и реже ошибаться." },
          { description: "Если отдельно показывать чаевые в чеке, итоговой сумме и возврате, пользователям будет проще понять, из чего сложилась сумма." },
        ] },
      ],
      introHeading: "Вводные",
      introRows: [
        [
          {
            title: "Контекст и специфика",
            paragraphs: [
              "Я работал на пересечении продуктовой команды, разработки и бизнес-направления. Взаимодействовал с продакт-менеджерами, backend и embedded-разработчиками, а также с участниками, отвечающими за платёжную инфраструктуру и операционные процессы мерчантов.",
            ],
          },
          {
            title: "Моя роль и вклад",
            paragraphs: [
              "Отвечал за пересборку интерфейса продукта: переработал ключевые пользовательские сценарии, обновил визуальную систему и внедрил UI Kit, чтобы сделать продукт более цельным и масштабируемым.",
            ],
          },
        ],
        [
          {
            title: "Проблема",
            paragraphs: [
              "Интерфейс был построен под устаревшие устройства, был фрагментированным и недостаточно консистентным. Из-за этого ключевые сценарии работы с платежами были перегружены и не всегда понятны пользователям в реальных операционных условиях.",
            ],
            image: cycleProblemImage,
          },
          {
            title: "Цели",
            paragraphs: [
              "Основной целью редизайна Cycle POS было упростить и ускорить повседневные операции внутри системы: сделать оплату, работу с заказами, чеками и каталогами более понятной и последовательной для пользователя. Параллельно важно было повысить консистентность интерфейса через внедрение UI Kit и системного подхода к дизайну, упростить онбординг и регистрацию устройств, а также подготовить продукт к дальнейшему масштабированию без потери качества пользовательского опыта.",
            ],
          },
        ],
      ],
      solutionHeading: "Решение",
      solutionParagraphs: [
        "Основной фокус работы был на том, чтобы заново выстроить интерфейсную систему вокруг реальных пользовательских задач. Я переработал ключевые флоу, пересобрал логику экранов и состояний, обновил визуальную систему и заложил более единый подход к компонентам через UI Kit.",
        "Я переработал ключевые пользовательские сценарии, упростил логику интерфейса и обновил визуальную систему продукта. Параллельно внедрил UI Kit, чтобы зафиксировать единые паттерны и упростить развитие продукта. Дополнительно я спроектировал и внедрил новые продуктовые сценарии, связанные с чаевыми: добавил возможность настройки чаевых по умолчанию с привязкой к устройству и синхронизацией с личным кабинетом, реализовал чаевые как отдельную сущность в чеке и учёте. Проработал их отображение в детализации, отчётах и общей сумме (Total), сценарии возвратов с чаевыми, кастомные значения, печать чеков и отдельный раздел в личном кабинете со статистикой и аналитикой.",
        "Также обновил процесс регистрации на кассе, упростив вход пользователя в систему, участвовал в доработке раздела учёта остатков и работе с модификаторами товаров, что помогло сделать повседневные операции более понятными и быстрыми.",
      ],
      solutionImage: cycleSolutionImage,
      accordionHeading: "Работа с внутренними сервисами",
      accordionItems: [
        {
          title: "Онбординг",
          description:
            "Переработал онбординг: спроектировал сценарии регистрации, первого входа и начальной настройки устройства. Упростил структуру шагов, убрал лишние действия и сделал процесс более понятным, чтобы пользователь быстрее начинал работать с системой.",
          images: cycleAccordionImages.onboarding,
        },
        {
          title: "История транзакций",
          description:
            "Также был переработан раздел с историей операций: обновил структуру и взаимодействие с календарём, за счёт чего поиск и навигация по транзакциям стали заметно быстрее и удобнее для пользователя.",
          images: cycleAccordionImages.transactions,
        },
        {
          title: "Свободные продажи",
          description:
            "Спроектировал и отрисовал экраны для сценария свободных продаж, упростив процесс добавления товаров и проведения транзакции в условиях реального использования кассы.",
          images: cycleAccordionImages.freeSale,
        },
        {
          title: "Работа с каталогами",
          description:
            "Спроектировал и отрисовал экраны для сценариев работы с каталогами, продумав поиск, режимы просмотра и все основные состояния, чтобы сделать работу с товарами быстрой и предсказуемой.",
          images: cycleAccordionImages.catalog,
        },
        {
          title: "Формирование и редактирование чеков",
          description:
            "Спроектировал и отрисовал экраны добавления товаров в чек, упростив процесс формирования и минимизировав лишние действия пользователя.",
          images: cycleAccordionImages.onboarding,
        },
        {
          title: "Работа с заказами",
          description:
            "Переработал интерфейс работы с заказами: спроектировал ключевые сценарии создания, редактирования и управления заказами. Упростил логику и структуру экранов, чтобы ускорить работу пользователя и снизить количество ошибок.",
          images: cycleAccordionImages.onboarding,
        },
      ],
      resultStatsSection: {
        paragraph:
          "В результате продукт получил более современный, понятный и целостный интерфейс, где ключевые сценарии стали восприниматься проще и логичнее. Важно, что эффект здесь не только визуальный: за счёт обновлённых пользовательских флоу и внедрения UI Kit продукт стал более устойчивой системой, которую легче поддерживать и масштабировать дальше. Для бизнеса это означает более удобный рабочий инструмент, а для команды более ясную основу для дальнейшей разработки.",
        stats: [
          {
            value: "150+",
            description:
              "экранов переработано и создано с нуля — онбординг, продажи, каталог, заказы, личный кабинет, история операций",
          },
          {
            value: "5–6",
            description:
              "шагов в финальном онбординге — сокращён с перегруженного нелинейного сценария",
          },
          {
            value: "UI Kit",
            description:
              "внедрён с нуля — унифицировал визуальную систему и заложил базу для масштабирования продукта",
          },
          {
            value: "6",
            description:
              "сервисов переработано в рамках одного продукта — онбординг, история транзакций, свободные продажи, каталоги, чеки, заказы",
          },
        ],
      },
    },
    zippy: {
      tagline:
        "Сервис покупки и продажи USDT за рубли. Целевая аудитория: люди с минимальным опытом в крипте, которым нужно быстро и безопасно купить или продать валюту. Продукт на этапе закрытого MVP-тестирования.",
      role: roleLabel,
      tags: zippyTags,
      heroBanner: zippyHeroBanner,
      introHeading: "Вводные",
      introRows: [
        [
          {
            title: "Конкурентный анализ",
            paragraphs: [
              "Смотрели на Mercuryo и похожие сервисы. Mercuryo хорош минимализмом и скоростью виджета, но заточен под встраивание в сторонние продукты, а не под самостоятельное использование. Там нет личного кабинета, истории транзакций, полноценного профиля. Для пользователя, который хочет контролировать свои операции это тупик. Zippy должен был закрыть этот gap: такая же простота на входе, но полноценный продукт внутри.",
              "Ещё один ориентир: Bybit, один из самых популярных способов купить USDT за рубли в России. Но это P2P-платформа: покупатель выбирает продавца из списка, договаривается об условиях, ждёт подтверждения вручную. Для опытного пользователя нормально. Для человека, который покупает крипту впервые, такой процесс превращается в стресс: непонятно, кому доверять, непонятно, что делать, если что-то пошло не так, и нет ощущения, что тебя кто-то страхует.",
            ],
          },
          {
            title: "Проблема",
            paragraphs: [
              "Задача состояла в том, чтобы разработать автономный продукт для обмена криптовалют, который позволял бы пользователям быстро конвертировать рубли в криптовалюту.",
              "Основная задача состояла в том, чтобы справиться со сложностью и временными ограничениями обмена фиата на криптовалюту на современном рынке, сохраняя при этом простоту и интуитивно понятный интерфейс для широкой аудитории, включая пользователей с небольшим опытом в криптовалюте или вообще без него. В то же время интерфейс должен был обеспечивать ясность и доверие на каждом этапе процесса.",
            ],
            image: zippyFlowImage,
          },
        ],
      ],
      solutionHeading: "Решение и процесс",
      solutionParagraphs: [
        "Я упростил основной поток обмена, сократив его до минимального количества шагов, сделав процесс быстрым, линейным и предсказуемым.",
        "Разработал пользовательские потоки, ключевые экраны и дополнительные возможности, чтобы пользователи всегда понимали, что происходит на каждом этапе. Параллельно я создал UI Kit для обеспечения согласованности и поддержки будущих разработок, уделяя особое внимание тому, как представляются суммы, ставки и сборы.",
      ],
      solutionImage: zippyUiKitImage,
      accordionHeading: "Экраны и результат",
      accordionItems: [
        {
          title: "Главный экран",
          description:
            "Первый экран не просит войти в аккаунт. Пользователь сразу вводит сумму, видит курс и только после этого идёт дальше к авторизации или регистрации. Сначала ценность, потом барьер. Это убирает главный источник отвала на входе в финансовый продукт.",
          images: zippyAccordionImages.main,
        },
        {
          title: "Профиль",
          description:
            "Функционал который команда хотела убрать из MVP я настоял на включении. Без истории транзакций и привязанных карт пользователь не может контролировать свои операции, а значит не доверяет продукту. Профиль закрывает этот gap: история обменов, карты, техподдержка и смена аккаунта всё в одном месте.",
          images: zippyAccordionImages.profile,
        },
        {
          title: "KYC",
          description:
            "Самый тревожный момент в крипто-продукте когда просят документы. Задача была не убрать этот шаг, а сделать так чтобы он не пугал. Верификация разбита на четыре последовательных шага: почта, страна, фото паспорта, селфи. Каждый шаг один экран, одно действие. Пользователь всегда знает где находится и что будет дальше.",
          images: zippyAccordionImages.kys,
        },
        {
          title: "Главный экран после верификации",
          description:
            "После верификации калькулятор остаётся центром экрана, но появляется контекст: какой аккаунт активен и с какой карты пройдёт списание. Пользователь видит всё необходимое для сделки в одном месте — курс, карту, сумму — и может сразу действовать.",
          images: zippyAccordionImages.afterKyc,
        },
        {
          title: "Экраны покупки и продажи валюты",
          description:
            "Два отдельных сценария с зеркальной логикой. При покупке пользователь отправляет рубли и получает USDT при продаже наоборот. После подтверждения суммы и карты один экран ожидания со статусом операции. Пользователь всегда знает что деньги в пути и когда ждать результат.",
          images: zippyAccordionImages.buySell,
        },
        {
          title: "Статусы",
          description:
            "Основные статусы приложения. Обработка платежа, успешная сделка, сервис недоступен, недоплата, таймаут, ошибка списания, ошибка загрузки. Каждый статус отдельный экран с понятным объяснением что произошло и что делать дальше. В финансовом продукте молчание системы в момент ошибки это потеря доверия навсегда.",
          images: zippyAccordionImages.statuses,
        },
        {
          title: "Email-уведомления",
          description:
            "Два типа писем: код подтверждения при входе и детали транзакции после обмена. Минимум но по делу пользователь получает только то что нужно в нужный момент, без лишнего шума.",
          images: zippyAccordionImages.email,
        },
      ],
      resultParagraphs: [
        "В результате получился понятный интерфейс, который упрощает сложные финансовые процессы. Пользователь видит курс, комиссию и итоговую сумму до подтверждения и всегда знает статус своей операции.",
        "Упрощённые потоки и прозрачная информация помогают пользователям принимать решения с большей уверенностью. Проект также позволил быстро запустить MVP и заложил прочную основу для будущего масштабирования благодаря хорошо структурированному пользовательскому интерфейсу и дизайн-системе.",
      ],
    },
    "travel-card": {
      tagline:
        "Запуск сервиса оформления зарубежных банковских карт для пользователей из РФ в условиях жёстких сроков, где нужно было быстро собрать понятный и доверительный пользовательский опыт для сложного финансового процесса.",
      role: roleLabel,
      tags: travelCardTags,
      heroBanner: travelCardHeroBanner,
      introHeading: "Вводные данные",
      introRows: [
        [
          {
            title: "Моя роль и вклад",
            paragraphs: [
              "Я отвечал за дизайн продукта с нуля: от первых концептов до передачи макетов в разработку в сжатые сроки. Включался в проект на этапе, когда нужно было быстро собрать рабочий MVP, и выстроил ключевые пользовательские сценарии, интерфейс и визуальную логику продукта. Черновую основу интерфейса собрал с помощью AI-инструментов, после чего доработал её вручную и подготовил к продакшену. За 7–10 дней закрыл весь дизайн-контур: основные экраны, анкеты, баннеры и коммуникационные материалы.",
            ],
          },
          {
            title: "Проблема",
            paragraphs: [
              "Продукт решает нетривиальную задачу — оформление зарубежных банковских карт для пользователей из РФ, где процесс сам по себе сложный, многошаговый и требует доверия. При этом запуск нужно было сделать максимально быстро, без долгого ресёрча и классического продуктового цикла. Не было готовой дизайн-системы, структуры продукта и проверенных сценариев: всё нужно было собирать параллельно с разработкой. Главной задачей было упростить сложный финансовый процесс и упаковать его в понятный пользовательский путь в условиях жёстких сроков.",
            ],
          },
        ],
      ],
      roleResultSection: {
        heading: "Решение",
        roleTitle: "Что я сделал",
        roleList: [
          "Быстро собрал черновую визуальную основу продукта с помощью AI, чтобы сократить время на старт и сразу перейти к рабочему направлению",
          "Доработал интерфейс вручную: уточнил структуру экранов, пользовательские сценарии и привёл всё к цельному и понятному виду",
          "Спроектировал основные страницы продукта и ключевые шаги пользователя, включая анкету и базовый путь оформления",
          "Подготовил дополнительные материалы для запуска: баннеры, письма и сопутствующие элементы коммуникации",
          "Передал макеты в разработку в сжатые сроки, чтобы команда могла быстро собрать и выпустить MVP",
        ],
        resultTitle: "Результат",
        resultParagraphs: [
          "Продукт был запущен в формате MVP в течение 7–10 дней, что позволило быстро выйти на рынок и начать проверку гипотез. Несмотря на сжатые сроки, удалось собрать понятный и последовательный пользовательский опыт без ощущения «сырого» продукта. Интерфейс упростил восприятие сложной услуги и снизил барьер входа для пользователей.",
        ],
        ctaLabel: "Перейти на сайт travel card",
        ctaHref: travelCardCtaHref,
      },
    },
    "croc-k2": {
      tagline:
        "3+ года визуального производства в enterprise-среде: конференции, айдентика, презентации, мероприятия. Работа в команде, много брендов, большой поток.",
      role: crocDigitalDesignerRole,
      tags: crocTags,
      heroBanner: crocHeroBanner,
      introHeading: "Вводные данные",
      introRows: [
        [
          {
            title: "Моя роль и вклад",
            paragraphs: [
              "Прошёл путь от стажёра до ведущего дизайнера на отдельном продукте. Закрывал визуальное производство компании и её клиентов: корпоративные презентации, айдентику, конференции, digital и print. Параллельно вёл продуктовую работу: с нуля спроектировал интерфейс AI-продукта как единственный дизайнер на направлении.",
            ],
          },
          {
            title: "Проблема",
            paragraphs: [
              "Единой системы не было, и каждый проект собирался с нуля. Из-за этого уходило время, а визуал на разных носителях расходился.",
            ],
          },
        ],
      ],
      approachResultSection: {
        heading: "Решение",
        approachTitle: "Подход",
        approachParagraphs: [
          "Выстроил личную систему производства: шаблоны, компонентная база, единые принципы адаптации под разные бренды. Это сократило время на типовые задачи и освободило голову для нетиповых. На конференциях работал по жёсткому плану: разбивка по блокам и приоритет экранов по видимости. На продукте вёл полный цикл от исследования до передачи в разработку, без дизайн-лида над собой.",
        ],
        resultTitle: "Вывод",
        stats: crocApproachResultStats,
      },
      portfolioSection: {
        heading: "Результат",
        items: [
          {
            kind: "grid",
            title: "Ежегодная IT-конференция Orion Digital Race",
            description:
              "2000+ участников, спикеры из Positive Technologies, Газпром нефть, Т-Банка, X5 Group. Материалы идут на большой экран перед залом из топ-менеджеров рынка. Закрыл визуальный дизайн в одиночку: ~400 слайдов и цифровые визуалы для офлайн-сцены. Концепт «гонки» проходил через все форматы: от заставок треков до слайдов спикеров.",
            images: crocOrionImages,
            desktopColumns: 4,
          },
          {
            kind: "grid",
            title: "Конференция K2Cloud Day",
            description:
              "Ежегодная облачная конференция K2Cloud. ~600 слайдов за 4–5 дней: доклады спикеров, заставки, сквозной визуальный стиль. Согласовывал напрямую со спикерами и организаторами.",
            images: crocK2CloudImages,
            desktopColumns: 4,
          },
          {
            kind: "grid",
            title: "Конференция VK Tech x Croc",
            description:
              "Получил готовый шаблон и задачу: привести все материалы к единому фирменному стилю, не сломав структуру. 150+ слайдов, несколько спикеров, 4 дня. Работал в режиме потока: правил, согласовывал, адаптировал под каждого выступающего — и при этом держал визуальную консистентность по всей колоде.",
            images: crocVkTechImages,
            desktopColumns: 4,
          },
          {
            kind: "grid",
            title: "Конференция Demo Day",
            description:
              "Внутренняя конференция компании: 100+ слайдов и прямая работа с топ-менеджментом.",
            secondaryDescription:
              "(К сожалению, слайды показать нельзя из-за строгого NDA.)",
            images: crocDemoDayImages,
            desktopColumns: 4,
            blurImages: true,
          },
          {
            kind: "longreads",
            title: "Лонгриды, цифровые листовки",
            description:
              "Лонгриды и листовки для K2TEX, КРОК и партнёрских конференций. Задача: превратить плотный технический текст про инфраструктуру и сервисы в материал, который менеджер может отправить клиенту без пояснений.",
            longreads: crocLongreadImages,
          },
          {
            kind: "print",
            title: "Печатная продукция",
            description:
              "Буклеты и исследования для K2 Кибербезопасность, K2TEX и HR-направления. Цифры, схемы решений и кейсы сверстаны так, чтобы главное считывалось за минуту, а детали оставались для тех, кто читает дальше.",
            covers: crocPrintCovers,
            banners: crocPrintBanners,
          },
          {
            kind: "grid",
            title: "Материалы для социальных сетей",
            description:
              "Серия постов для K2 Кибербезопасность: экспертные разборы, цитаты спикеров, анонсы и праздничные посты. Держал единый визуальный язык для всей серии, от сложных технических тем до лёгкого контента.",
            images: crocSocialImages,
            desktopColumns: 6,
          },
        ],
      },
    },
  },
};

const enContent: Content = {
  profile: {
    name: "Marchenko Andrey",
    legalName: "Marchenko Andrey",
    greeting: "Hi! I'm Andrey Marchenko",
    bio: "Digital designer with 5 years of experience in fintech and IT. I work at the intersection of design and product, and I've long believed that a designer is a professional who understands design as a combination of skills and tools, concepts, and practices, and is capable of doing any kind of work, whether product or communication design. That's the principle I've followed throughout my career: I've worked with crypto services, payment systems and acquiring, launched MVPs in a matter of weeks, and built design systems spanning 150+ screens. I've also handled communication work at CROC: conferences with 400–600 slides, brand identity, event graphics, and print. I've worked with teams from Russia, Europe, and South Africa.",
    mobileBio: "I'm a digital product designer with 5 years of experience in fintech and IT. I've worked with teams across Europe and South Africa. I work at the intersection of design and product, and believe designers need a broad set of skills, tools, concepts, and practices to handle both product and communication design.",
    footerThanks: "Thank you for viewing!",
  },
  cases: [
    {
      slug: "cycle",
      title: "Cycle (Acquire POS)",
      description:
        "I worked at the intersection of the product team, development, and business side. I interacted with product managers, backend and embedded developers, as well as people responsible for the payment infrastructure.",
      tags: ["UX/UI", "Product design", "Fintech"],
      cover: cycleCover,
    },
    {
      slug: "zippy",
      title: "Zippy (Crypto exchanger)",
      description:
        "Zippy is a service for buying and selling USDT for rubles. Target audience: people with minimal experience in crypto who need to quickly and safely buy or sell currency.",
      tags: ["UX/UI", "Mobile", "Crypto", "Product design"],
      cover: zippyCover,
    },
    {
      slug: "travel-card",
      title: "Travel card",
      description:
        "A service for issuing foreign bank cards for users from Russia under tight deadlines, where it was necessary to quickly create a clear and trustworthy user experience for a complex financial process.",
      tags: ["UX/UI", "Product design", "Claude", "AI"],
      cover: travelCardCover,
    },
    {
      slug: "croc-k2",
      title: "CROC, K2 & Other brands",
      description:
        "3+ years of visual production in an enterprise environment: conferences, branding, presentations, events. Teamwork, many brands, high volume.",
      tags: ["Communication design", "IT", "AI", "UX/UI", "Product design"],
      cover: crocCover,
    },
  ],
  profileTags,
  socialLinks,
  caseDetails: {
    cycle: {
      tagline:
        "Projects and tasks within the Cycle Bit company, showcasing my role in product and UX/UI design.",
      role: roleLabel,
      tags: cycleTags,
      heroBanner: cycleHeroBanner,
      navigation: [
        { id: "cycle-overview", label: "What is Cycle POS" },
        { id: "cycle-role", label: "My role" },
        { id: "cycle-redesign", label: "Why redesign?" },
        { id: "cycle-analysis", label: "Review of the existing solution" },
        { id: "cycle-business", label: "Business goal" },
        { id: "cycle-mission", label: "User mission" },
        { id: "cycle-success", label: "Success criteria" },
        { id: "cycle-hypotheses", label: "Forming hypotheses" },
        { id: "cycle-design", label: "Updated design" },
      ],
      researchSections: [
        { id: "cycle-overview", title: "What is Cycle POS", paragraphs: ["Cycle POS is a system for managing sales and accepting payments at points of sale. It supports product catalogs, sales and orders, different payment methods, and transaction tracking. Data syncs with the Cycle cloud dashboard, where merchants can manage devices, inventory, and reports."], image: cyclePosOverviewImage },
        { id: "cycle-role", title: "My role", paragraphs: ["I redesigned key flows, rebuilt screen and state logic, updated the visual system, and established a more consistent component approach through the UI Kit.", "I also designed and delivered new tipping scenarios: default tips linked to a device and synced with the dashboard, tips as a separate entity in receipts and accounting, and their display in transaction details, reports, totals, and refunds. I worked through custom amounts, receipt printing, and a dashboard section for tip statistics and analytics.", "I also updated POS registration, contributed to inventory and product modifier flows, and made everyday operations clearer and faster."], image: cycleRoleUiKitImage },
        { id: "cycle-redesign", title: "Why redesign?", paragraphs: ["Cycle POS was growing, and the number of workflows grew with it. The old interface could no longer keep up: core tasks were difficult to complete quickly and in a clear sequence. Sales, payments, receipts, orders, and catalogs needed simpler workflows.", "The design system also needed attention. The goal was to move away from disconnected screens and create a foundation for the product's next stage."] },
        { id: "cycle-analysis", title: "Review of the existing solution", paragraphs: ["The interface had evolved over time, so screens looked and behaved differently. The hierarchy was unclear, some features and visual choices were outdated, and the product was designed for older screen sizes.", "The design files had also accumulated duplicates, old versions, and obsolete elements. This made it harder to find the right screen and maintain a consistent style. New tasks were solved separately even when many elements could have been reused."], image: cycleCurrentSolutionImage },
        { id: "cycle-business", title: "Business goal", paragraphs: ["Make Cycle POS more useful in daily work and easier to develop. Staff need to complete operations quickly, while the team needs a shared system for building new features without repeatedly revisiting existing decisions."] },
        { id: "cycle-mission", title: "User mission", paragraphs: ["Help store staff complete a sale with confidence: choose products, accept payment, issue a receipt, and find a transaction or process a refund when needed. The interface should keep them from losing time searching or second-guessing their next step."] },
        { id: "cycle-success", title: "Success criterion", paragraphs: ["The main check is simple: can users complete core tasks on their own without getting confused?", "The old and new versions can be compared using these proposed criteria:"], table: { headers: ["What to check", "Proposed criterion"], rows: [
          { label: "Simple sale of 1–3 items", description: "Median completion time of 45 seconds or less" },
          { label: "Refund using a found receipt", description: "Median completion time of 90 seconds or less" },
          { label: "Find a transaction by date and amount", description: "Median search time of 20 seconds or less" },
          { label: "Unaided task completion", description: "At least 5 of 6 participants complete each task independently, without critical errors" },
          { label: "Onboarding and device registration", description: "At least 5 of 6 complete setup independently in the planned 5–6 steps" },
          { label: "Current screen sizes", description: "All key flows work on supported devices with no clipped text, overlapping elements, or inaccessible actions" },
          { label: "UI Kit usage", description: "At least 90% of repeated elements on reviewed screens come from the UI Kit; exceptions are documented" },
        ] } },
        { id: "cycle-hypotheses", title: "Forming hypotheses", ordered: true, items: [
          { description: "Breaking device registration and setup into clear steps will help users start working with the POS sooner." },
          { description: "Giving sections and interface elements a consistent logic will make operations easier to find." },
          { description: "Removing unnecessary steps from a sale will help cashiers complete payments faster and make fewer mistakes." },
          { description: "Showing tips separately in receipts, totals, and refunds will make it easier to understand how the amount was calculated." },
        ] },
      ],
      introHeading: "Background",
      introRows: [
        [
          {
            title: "Context and specifics",
            paragraphs: [
              "I worked at the intersection of the product team, development, and business side. I interacted with product managers, backend and embedded developers, as well as people responsible for payment infrastructure and merchant operational processes.",
            ],
          },
          {
            title: "My role and contribution",
            paragraphs: [
              "I was responsible for rebuilding the product interface: redesigned key user scenarios, updated the visual system, and implemented a UI Kit to make the product more cohesive and scalable.",
            ],
          },
        ],
        [
          {
            title: "Problem",
            paragraphs: [
              "The interface was designed for outdated devices and was fragmented and inconsistent, which made key payment workflows overloaded and not always clear to users in real operational conditions.",
            ],
            image: cycleProblemImage,
          },
          {
            title: "Goals",
            paragraphs: [
              "The main goal of the Cycle POS redesign was to simplify and speed up everyday operations within the system: to make payment, order management, receipts, and catalogs more understandable and consistent for the user. At the same time, it was important to enhance interface consistency through the implementation of a UI Kit and a systematic approach to design, simplify onboarding and device registration, and prepare the product for further scaling without losing the quality of user experience.",
            ],
          },
        ],
      ],
      solutionHeading: "Solution",
      solutionParagraphs: [
        "The main focus of the work was to rebuild the interface system around real user tasks. I redesigned key flows, restructured the logic of screens and states, updated the visual system, and established a more unified approach to components through the UI Kit.",
        "I redesigned key user scenarios, simplified the interface logic, and updated the product's visual system. Additionally, I implemented a UI Kit to establish consistent patterns and simplify product development. I also designed and implemented new product scenarios related to tips: added the ability to set default tips linked to the device and synchronized with the personal account, implemented tips as a separate entity in receipts and accounting. I worked on their display in details, reports, and total amounts, return scenarios with tips, custom values, receipt printing, and a separate section in the personal account with statistics and analytics.",
        "I also updated the registration process at the checkout, simplifying user entry into the system, participated in refining the inventory accounting section and working with product modifiers, which helped make everyday operations clearer and faster.",
      ],
      solutionImage: cycleSolutionImage,
      accordionHeading: "Working with internal services:",
      accordionItems: [
        {
          title: "Onboarding",
          description:
            "I redesigned the onboarding: designed registration, first login, and initial device setup scenarios. I simplified the structure of steps, removed unnecessary actions, and made the process clearer so that users could start working with the system more quickly.",
          images: cycleAccordionImages.onboarding,
        },
        {
          title: "Transaction history",
          description:
            "The section with the history of operations was also redesigned: I updated the structure and interaction with the calendar, which made searching and navigating transactions noticeably faster and more convenient for users.",
          images: cycleAccordionImages.transactions,
        },
        {
          title: "Free sales",
          description:
            "I designed and illustrated screens for the free sales scenario, simplifying the process of adding products and conducting transactions in real checkout usage conditions.",
          images: cycleAccordionImages.freeSale,
        },
        {
          title: "Working with catalogs",
          description:
            "I designed and illustrated screens for scenarios involving catalogs, considering search, viewing modes, and all key states to make working with products fast and predictable.",
          images: cycleAccordionImages.catalog,
        },
        {
          title: "Creating and editing receipts",
          description:
            "I designed and illustrated screens for adding products to receipts, simplifying the creation process and minimizing unnecessary user actions.",
          images: cycleAccordionImages.onboarding,
        },
        {
          title: "Working with orders",
          description:
            "I redesigned the interface for working with orders: designed key scenarios for creating, editing, and managing orders. I simplified the logic and structure of screens to speed up user work and reduce errors.",
          images: cycleAccordionImages.onboarding,
        },
      ],
      resultStatsSection: {
        paragraph:
          "As a result, the product received a more modern, understandable, and cohesive interface, where key scenarios became easier and more logical to perceive. Importantly, the effect here is not only visual: due to the updated user flows and the implementation of the UI Kit, the product became a more stable system that is easier to maintain and scale further. For the business, this means a more convenient working tool, and for the team, a clearer foundation for further development.",
        stats: [
          {
            value: "150+",
            description:
              "screens redesigned and created from scratch — onboarding, sales, catalog, orders, personal account, transaction history",
          },
          {
            value: "5–6",
            description:
              "steps in the final onboarding — reduced from an overloaded non-linear scenario",
          },
          {
            value: "UI Kit",
            description:
              "implemented from scratch — unified the visual system and laid the foundation for scaling the product",
          },
          {
            value: "6",
            description:
              "services redesigned within a single product — onboarding, transaction history, free sales, catalogs, receipts, orders",
          },
        ],
      },
    },
    zippy: {
      tagline:
        "A service for buying and selling USDT for rubles. Target audience: people with minimal experience in crypto who need to quickly and safely buy or sell currency. The product is at the stage of closed MVP testing.",
      role: roleLabel,
      tags: zippyTags,
      heroBanner: zippyHeroBanner,
      introHeading: "Background",
      introRows: [
        [
          {
            title: "Competitive analysis",
            paragraphs: [
              "We looked at Mercuryo and similar services. Mercuryo is good for its minimalism and the speed of its widget, but it is designed for integration into third-party products rather than standalone use. There is no personal account, transaction history, or full profile. For a user who wants to control their operations, this is a dead end. Zippy was meant to fill this gap: the same simplicity at the entry point, but a complete product inside.",
              "Bybit is also one of the most popular ways to buy USDT for rubles in Russia. But it is a P2P platform: the buyer chooses a seller from a list, negotiates the terms, and waits for manual confirmation. This is fine for an experienced user. For someone buying crypto for the first time, it's stressful: it's unclear whom to trust, what to do if something goes wrong, and there's no sense that someone is backing you up.",
            ],
          },
          {
            title: "Problem",
            paragraphs: [
              "The task was to develop a standalone product for cryptocurrency exchange that would allow users to quickly convert rubles into cryptocurrency.",
              "The main task was to tackle the complexity and time constraints of exchanging fiat for cryptocurrency in the modern market while maintaining simplicity and an intuitive interface for a wide audience, including users with little or no experience in crypto. At the same time, the interface needed to provide clarity and trust at every stage of the process.",
            ],
            image: zippyFlowImage,
          },
        ],
      ],
      solutionHeading: "Solution and process",
      solutionParagraphs: [
        "I simplified the main exchange flow, reducing it to the minimum number of steps, making the process fast, linear, and predictable.",
        "I developed user flows, key screens, and additional features so that users always understood what was happening at each stage. At the same time, I created a UI kit to ensure consistency and support future development, paying special attention to how amounts, rates, and fees are presented.",
      ],
      solutionImage: zippyUiKitImage,
      accordionHeading: "Screens and results",
      accordionItems: [
        {
          title: "Main screen",
          description:
            "The first screen does not ask the user to log in. The user immediately enters the amount, sees the rate, and only then proceeds to authorization or registration. First value, then barrier. This removes the main source of drop-off at the entry point of a financial product.",
          images: zippyAccordionImages.main,
        },
        {
          title: "Profile",
          description:
            "The functionality that the team wanted to remove from the MVP, I insisted on including. Without transaction history and linked cards, the user cannot control their operations, and therefore does not trust the product. The profile closes this gap: exchange history, cards, support, and account switching all in one place.",
          images: zippyAccordionImages.profile,
        },
        {
          title: "KYC",
          description:
            "The most alarming moment in a crypto product is when documents are requested. The task was not to eliminate this step but to ensure it does not scare users. Verification is broken down into four sequential steps: email, country, passport photo, selfie. Each step is one screen, one action. The user always knows where they are and what will happen next.",
          images: zippyAccordionImages.kys,
        },
        {
          title: "Main screen after verification",
          description:
            "After verification, the calculator remains the center of the screen, but context appears: which account is active and from which card the charge will be made. The user sees everything necessary for the transaction in one place — the rate, card, amount — and can act immediately.",
          images: zippyAccordionImages.afterKyc,
        },
        {
          title: "Currency purchase and sale screens",
          description:
            "Two separate scenarios with mirrored logic. When buying, the user sends rubles and receives USDT; when selling, the opposite occurs. After confirming the amount and card, there is one waiting screen with the status of the operation. The user always knows that the money is on its way and when to expect the result.",
          images: zippyAccordionImages.buySell,
        },
        {
          title: "Statuses",
          description:
            "The main statuses of the application. Processing payment, successful transaction, service unavailable, underpayment, timeout, charge error, loading error. Each status is a separate screen with a clear explanation of what happened and what to do next. In a financial product, silence from the system at the moment of error is a loss of trust forever.",
          images: zippyAccordionImages.statuses,
        },
        {
          title: "Email notifications",
          description:
            "Two types of emails: confirmation code upon login and transaction details after the exchange. Minimal but to the point; the user receives only what is needed at the right moment, without unnecessary noise.",
          images: zippyAccordionImages.email,
        },
      ],
      resultParagraphs: [
        "The result is a clear interface that simplifies complex financial processes. Users see the rate, fee and final amount before confirming and always know the status of their transaction.",
        "Simplified flows and transparent information help users make decisions with greater confidence. The project also allowed for a quick MVP launch and laid a solid foundation for future scaling thanks to a well-structured user interface and design system.",
      ],
    },
    "travel-card": {
      tagline:
        "Launch of a service for issuing foreign bank cards for users from Russia under tight deadlines, where it was necessary to quickly create a clear and trustworthy user experience for a complex financial process.",
      role: roleLabel,
      tags: travelCardTags,
      heroBanner: travelCardHeroBanner,
      introHeading: "Background",
      introRows: [
        [
          {
            title: "My role and contribution",
            paragraphs: [
              "I was responsible for product design from scratch: from the initial concepts to handing over layouts for development under tight deadlines. I joined the project at a stage when it was necessary to quickly assemble a working MVP, and I built key user scenarios, the interface, and the visual logic of the product. I created a rough interface foundation using AI tools, after which I refined it manually and prepared it for production. I covered the entire design scope in 7–10 days: main screens, forms, banners, and communication materials.",
            ],
          },
          {
            title: "Problem",
            paragraphs: [
              "The product addresses a non-trivial task — issuing foreign bank cards for users from Russia, where the process itself is complex, multi-step, and requires trust. At the same time, the launch had to be done as quickly as possible, without lengthy research and the classic product cycle. There was no ready-made design system, product structure, or validated scenarios; everything had to be assembled in parallel with development. The main goal was to simplify the complex financial process and package it into a clear user journey under tight deadlines.",
            ],
          },
        ],
      ],
      roleResultSection: {
        heading: "Solution",
        roleTitle: "What I did",
        roleList: [
          "Quickly assembled a rough visual foundation of the product using AI to reduce startup time and immediately move to a working direction.",
          "Refined the interface manually: clarified screen structure, user scenarios, and brought everything to a cohesive and understandable appearance.",
          "Designed the main product pages and key user steps, including the form and basic application process.",
          "Prepared additional materials for launch: banners, emails, and accompanying communication elements.",
          "Handed over layouts for development under tight deadlines, so the team could quickly assemble and release the MVP.",
        ],
        resultTitle: "Result",
        resultParagraphs: [
          'The product was launched in MVP format within 7–10 days, allowing for a quick market entry and hypothesis testing. Despite the tight deadlines, a clear and consistent user experience was achieved without the feeling of a "raw" product. The interface simplified the perception of a complex service and lowered the entry barrier for users.',
        ],
        ctaLabel: "Go to the travel card website",
        ctaHref: travelCardCtaHref,
      },
    },
    "croc-k2": {
      tagline:
        "3+ years of visual production in an enterprise environment: conferences, branding, presentations, events. Teamwork, many brands, high volume.",
      role: crocDigitalDesignerRole,
      tags: crocTags,
      heroBanner: crocHeroBanner,
      introHeading: "Background",
      introRows: [
        [
          {
            title: "My role and contribution",
            paragraphs: [
              "I went from intern to lead designer on a dedicated product. I owned visual production for the company and its clients: corporate presentations, branding, conferences, digital and print. In parallel, I led product work: designed the interface of an AI product from scratch as the sole designer on the team.",
            ],
          },
          {
            title: "Problem",
            paragraphs: [
              "There was no unified system, and every project was built from scratch. This wasted time, and the visuals diverged across different media.",
            ],
          },
        ],
      ],
      approachResultSection: {
        heading: "Solution",
        approachTitle: "Approach",
        approachParagraphs: [
          "I built a personal production system: templates, a component base, and unified principles for adapting to different brands. This cut the time spent on routine tasks and freed up headspace for the non-routine ones. For conferences, I worked to a strict block-by-block plan and prioritized screens by visibility. For the product, I ran the full cycle from research to handoff, with no design lead above me.",
        ],
        resultTitle: "Conclusion",
        stats: crocApproachResultStatsEn,
      },
      portfolioSection: {
        heading: "Result",
        items: [
          {
            kind: "grid",
            title: "Annual IT conference Orion Digital Race",
            description:
              "2000+ attendees, speakers from Positive Technologies, Gazprom Neft, T-Bank, X5 Group. Materials ran on a large screen in front of a room of top market executives. I handled the visual design solo: ~400 slides plus digital visuals for the offline stage. The \"race\" concept ran through every format, from track intros to speaker slides.",
            images: crocOrionImages,
            desktopColumns: 4,
          },
          {
            kind: "grid",
            title: "K2Cloud Day conference",
            description:
              "The annual K2Cloud cloud conference. ~600 slides in 4–5 days: speaker talks, intros, a consistent visual style throughout. I coordinated directly with speakers and organizers.",
            images: crocK2CloudImages,
            desktopColumns: 4,
          },
          {
            kind: "grid",
            title: "VK Tech x Croc conference",
            description:
              "I received a ready-made template and a task: bring all materials to a single brand style without breaking the structure. 150+ slides, several speakers, 4 days. I worked in a continuous flow: editing, approving, adapting for each speaker, while keeping visual consistency across the whole deck.",
            images: crocVkTechImages,
            desktopColumns: 4,
          },
          {
            kind: "grid",
            title: "Demo Day conference",
            description:
              "An internal company conference, 100+ slides, direct interaction with the company's top management.",
            secondaryDescription:
              "(Unfortunately, the slides can't be shown due to a strict NDA.)",
            images: crocDemoDayImages,
            desktopColumns: 4,
            blurImages: true,
          },
          {
            kind: "longreads",
            title: "Long-reads, digital flyers",
            description:
              "Long-reads and flyers for K2TEX, CROC, and partner conferences. The task: turn dense technical text about infrastructure and services into material a manager could send to a client without any explanation.",
            longreads: crocLongreadImages,
          },
          {
            kind: "print",
            title: "Printed materials",
            description:
              "Booklets and research pieces for K2 Cybersecurity, K2TEX, and HR. Numbers, solution diagrams, and case studies are laid out so the main point reads in a minute, with details left for those who keep reading.",
            covers: crocPrintCovers,
            banners: crocPrintBanners,
          },
          {
            kind: "grid",
            title: "Social media materials",
            description:
              "A post series for K2 Cybersecurity: expert breakdowns, speaker quotes, announcements, and holiday posts. I kept a consistent visual language across the whole series, from complex technical topics to lighter content.",
            images: crocSocialImages,
            desktopColumns: 6,
          },
        ],
      },
    },
  },
};

const content: Record<Lang, Content> = { ru: ruContent, en: enContent };

export function getContent(lang: Lang): Content {
  return content[lang];
}
