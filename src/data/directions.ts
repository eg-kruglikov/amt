import { getServiceBySlug, type Service } from "@/data/services";
import { site } from "@/lib/site";

export type Answer = { question: string; answer: string };

export type Direction = {
  slug: string;
  /** Короткий пункт меню */
  nav: string;
  /** H1 страницы */
  title: string;
  /** Заголовок карточки на главной, короче H1 */
  cardTitle: string;
  /** Title сниппета: запрос в начале, город, марка в конце */
  seoTitle: string;
  /** Подзаголовок под H1. Не повторяет заголовок и не перечисляет всё меню */
  summary: string;
  seoDescription: string;
  /** H2 над списком работ */
  worksHeading: string;
  /** Вопросы, на которые страница отвечает целиком — их можно процитировать */
  answers: Answer[];
  /** Модели и класс, если направление про парк машин */
  classNote?: string;
  points: string[];
  body: string[];
  /** Слесарка и обслуживание. Кузов сюда не дублируем. */
  workSlugs: string[];
  /** Узкая очередь внутри направления, не четвёртый раздел сайта */
  featuredSlug?: string;
  image?: string;
  imageAlt?: string;
  priceLabel?: string;
};

export const directions: Direction[] = [
  {
    slug: "kommercheskiy",
    nav: "Коммерция",
    title: "Ремонт коммерческого транспорта",
    cardTitle: "Ремонт коммерческого транспорта",
    seoTitle: "Ремонт коммерческого транспорта в Мытищах | АРМ+",
    summary:
      "Transit, Ducato, Sprinter, Crafter и машины этого класса. Смету называем до разборки.",
    seoDescription:
      "Ремонт коммерческого транспорта в Мытищах: Transit, Ducato, Sprinter, Crafter. Тормоза, подвеска, ГРМ, мотор. Смета до разборки, ежедневно 9:00–19:00.",
    worksHeading: "Что входит в ремонт",
    answers: [
      {
        question: "Какой коммерческий транспорт ремонтируете?",
        answer:
          "Лёгкий класс: Ford Transit, Fiat Ducato, Mercedes-Benz Sprinter, Volkswagen Crafter и близкие по размеру фургоны и микроавтобусы.",
      },
      {
        question: "Сколько стоит ремонт коммерческого транспорта?",
        answer:
          "Одной цены на весь фургон нет. Объём и цену называем до разборки. Дополнительная работа начинается после звонка и согласия.",
      },
      {
        question: "Как записать фургон?",
        answer: `Позвоните ${site.phoneDisplay}. ${site.hours}. ${site.landmark}. Назовите марку, что случилось и удобный день.`,
      },
    ],
    points: [
      "Ford Transit, Fiat Ducato, Sprinter, Crafter",
      "Диагностика и плановое обслуживание",
      "Тормоза, подвеска, ГРМ, сцепление, мотор",
      "Покраска — в малярной мастерской",
    ],
    body: [
      "Коммерческая машина стоит в боксе — стоит рейс. На звонке сразу говорят, что случилось, и принимают машину в часы работы: ежедневно с 9:00 до 19:00.",
      "Ожидания те же, что у легковой: цену называют до разборки, счёт собирают из согласованных строк. Отличие одно — машину ждут обратно на линию.",
      "Обслуживание, тормоза, ходовая, привод ГРМ, сцепление и двигатель идут в этом разделе. Панель, геометрия и окраска — в малярной мастерской, на том же посту. Срок покраски называют после осмотра повреждения.",
    ],
    workSlugs: [
      "diagnostika",
      "zhidkosti-i-filtry",
      "tormoza",
      "podveska",
      "grm",
      "sceplenie",
      "dvigatel",
    ],
  },
  {
    slug: "legkovye",
    nav: "Легковые",
    title: "Ремонт легковых автомобилей",
    cardTitle: "Ремонт легковых",
    seoTitle: "Ремонт легковых в Мытищах — Touareg отдельно | АРМ+",
    summary:
      "Любая марка. Touareg GP, NF, FL и CR — отдельная очередь, от 2 550 ₽ за нормо-час.",
    seoDescription:
      "Ремонт легковых в Мытищах. Volkswagen Touareg GP, NF, FL, CR — отдельная очередь, нормо-час от 2 550 ₽. Смета до разборки. Челюскинская.",
    worksHeading: "Что входит в ремонт",
    answers: [
      {
        question: "Какие легковые ремонтируете?",
        answer:
          "Легковые любых марок. Volkswagen Touareg поколений GP, NF, FL и CR ведём отдельной очередью, по карте этого автомобиля.",
      },
      {
        question: "Сколько стоит ремонт легкового?",
        answer:
          "Нормо-час работ по Touareg — от 2 550 ₽. Замена дисков и колодок — 2 000 ₽. Остальной объём называем после осмотра и до разборки.",
      },
      {
        question: "Как записать легковую?",
        answer: `Позвоните ${site.phoneDisplay}. ${site.hours}. ${site.landmark}. Для Touareg назовите поколение: GP, NF, FL или CR.`,
      },
    ],
    points: [
      "Легковые любых марок",
      "Touareg — отдельная очередь",
      "Диагностика, ТО и ремонт узлов",
      "Покраска — в малярной мастерской",
    ],
    body: [
      "Легковой ремонт и коммерция стоят в одном цехе. Touareg не смешивают с соседней машиной: поколения GP, NF, FL и CR идут по своей карте.",
      "По частым работам цена уже известна: диски и колодки — 2 000 ₽, нормо-час Touareg — от 2 550 ₽. Остальной объём называют после осмотра и до разборки.",
      "Если удар задел панель, покраска идёт в малярной мастерской. Диагностика, ТО, узлы и электрика остаются в этой очереди.",
    ],
    workSlugs: [
      "diagnostika",
      "zhidkosti-i-filtry",
      "tormoza",
      "podveska",
      "grm",
      "sceplenie",
      "dvigatel",
    ],
    featuredSlug: "touareg",
    image: "/images/services/touareg.webp",
    imageAlt: "Volkswagen Touareg в очереди легкового ремонта АРМ Плюс",
  },
  {
    slug: "malyarnaya",
    nav: "Малярка",
    title: "Малярная мастерская",
    cardTitle: "Малярная мастерская",
    seoTitle: "Малярная мастерская в Мытищах — 2 500 ₽/час | АРМ+",
    summary:
      "Красим легковые и фургоны на одном посту. Геометрия после удара, сварка, панель в цвет. 2 500 ₽ за час.",
    seoDescription:
      "Малярная мастерская в Мытищах: легковые и фургоны Transit, Sprinter, Ducato, Crafter. Геометрия, сварка, локальная покраска. 2 500 ₽ за час.",
    worksHeading: "Что входит в покраску",
    answers: [
      {
        question: "Какие машины красите?",
        answer:
          "Легковые и лёгкий коммерческий транспорт: Transit, Ducato, Sprinter, Crafter и легковые, включая Volkswagen Touareg. Один пост на оба потока.",
      },
      {
        question: "Сколько стоит малярная мастерская?",
        answer:
          "Час работ — 2 500 ₽. Объём считают по повреждению, до того как панель уходит в окрас. Дополнительную работу начинают после звонка.",
      },
      {
        question: "Как записать машину на покраску?",
        answer: `Позвоните ${site.phoneDisplay}. ${site.hours}. ${site.landmark}. Скажите, легковая это или фургон и какая панель битая.`,
      },
    ],
    classNote:
      "Малярка одна на коммерческий транспорт и на легковые: панель варят и красят здесь же.",
    points: [
      "Фургоны и микроавтобусы этого класса",
      "Легковые, включая Volkswagen Touareg",
      "Геометрия после удара и сварка",
      "Локальная покраска панели в цвет",
    ],
    body: [
      "Малярная мастерская не делится на «только коммерция» и «только легковушки». Панель фургона и панель легковой идут на один пост.",
      "Час работ стоит 2 500 ₽. Объём считают по повреждению, до того как панель уходит в окрас.",
    ],
    workSlugs: [],
    image: "/images/services/kuzov.webp",
    imageAlt: "Панель в окрасочной камере малярной мастерской АРМ Плюс",
    priceLabel: "2 500 ₽ / час",
  },
];

export function getDirection(slug: string) {
  return directions.find((d) => d.slug === slug);
}

export function worksFor(direction: Direction): Service[] {
  return direction.workSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => Boolean(s));
}

export function directionsForService(slug: string) {
  return directions.filter(
    (d) => d.workSlugs.includes(slug) || d.featuredSlug === slug,
  );
}
