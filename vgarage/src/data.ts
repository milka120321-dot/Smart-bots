export type ServiceCategory =
  | 'all'
  | 'sto'
  | 'tire'
  | 'fuel'
  | 'tow'
  | 'wash'
  | 'parts';

export const hubModules = [
  {
    id: 'sos',
    title: 'Помощь на дороге',
    desc: 'ДТП, колесо, аккумулятор',
    to: '/sos',
    icon: 'SOS',
    tone: 'sos' as const,
  },
  {
    id: 'services',
    title: 'Сервисы рядом',
    desc: 'СТО, шины, АЗС, эвакуатор',
    to: '/services',
    icon: '◎',
    tone: 'accent' as const,
  },
  {
    id: 'car',
    title: 'Моё авто',
    desc: 'Документы, ТО, страховка',
    to: '/car',
    icon: '▣',
    tone: 'brand' as const,
  },
  {
    id: 'clubs',
    title: 'Клубы',
    desc: 'Общий чат и клубы по моделям',
    to: '/clubs',
    icon: '◈',
    tone: 'accent' as const,
  },
  {
    id: 'guides',
    title: 'Что делать',
    desc: 'Понятные инструкции',
    to: '/guides',
    icon: '☰',
    tone: 'accent' as const,
  },
  {
    id: 'fuel',
    title: 'Топливо и расходы',
    desc: 'Заправки и учёт трат',
    to: '/services?cat=fuel',
    icon: '◇',
    tone: 'brand' as const,
  },
  {
    id: 'fines',
    title: 'Штрафы и парковка',
    desc: 'Скоро в полной версии',
    to: '/guides',
    icon: 'P',
    tone: 'accent' as const,
  },
];

export type ClubPost = {
  id: string;
  author: string;
  time: string;
  text: string;
  tag?: string;
};

export type Club = {
  id: string;
  title: string;
  subtitle: string;
  members: string;
  postsCount: string;
  color: string;
  general?: boolean;
  brand?: string;
  model?: string;
  year?: string;
  posts: ClubPost[];
};

export const clubs: Club[] = [
  {
    id: 'general',
    title: 'Общий чат VGarage',
    subtitle: 'Форум для всех автомобилистов',
    members: '12.4k',
    postsCount: '3.2k',
    color: '#F5A623',
    general: true,
    posts: [
      {
        id: 'g1',
        author: 'Алина',
        time: '2 мин',
        tag: 'Совет',
        text: 'Кто ездит зимой на всесезонке в Алматы — реально хватает или лучше шипы?',
      },
      {
        id: 'g2',
        author: 'Ерлан',
        time: '18 мин',
        tag: 'Обсуждение',
        text: 'Сегодня на Аль-Фараби помог парню прикурить. Держите провода в багажнике — спасают.',
      },
      {
        id: 'g3',
        author: 'Нурлан',
        time: '1 ч',
        tag: 'Вопрос',
        text: 'Где нормально делают развал-схождение без накруток?',
      },
    ],
  },
  {
    id: 'hyundai-elantra-2024',
    title: 'Hyundai Elantra 2024',
    subtitle: 'Клуб владельцев · советы и обсуждения',
    members: '1.8k',
    postsCount: '426',
    color: '#7EB8DA',
    brand: 'Hyundai',
    model: 'Elantra',
    year: '2024',
    posts: [
      {
        id: 'e1',
        author: 'Камила',
        time: '5 мин',
        tag: 'Совет',
        text: 'На Elantra 2024 после 5 тыс. км лучше перейти на масло 5W-30 — меньше шума на холодную.',
      },
      {
        id: 'e2',
        author: 'Тимур',
        time: '40 мин',
        tag: 'Обсуждение',
        text: 'У кого скрипит обшивка двери на кочках? Чем обработали?',
      },
      {
        id: 'e3',
        author: 'Даулет',
        time: '3 ч',
        tag: 'Совет',
        text: 'Коврики EVA сюда идеально садятся. Берите с бортиком — зимой грязь не течёт.',
      },
    ],
  },
  {
    id: 'toyota-camry-2019',
    title: 'Toyota Camry 2019',
    subtitle: 'Клуб владельцев · ТО и лайфхаки',
    members: '3.1k',
    postsCount: '912',
    color: '#5FD0A5',
    brand: 'Toyota',
    model: 'Camry',
    year: '2019',
    posts: [
      {
        id: 'c1',
        author: 'Серик',
        time: '12 мин',
        tag: 'Совет',
        text: 'На 80–90 тыс. км проверьте опоры двигателя — у Camry это частая история.',
      },
      {
        id: 'c2',
        author: 'Мадина',
        time: '2 ч',
        tag: 'Обсуждение',
        text: 'Кто ставил Android-магнитолу без потери камеры? Нужен нормальный вариант.',
      },
    ],
  },
  {
    id: 'kia-k5-2022',
    title: 'Kia K5 2022',
    subtitle: 'Клуб владельцев · тюнинг и сервис',
    members: '2.2k',
    postsCount: '588',
    color: '#FF7A59',
    brand: 'Kia',
    model: 'K5',
    year: '2022',
    posts: [
      {
        id: 'k1',
        author: 'Арман',
        time: '25 мин',
        tag: 'Совет',
        text: 'Если стучит на мелкой яме — сначала смотрите стойки стабилизатора, не лезьте сразу в подвеску.',
      },
    ],
  },
  {
    id: 'chevrolet-cobalt',
    title: 'Chevrolet Cobalt',
    subtitle: 'Клуб владельцев · бюджетный класс',
    members: '960',
    postsCount: '210',
    color: '#C084FC',
    brand: 'Chevrolet',
    model: 'Cobalt',
    posts: [
      {
        id: 'cb1',
        author: 'Жанар',
        time: '55 мин',
        tag: 'Вопрос',
        text: 'Какой аккумулятор лучше брать на зиму, чтобы утром стабильно крутил?',
      },
    ],
  },
];


