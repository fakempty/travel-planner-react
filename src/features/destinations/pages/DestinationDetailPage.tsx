import { Link, useParams } from 'react-router';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { useTripPlanStore } from '../../trip-plan/store/useTripPlanStore';
import {
  useDestinationDetailQuery,
  useDestinationWeatherQuery,
} from '../hooks/useDestinations';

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
          <button
            type="button"
            className="btn btn--primary"
            disabled={isInTrip}
            onClick={() => addDestinationToTrip(destination)}
          >
            {isInTrip ? 'Вже у маршруті' : 'Додати до маршруту'}
          </button>
        </div>
      </div>

      <article className="detail-card">
        <header className="detail-card__header">
          <div>
            <p className="detail-card__eyebrow">
              {destination.country} · {destination.region}
            </p>
            <h1 className="page__title">{destination.title}</h1>
          </div>

          <div className="detail-card__price">
            <span>Орієнтовний бюджет</span>
            <strong>${destination.estimatedCostUsd}</strong>
            <small>на {destination.recommendedDays} дн.</small>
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
                    Вітер: {weatherQuery.data.windSpeedKmh} км/год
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
