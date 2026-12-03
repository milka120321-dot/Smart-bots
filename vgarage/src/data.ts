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