export const sosCases = [
  {
    id: 'flat-tire',
    title: 'Спустило колесо',
    desc: 'Безопасно остановиться и вызвать помощь',
    steps: [
      'Включите аварийку и остановитесь на обочине.',
      'Поставьте знак аварийной остановки.',
      'Если есть запаска и домкрат — меняйте колесо. Если нет — вызовите шиномонтаж или эвакуатор.',
      'Не стойте за машиной на трассе — встаньте за ограждением.',
    ],
  },
  {
    id: 'battery',
    title: 'Сел аккумулятор',
    desc: 'Запуск «прикуриванием» или вызов помощи',
    steps: [
      'Проверьте, закрыты ли фары и магнитола.',
      'Попросите другую машину для «прикуривания» или вызовите помощь.',
      'Подключайте провода: плюс к плюсу, минус к массе кузова.',
      'После запуска дайте мотору поработать 15–20 минут.',
    ],
  },
  {
    id: 'accident',
    title: 'ДТП',
    desc: 'Порядок действий без паники',
    steps: [
      'Остановитесь, включите аварийку, выставьте знак.',
      'Проверьте, есть ли пострадавшие. При необходимости — 103 / 112.',
      'Сфотографируйте место, номера, повреждения.',
      'Оформите европротокол или вызовите ГАИ, затем свяжитесь со страховкой.',
    ],
  },
  {
    id: 'overheat',
    title: 'Перегрев мотора',
    desc: 'Что делать, если растёт температура',
    steps: [
      'Сразу остановитесь в безопасном месте и заглушите мотор.',
      'Не открывайте крышку радиатора на горячую.',
      'Дождитесь остывания 20–30 минут.',
      'Вызовите эвакуатор или мобильного механика — лучше не ехать дальше.',
    ],
  },
];

export const serviceFilters: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'sto', label: 'СТО' },
  { id: 'tire', label: 'Шины' },
  { id: 'fuel', label: 'АЗС' },
  { id: 'tow', label: 'Эвакуатор' },
  { id: 'wash', label: 'Мойка' },
  { id: 'parts', label: 'Запчасти' },
];

export const services = [
  {
    id: '1',
    name: 'DrivePoint СТО',
    category: 'sto' as ServiceCategory,
    distance: '1.2 км',
    meta: 'Открыто до 21:00 · диагностика',
    rating: '4.8',
  },
  {
    id: '2',
    name: '24/7 Шиномонтаж Алатау',
    category: 'tire' as ServiceCategory,
    distance: '800 м',
    meta: 'Круглосуточно · выезд',
    rating: '4.6',
  },
  {
    id: '3',
    name: 'Helios АЗС',
    category: 'fuel' as ServiceCategory,
    distance: '450 м',
    meta: 'АИ-92 / 95 · кафе',
    rating: '4.5',
  },
  {
    id: '4',
    name: 'Эвакуатор CityTow',
    category: 'tow' as ServiceCategory,
    distance: 'по городу',
    meta: 'Подача ~25 мин',
    rating: '4.7',
  },
  {
    id: '5',
    name: 'CleanGarage мойка',
    category: 'wash' as ServiceCategory,
    distance: '2.1 км',
    meta: 'Комплекс + химчистка',
    rating: '4.9',
  },
  {
    id: '6',
    name: 'AutoParts Market',
    category: 'parts' as ServiceCategory,
    distance: '3.4 км',
    meta: 'Оригинал и аналоги',
    rating: '4.4',
  },
];

export const carProfile = {
  name: 'Toyota Camry',
  plate: '123 ABC 02',
  year: 2019,
  mileage: '86 400 км',
  fuel: 'АИ-95',
  insuranceUntil: '12 мар 2027',
  nextService: 'через 1 600 км',
  docs: [
    { title: 'Техпаспорт', status: 'В приложении', ok: true },
    { title: 'ОСАГО / страховка', status: 'До 12 мар 2027', ok: true },
    { title: 'Техосмотр', status: 'Через 3 месяца', ok: false },
  ],
};

export const nearbyHelpers = [
  {
    id: 'h1',
    name: 'Асет',
    skills: 'Прикурить · бензин',
    distance: '1.1 км',
    eta: '~12 мин',
  },
  {
    id: 'h2',
    name: 'Марат',
    skills: 'Эвакуатор · колесо',
    distance: '2.4 км',
    eta: '~18 мин',
  },
  {
    id: 'h3',
    name: 'Данияр',
    skills: 'Прикурить · мелкий ремонт',
    distance: '3.0 км',
    eta: '~22 мин',
  },
];

export const guides = [
  {
    id: 'buy-used',
    title: 'Покупка б/у авто',
    desc: 'На что смотреть до сделки',
  },
  {
    id: 'season-tires',
    title: 'Сезонная смена шин',
    desc: 'Когда переобуваться и как хранить',
  },
  {
    id: 'first-aid-kit',
    title: 'Что возить в багажнике',
    desc: 'Минимальный набор на каждый день',
  },
  {
    id: 'oil-change',
    title: 'Замена масла',
    desc: 'Интервалы и признаки, что пора',
  },
  {
    id: 'insurance',
    title: 'Страховка без путаницы',
    desc: 'ОСАГО, каско и что покрывает',
  },
];
