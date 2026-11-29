import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { Link } from 'react-router';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { TripMetaForm } from '../../trip-plan/components/TripMetaForm';
import type { TripPlanFormValues } from '../../trip-plan/schemas/tripPlanSchema';
import {
  calculateStopCostUsd,
  useTripPlanStore,
} from '../../trip-plan/store/useTripPlanStore';

async function persistTripSnapshot(payload: {
  meta: TripPlanFormValues;
  stopsCount: number;
  totalUsd: number;
}): Promise<{ savedAt: string; stopsCount: number; totalUsd: number }> {
  await new Promise((resolve) => window.setTimeout(resolve, 450));
  if (payload.meta.title.toLowerCase().includes('fail')) {
    throw new Error('Тестова помилка збереження маршруту (слово "fail" у назві).');
  }
  return {
    savedAt: new Date().toLocaleTimeString('uk-UA'),
    stopsCount: payload.stopsCount,
    totalUsd: payload.totalUsd,
  };
}

export function TripPlanPage() {
  const tripMeta = useTripPlanStore((s) => s.tripMeta);
  const stops = useTripPlanStore((s) => s.stops);
  const updateTripMeta = useTripPlanStore((s) => s.updateTripMeta);
  const updateStopDays = useTripPlanStore((s) => s.updateStopDays);
  const removeStop = useTripPlanStore((s) => s.removeStop);
  const clearTrip = useTripPlanStore((s) => s.clearTrip);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const totalDays = stops.reduce((acc, stop) => acc + stop.days, 0);
  const stopsCostUsd = stops.reduce(
    (acc, stop) => acc + calculateStopCostUsd(stop),
    0
  );
  const totalEstimatedUsd = stopsCostUsd * tripMeta.travelers;

  const syncMutation = useMutation({
    mutationFn: persistTripSnapshot,
    onSuccess: (result) => {
      setStatusMessage(
        `Маршрут оновлено о ${result.savedAt}: зупинок — ${result.stopsCount}, орієнтовний бюджет — $${result.totalUsd}.`
      );
    },
  });

  const handleFormSubmit = async (values: TripPlanFormValues) => {
    setStatusMessage(null);
    updateTripMeta(values);
    const nextTotalUsd = stopsCostUsd * values.travelers;
    await syncMutation.mutateAsync({
      meta: values,
      stopsCount: stops.length,
      totalUsd: nextTotalUsd,
    });
  };

  return (
    <section className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Мій маршрут подорожі</h1>
          <p className="page__subtitle">
            Параметри поїздки, зупинки та підрахунок орієнтовного бюджету
          </p>
        </div>
        {stops.length > 0 && (
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              clearTrip();
              setStatusMessage(null);
              syncMutation.reset();
            }}
          >
            Очистити маршрут
          </button>
        )}
      </div>

      {statusMessage && (
        <div className="notice-banner" role="status">
          {statusMessage}
        </div>
      )}

      {syncMutation.isError && (
        <ErrorState
          title="Помилка синхронізації маршруту"
          message={
            syncMutation.error instanceof Error
              ? syncMutation.error.message
              : 'Не вдалося зберегти маршрут.'
          }
          onRetry={() =>
            void syncMutation.mutateAsync({
              meta: tripMeta,
              stopsCount: stops.length,
              totalUsd: totalEstimatedUsd,
            })
          }
        />
      )}

      <div className="trip-layout">
        <section className="panel">
          <h2 className="panel__title">Параметри поїздки</h2>
          <TripMetaForm
            defaultValues={tripMeta}
            isSubmitting={syncMutation.isPending}
            onSaveMeta={handleFormSubmit}
          />
        </section>

        <section className="panel">
          <h2 className="panel__title">Зупинки маршруту ({stops.length})</h2>

          {stops.length === 0 ? (
            <EmptyState
              title="Маршрут ще не сформовано"
              description="Додайте напрямки з каталогу, щоб сформувати маршрут і порахувати бюджет."
            />
          ) : (
            <div className="stops-list">
              {stops.map((stop) => {
                const stopCostForOne = calculateStopCostUsd(stop);
                const stopCostForGroup = stopCostForOne * tripMeta.travelers;

                return (
                  <div key={stop.destinationId} className="stop-item">
                    <div>
                      <Link
                        to={`/destinations/${stop.destinationId}`}
                        className="stop-item__title"
                      >
                        {stop.title}
                      </Link>
                      <p className="stop-item__meta">
                        {stop.country} · ~${stopCostForOne} ({stop.days} дн.) · ~${stopCostForGroup} за {tripMeta.travelers} осіб
                      </p>
                    </div>

                    <div className="stop-item__controls">
                      <label className="stop-item__days">
                        <span>Днів:</span>
                        <input
                          type="number"
                          min={1}
                          max={30}
                          value={stop.days}
                          className="input input--compact"
                          onChange={(e) =>
                            updateStopDays(
                              stop.destinationId,
                              Number(e.target.value) || 1
                            )
                          }
                        />
                      </label>
                      <button
                        type="button"
                        className="btn btn--secondary"
                        onClick={() => removeStop(stop.destinationId)}
                      >
                        Прибрати
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="trip-summary">
                <div>
                  <span>Дата старту:</span>
                  <strong>{tripMeta.startDate}</strong>
                </div>
                <div>
                  <span>Сумарно днів:</span>
                  <strong>{totalDays} дн.</strong>
                </div>
                <div>
                  <span>Орієнтовно ({tripMeta.travelers} осіб):</span>
                  <strong>~${totalEstimatedUsd}</strong>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}