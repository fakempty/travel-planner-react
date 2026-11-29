import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Destination } from '../../destinations/types/destination';
import type { TripPlanFormValues } from '../schemas/tripPlanSchema';

export interface TripStopItem {
  destinationId: string;
  title: string;
  country: string;
  days: number;
  recommendedDays: number;
  estimatedCostUsd: number;
}

interface TripPlanState {
  savedIds: string[];
  tripMeta: TripPlanFormValues;
  stops: TripStopItem[];
  toggleSaved: (destinationId: string) => void;
  updateTripMeta: (meta: TripPlanFormValues) => void;
  addDestinationToTrip: (destination: Destination) => void;
  updateStopDays: (destinationId: string, days: number) => void;
  removeStop: (destinationId: string) => void;
  clearTrip: () => void;
}

const DEFAULT_TRIP_META: TripPlanFormValues = {
  title: 'Мій наступний маршрут',
  startDate: '2027-05-10',
  travelers: 2,
  notes: '',
};

export function calculateStopCostUsd(stop: {
  days: number;
  recommendedDays?: number;
  estimatedCostUsd: number;
}): number {
  const baseDays = Math.max(1, stop.recommendedDays ?? stop.days ?? 1);
  const safeDays = Math.max(1, stop.days);
  return Math.round((stop.estimatedCostUsd / baseDays) * safeDays);
}

export const useTripPlanStore = create<TripPlanState>()(
  persist(
    (set) => ({
      savedIds: [],
      tripMeta: DEFAULT_TRIP_META,
      stops: [],

      toggleSaved: (destinationId) =>
        set((state) => {
          const exists = state.savedIds.includes(destinationId);
          return {
            savedIds: exists
              ? state.savedIds.filter((id) => id !== destinationId)
              : [...state.savedIds, destinationId],
          };
        }),

      updateTripMeta: (meta) =>
        set({
          tripMeta: {
            ...meta,
            notes: meta.notes ?? '',
          },
        }),

      addDestinationToTrip: (destination) =>
        set((state) => {
          const alreadyAdded = state.stops.some(
            (stop) => stop.destinationId === destination.id
          );
          if (alreadyAdded) {
            return state;
          }
          const baseDays = Math.max(1, destination.recommendedDays);
          return {
            stops: [
              ...state.stops,
              {
                destinationId: destination.id,
                title: destination.title,
                country: destination.country,
                days: baseDays,
                recommendedDays: baseDays,
                estimatedCostUsd: destination.estimatedCostUsd,
              },
            ],
          };
        }),

      updateStopDays: (destinationId, days) =>
        set((state) => ({
          stops: state.stops.map((stop) =>
            stop.destinationId === destinationId
              ? { ...stop, days: Math.max(1, Math.min(30, days)) }
              : stop
          ),
        })),

      removeStop: (destinationId) =>
        set((state) => ({
          stops: state.stops.filter((stop) => stop.destinationId !== destinationId),
        })),

      clearTrip: () =>
        set({
          stops: [],
          tripMeta: DEFAULT_TRIP_META,
        }),
    }),
    {
      name: 'travel-planner-trip-plan-v1',
    }
  )
);