import { EmptyState } from '../../../shared/ui/EmptyState';

export function TripPlanPage() {
  return (
    <section className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Мій маршрут подорожі</h1>
          <p className="page__subtitle">
            Формування власного плану поїздки, дат та бюджету
          </p>
        </div>
      </div>

      <EmptyState
        title="Маршрут ще не сформовано"
        description="На наступному етапі додамо конструктор маршруту, форму планування та підрахунок бюджету."
      />
    </section>
  );
}
