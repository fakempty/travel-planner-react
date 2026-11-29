import { httpClient } from '../../../shared/api/httpClient';
import type {
  Destination,
  DestinationFilters,
  DestinationWeather,
  PaginatedDestinations,
} from '../types/destination';

interface OpenMeteoForecastResponse {
  current?: {
    temperature_2m?: number;
    wind_speed_10m?: number;
    weather_code?: number;
    time?: string;
  };
}

const CATALOG: Destination[] = [
  {
    id: 'kyoto-jp',
    title: 'Кіото та Арасіяма',
    country: 'Японія',
    region: 'Кансай',
    category: 'city',
    budgetTier: 'comfort',
    recommendedDays: 5,
    estimatedCostUsd: 1150,
    latitude: 35.0116,
    longitude: 135.7681,
    summary: 'Традиційні храми, бамбукові гаї та ранкові прогулянки вздовж річки Камо.',
    highlights: ['Фусімі Інарі', 'Бамбуковий ліс Арасіяма', 'Район Гіон'],
  },
  {
    id: 'lofoten-no',
    title: 'Лофотенські острови',
    country: 'Норвегія',
    region: 'Нурланн',
    category: 'nature',
    budgetTier: 'premium',
    recommendedDays: 6,
    estimatedCostUsd: 1780,
    latitude: 68.2086,
    longitude: 13.8813,
    summary: 'Круті фіорди, рибальські будиночки та трекінг серед північних пейзажів.',
    highlights: ['Рейнебрінген', 'Пляж Хаукланд', 'Село Хамней'],
  },
  {
    id: 'crete-gr',
    title: 'Ханья та західний Крит',
    country: 'Греція',
    region: 'Крит',
    category: 'sea',
    budgetTier: 'comfort',
    recommendedDays: 7,
    estimatedCostUsd: 960,
    latitude: 35.5138,
    longitude: 24.018,
    summary: 'Бірюзові бухти, старий венеційський порт і прогулянки ущелинами.',
    highlights: ['Лагуна Балос', 'Елафонісі', 'Старий порт Ханьї'],
  },
  {
    id: 'dolomites-it',
    title: 'Доломітові Альпи (Валь-Гардена)',
    country: 'Італія',
    region: 'Південний Тіроль',
    category: 'mountains',
    budgetTier: 'comfort',
    recommendedDays: 5,
    estimatedCostUsd: 1080,
    latitude: 46.556,
    longitude: 11.737,
    summary: 'Вапнякові піки, панорамні перевали та гірські маршрути різної складності.',
    highlights: ['Сечеда', 'Плато Альпе-ді-Сьюзі', 'Перевал Селла'],
  },
  {
    id: 'lisbon-pt',
    title: 'Лісабон та Сінтра',
    country: 'Португалія',
    region: 'Лісабонський регіон',
    category: 'city',
    budgetTier: 'budget',
    recommendedDays: 4,
    estimatedCostUsd: 690,
    latitude: 38.7223,
    longitude: -9.1393,
    summary: 'Оглядові майданчики на пагорбах, атлантичне узбережжя та палаци Сінтри.',
    highlights: ['Район Алфама', 'Мис Рока', 'Палац Пена'],
  },
  {
    id: 'azores-pt',
    title: 'Сан-Мігел, Азорські острови',
    country: 'Португалія',
    region: 'Азори',
    category: 'nature',
    budgetTier: 'comfort',
    recommendedDays: 6,
    estimatedCostUsd: 1120,
    latitude: 37.7804,
    longitude: -25.497,
    summary: 'Вулканічні озера, термальні джерела та океанські оглядові точки.',
    highlights: ['Сете-Сідадеш', 'Лагоа-ду-Фогу', 'Терми Фурнаш'],
  },
  {
    id: 'zakopane-pl',
    title: 'Високі Татри та Закопане',
    country: 'Польща',
    region: 'Малопольське воєводство',
    category: 'mountains',
    budgetTier: 'budget',
    recommendedDays: 4,
    estimatedCostUsd: 540,
    latitude: 49.2992,
    longitude: 19.9496,
    summary: 'Швидкий гірський вікенд із долинами, хребтами та зручною логістикою.',
    highlights: ['Морське Око', 'Долина Косьцеліська', 'Каспровий Верх'],
  },
  {
    id: 'mallorca-es',
    title: 'Північна Майорка та Сольєр',
    country: 'Іспанія',
    region: 'Балеарські острови',
    category: 'sea',
    budgetTier: 'comfort',
    recommendedDays: 5,
    estimatedCostUsd: 890,
    latitude: 39.7667,
    longitude: 2.7167,
    summary: 'Поєднання середземноморських бухт і гірської залізниці серед цитрусових гаїв.',
    highlights: ['Кала-Туенту', 'Долина Сольєр', 'Мис Форментор'],
  },  {
    id: 'yaremche-ua',
    title: 'Яремче та Горгани',
    country: 'Україна',
    region: 'Івано-Франківська область',
    category: 'mountains',
    budgetTier: 'budget',
    recommendedDays: 4,
    estimatedCostUsd: 260,
    latitude: 48.45,
    longitude: 24.55,
    summary: 'Гірські стежки, водоспад Пробій і прогулянки біля підніжжя Карпат.',
    highlights: ['Водоспад Пробій', 'Стежка Довбуша', 'Хребет Синяк'],
  },
  {
    id: 'bakota-ua',
    title: 'Бакота та Дністровський каньйон',
    country: 'Україна',
    region: 'Хмельницька область',
    category: 'nature',
    budgetTier: 'budget',
    recommendedDays: 2,
    estimatedCostUsd: 140,
    latitude: 48.591,
    longitude: 26.995,
    summary: 'Спокійні затоки Дністра, скельний монастир і панорамні схили Поділля.',
    highlights: ['Бакотський монастир', 'Біла гора', 'Затока Дністра'],
  },
  {
    id: 'lviv-ua',
    title: 'Львів та околиці',
    country: 'Україна',
    region: 'Львівська область',
    category: 'city',
    budgetTier: 'budget',
    recommendedDays: 3,
    estimatedCostUsd: 220,
    latitude: 49.8397,
    longitude: 24.0297,
    summary: 'Історичний центр, кав’ярні, панорами з Високого Замку та замки регіону.',
    highlights: ['Площа Ринок', 'Високий Замок', 'Личаківський парк'],
  },
  {
    id: 'porto-pt',
    title: 'Порту та долина Дору',
    country: 'Португалія',
    region: 'Північна Португалія',
    category: 'city',
    budgetTier: 'comfort',
    recommendedDays: 4,
    estimatedCostUsd: 740,
    latitude: 41.1579,
    longitude: -8.6291,
    summary: 'Набережна річки Дору, мости, тераси виноградників і вихід до океану.',
    highlights: ['Рібейра', 'Міст Дона Луїша I', 'Долина Дору'],
  },
  {
    id: 'santorini-gr',
    title: 'Санторіні та Егейське море',
    country: 'Греція',
    region: 'Південні Егейські острови',
    category: 'sea',
    budgetTier: 'premium',
    recommendedDays: 5,
    estimatedCostUsd: 1290,
    latitude: 36.3932,
    longitude: 25.4615,
    summary: 'Білосніжні містечка над кальдерою, морські бухти та заходи сонця над морем.',
    highlights: ['Стежка Фіра — Оя', 'Пляж Перісса', 'Кальдера Санторіні'],
  },
  {
    id: 'budapest-hu',
    title: 'Будапешт та закрут Дунаю',
    country: 'Угорщина',
    region: 'Центральний Дунай',
    category: 'city',
    budgetTier: 'budget',
    recommendedDays: 3,
    estimatedCostUsd: 360,
    latitude: 47.4979,
    longitude: 19.0402,
    summary: 'Буда і Пешт по обидва боки Дунаю, термальні купальні та прогулянки набережною.',
    highlights: ['Будайський замок', 'Набережна Дунаю', 'Сентендре'],
  },
];

