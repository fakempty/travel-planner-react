import { Link, useNavigate } from 'react-router';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { useTripPlanStore } from '../../trip-plan/store/useTripPlanStore';
import { DestinationCard } from '../components/DestinationCard';
import { useDestinationsQuery } from '../hooks/useDestinations';

export function SavedPage() {
  const navigate = useNavigate();
  const savedIds = useTripPlanStore((s) => s.savedIds);
  const { data, isLoading } = useDestinationsQuery({
    page: 1,
    pageSize: 50,
  });

  const savedDestinations = (data?.items ?? []).filter((item) =>
    savedIds.includes(item.id)
  );

  return (
    <section className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Збережені напрямки</h1>
          <p className="page__subtitle">
            Локації, які зберігаються у вашому браузері (Zustand persist)
          </p>
        </div>
        <Link to="/" className="btn btn--secondary">
          До каталогу
        </Link>
      </div>

      {isLoading ? (
        <div className="loading-box" role="status">
          Завантаження збережених напрямків...
        </div>
      ) : savedDestinations.length === 0 ? (
        <EmptyState
          title="Список збережених поки порожній"
          description="Натисніть «Зберегти» на будь-якій картці у каталозі, щоб додати локацію сюди."
          actionLabel="Перейти до каталогу"
          onAction={() => {
            void navigate('/');
          }}
        />
      ) : (
        <div className="cards-grid">
          {savedDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      )}
    </section>
  );
}
