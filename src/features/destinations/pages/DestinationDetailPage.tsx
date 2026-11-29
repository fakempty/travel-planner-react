import { Link, useParams } from 'react-router';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { useTripPlanStore } from '../../trip-plan/store/useTripPlanStore';
import {
  useDestinationDetailQuery,
  useDestinationWeatherQuery,
} from '../hooks/useDestinations';
import type { Destination } from '../types/destination';

const CATEGORY_LABELS: Record<Destination['category'], string> = {
  sea: 'Море',
  mountains: 'Гори',
  city: 'Місто',
  nature: 'Природа',
};

const BUDGET_LABELS: Record<Destination['budgetTier'], string> = {
  budget: 'Бюджетний',
  comfort: 'Комфорт',
  premium: 'Преміум',
};

export function DestinationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const detailQuery = useDestinationDetailQuery(id);
  const weatherQuery = useDestinationWeatherQuery(detailQuery.data);

  const isSaved = useTripPlanStore((s) =>
    id ? s.savedIds.includes(id) : false
  );
  const isInTrip = useTripPlanStore((s) =>
    id ? s.stops.some((stop) => stop.destinationId === id) : false
  );
  const toggleSaved = useTripPlanStore((s) => s.toggleSaved);
  const addDestinationToTrip = useTripPlanStore((s) => s.addDestinationToTrip);
  const removeStop = useTripPlanStore((s) => s.removeStop);

  if (detailQuery.isLoading) {
    return (
      <div className="loading-box" role="status">
        Завантаження деталей напрямку...
      </div>
    );
  }

  if (detailQuery.isError) {
    return (
      <ErrorState
        message="Не вдалося завантажити інформацію про напрямок."
        onRetry={() => void detailQuery.refetch()}
      />
    );
  }

  if (!detailQuery.data) {
    return (
      <EmptyState
        title="Напрямок не знайдено"
        description="Перевірте посилання або поверніться до каталогу."
      />
    );
  }

  const destination = detailQuery.data;
  const perDayUsd = Math.round(
    destination.estimatedCostUsd / Math.max(1, destination.recommendedDays)
  );

  return (
    <section className="page">
      <div className="detail-nav">
        <Link to="/" className="btn btn--secondary">
          ← Назад до каталогу
        </Link>
        <div className="detail-nav__actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => toggleSaved(destination.id)}
          >
            {isSaved ? 'Прибрати зі збережених' : 'Зберегти напрямок'}
          </button>
          {isInTrip ? (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => removeStop(destination.id)}
            >
              Прибрати з маршруту
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => addDestinationToTrip(destination)}
            >
              Додати до маршруту
            </button>
          )}
        </div>
      </div>

      <article className="detail-card">
        <header className="detail-card__header">
          <div>
            <div className="destination-card__badges" style={{ marginBottom: '0.5rem' }}>
              <span className="badge">{CATEGORY_LABELS[destination.category]}</span>
              <span className="badge badge--muted">
                {BUDGET_LABELS[destination.budgetTier]}
              </span>
            </div>
            <p className="detail-card__eyebrow">
              {destination.country} · {destination.region}
            </p>
            <h1 className="page__title">{destination.title}</h1>
          </div>

          <div className="detail-card__price">
            <span>Орієнтовний бюджет</span>
            <strong>${destination.estimatedCostUsd}</strong>
            <small>
              на {destination.recommendedDays} дн. (~${perDayUsd}/день)
            </small>
          </div>
        </header>

        <p className="detail-card__summary">{destination.summary}</p>

        <div className="detail-card__grid">
          <section className="panel">
            <h2 className="panel__title">Ключові локації</h2>
            <ul className="highlights-list">
              {destination.highlights.map((spot) => (
                <li key={spot}>{spot}</li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <h2 className="panel__title">Погода зараз (Open-Meteo)</h2>
            {weatherQuery.isLoading ? (
              <p>Отримання прогнозу погоди...</p>
            ) : weatherQuery.isError ? (
              <ErrorState
                title="Погода недоступна"
                message="Не вдалося отримати дані від Open-Meteo."
                onRetry={() => void weatherQuery.refetch()}
              />
            ) : weatherQuery.data ? (
              <div className="weather-box">
                <div className="weather-box__temp">
                  {weatherQuery.data.temperatureC}°C
                </div>
                <div>
                  <p className="weather-box__cond">
                    {weatherQuery.data.conditionLabel}
                  </p>
                  <p className="weather-box__meta">
                    Вітер: {weatherQuery.data.windSpeedKmh} км/год · Координати:{' '}
                    {destination.latitude.toFixed(2)}, {destination.longitude.toFixed(2)}
                  </p>
                </div>
              </div>
            ) : null}
          </section>
        </div>
      </article>
    </section>
  );
}