function mapWeatherCodeToLabel(code: number | undefined): string {
  if (code === undefined) {
    return 'Дані уточнюються';
  }
  if (code === 0) {
    return 'Ясно';
  }
  if (code <= 3) {
    return 'Мінлива хмарність';
  }
  if (code <= 48) {
    return 'Туман';
  }
  if (code <= 67) {
    return 'Дощ';
  }
  if (code <= 77) {
    return 'Сніг';
  }
  if (code <= 82) {
    return 'Злива';
  }
  return 'Гроза / нестабільна погода';
}

export interface DestinationRepository {
  getDestinations(
    filters: DestinationFilters,
    signal?: AbortSignal
  ): Promise<PaginatedDestinations>;
  getDestinationById(id: string, signal?: AbortSignal): Promise<Destination | null>;
  getDestinationWeather(
    destination: Pick<Destination, 'id' | 'latitude' | 'longitude'>,
    signal?: AbortSignal
  ): Promise<DestinationWeather>;
}

export const destinationRepository: DestinationRepository = {
  async getDestinations(filters, signal) {
    const query = (filters.query ?? '').trim().toLowerCase();
    const category = filters.category ?? 'all';
    const budgetTier = filters.budgetTier ?? 'all';
    const sortBy = filters.sortBy ?? 'recommended';
    const page = Math.max(1, filters.page ?? 1);
    const pageSize = Math.max(1, filters.pageSize ?? 6);

    await new Promise<void>((resolve, reject) => {
      const id = window.setTimeout(resolve, 180);
      if (signal) {
        signal.addEventListener(
          'abort',
          () => {
            window.clearTimeout(id);
            reject(new DOMException('Aborted', 'AbortError'));
          },
          { once: true }
        );
      }
    });

    const filtered = CATALOG.filter((item) => {
      if (category !== 'all' && item.category !== category) {
        return false;
      }
      if (budgetTier !== 'all' && item.budgetTier !== budgetTier) {
        return false;
      }
      if (query.length > 0) {
        const haystack =
          `${item.title} ${item.country} ${item.region} ${item.summary} ${item.highlights.join(' ')}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') {
        return a.estimatedCostUsd - b.estimatedCostUsd;
      }
      if (sortBy === 'price-desc') {
        return b.estimatedCostUsd - a.estimatedCostUsd;
      }
      if (sortBy === 'days-asc') {
        return a.recommendedDays - b.recommendedDays;
      }
      return 0;
    });

    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;

    return {
      items: sorted.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    };
  },

  async getDestinationById(id, signal) {
    const found = CATALOG.find((item) => item.id === id) ?? null;
    if (!found || signal?.aborted) {
      return found;
    }
    return found;
  },

  async getDestinationWeather(destination, signal) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${destination.latitude}&longitude=${destination.longitude}&current=temperature_2m,wind_speed_10m,weather_code`;
    const raw = await httpClient<OpenMeteoForecastResponse>(url, { signal });

    return {
      destinationId: destination.id,
      temperatureC: Math.round(raw.current?.temperature_2m ?? 0),
      windSpeedKmh: Math.round(raw.current?.wind_speed_10m ?? 0),
      weatherCode: raw.current?.weather_code ?? 0,
      conditionLabel: mapWeatherCodeToLabel(raw.current?.weather_code),
      updatedAt: raw.current?.time ?? new Date().toISOString(),
    };
  },
};
