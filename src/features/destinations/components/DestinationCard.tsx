import { Link } from 'react-router';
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

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="destination-card">
      <div className="destination-card__badges">
        <span className="badge">{CATEGORY_LABELS[destination.category]}</span>
        <span className="badge badge--muted">
          {BUDGET_LABELS[destination.budgetTier]}
        </span>
      </div>

      <h3 className="destination-card__title">{destination.title}</h3>
      <p className="destination-card__location">
        {destination.country} · {destination.region}
      </p>
      <p className="destination-card__summary">{destination.summary}</p>

      <div className="destination-card__meta">
        <span>{destination.recommendedDays} дн.</span>
        <strong>~${destination.estimatedCostUsd}</strong>
      </div>

      <div className="destination-card__actions">
        <Link
          to={`/destinations/${destination.id}`}
          className="btn btn--primary"
        >
          Деталі та погода
        </Link>
      </div>
    </article>
  );
}
