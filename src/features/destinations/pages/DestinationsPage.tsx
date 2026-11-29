import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { Pagination } from '../../../shared/ui/Pagination';
import { DestinationCard } from '../components/DestinationCard';
import { useDestinationsQuery } from '../hooks/useDestinations';
import type {
  BudgetTier,
  DestinationCategory,
  DestinationFilters,
} from '../types/destination';

const PAGE_SIZE = 4;

export function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryParam = searchParams.get('q') ?? '';
  const categoryParam = (searchParams.get('category') ?? 'all') as
    | DestinationCategory
    | 'all';
  const budgetParam = (searchParams.get('budget') ?? 'all') as
    | BudgetTier
    | 'all';
  const sortParam = (searchParams.get('sort') ?? 'recommended') as NonNullable<
    DestinationFilters['sortBy']
  >;
  const pageParam = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const [searchInput, setSearchInput] = useState(queryParam);
  const [syncedQuery, setSyncedQuery] = useState(queryParam);

  if (queryParam !== syncedQuery) {
    setSyncedQuery(queryParam);
    setSearchInput(queryParam);
  }

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      if (searchInput.trim() === queryParam) {
        return;
      }
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (searchInput.trim()) {
          next.set('q', searchInput.trim());
        } else {
          next.delete('q');
        }
        next.set('page', '1');
        return next;
      });
    }, 300);

    return () => window.clearTimeout(timerId);
  }, [searchInput, queryParam, setSearchParams]);

  const filters: DestinationFilters = {
    query: queryParam,
    category: categoryParam,
    budgetTier: budgetParam,
    sortBy: sortParam,
    page: pageParam,
    pageSize: PAGE_SIZE,
  };

  const { data, isLoading, isFetching, isError, error, refetch } =
    useDestinationsQuery(filters);

  const updateParam = (key: string, value: string, resetPage = true) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!value || value === 'all' || value === 'recommended') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
      if (resetPage) {
        next.set('page', '1');
      }
      return next;
    });
  };

  const resetFilters = () => {
    setSearchInput('');
    setSyncedQuery('');
    setSearchParams({});
  };

  return (
    <section className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Каталог напрямків</h1>
          <p className="page__subtitle">
            Оберіть локацію за типом відпочинку, бюджетом та актуальною погодою
          </p>
        </div>
        {isFetching && !isLoading && (
          <span className="status-pill">Оновлення списку...</span>
        )}
      </div>

      <div className="filters-bar">
        <input
          type="search"
          className="input"
          placeholder="Пошук за містом, країною або місцем..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          aria-label="Пошук напрямків"
        />

        <select
          className="select"
          value={categoryParam}
          onChange={(e) => updateParam('category', e.target.value)}
          aria-label="Категорія напрямку"
        >
          <option value="all">Усі категорії</option>
          <option value="sea">Море</option>
          <option value="mountains">Гори</option>
          <option value="city">Місто</option>
          <option value="nature">Природа</option>
        </select>

        <select
          className="select"
          value={budgetParam}
          onChange={(e) => updateParam('budget', e.target.value)}
          aria-label="Рівень бюджету"
        >
          <option value="all">Будь-який бюджет</option>
          <option value="budget">Бюджетний</option>
          <option value="comfort">Комфорт</option>
          <option value="premium">Преміум</option>
        </select>

        <select
          className="select"
          value={sortParam}
          onChange={(e) => updateParam('sort', e.target.value)}
          aria-label="Сортування"
        >
          <option value="recommended">Рекомендовані</option>
          <option value="price-asc">Бюджет: від меншого</option>
          <option value="price-desc">Бюджет: від більшого</option>
          <option value="days-asc">Тривалість: коротші спочатку</option>
        </select>
      </div>

      {isLoading ? (
        <div className="loading-box" role="status">
          Завантаження напрямків...
        </div>
      ) : isError ? (
        <ErrorState
          message={
            error instanceof Error
              ? error.message
              : 'Не вдалося завантажити каталог напрямків'
          }
          onRetry={() => void refetch()}
        />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="Напрямків не знайдено"
          description="Спробуйте змінити пошуковий запит або скинути фільтри."
          actionLabel="Скинути фільтри"
          onAction={resetFilters}
        />
      ) : (
        <>
          <div className="cards-grid">
            {data.items.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>

          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            totalItems={data.total}
            disabled={isFetching}
            onPageChange={(nextPage) =>
              updateParam('page', String(nextPage), false)
            }
          />
        </>
      )}
    </section>
  );
}
