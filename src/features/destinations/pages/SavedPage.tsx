import { EmptyState } from '../../../shared/ui/EmptyState';

export function SavedPage() {
  return (
    <section className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Збережені напрямки</h1>
          <p className="page__subtitle">
            Локації, які ви відклали для майбутніх поїздок
          </p>
        </div>
      </div>

      <EmptyState
        title="Список збережених поки порожній"
        description="На наступному етапі підключимо Zustand store з persistence для збереження локацій."
      />
    </section>
  );
}
