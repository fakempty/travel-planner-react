import { useQuery } from '@tanstack/react-query';
import { destinationRepository } from '../api/destinationRepository';
import type { Destination, DestinationFilters } from '../types/destination';

export const destinationKeys = {
  all: ['destinations'] as const,
  list: (filters: DestinationFilters) =>
    [...destinationKeys.all, 'list', filters] as const,
  detail: (id: string) => [...destinationKeys.all, 'detail', id] as const,
  weather: (id: string) => [...destinationKeys.all, 'weather', id] as const,
};

export function useDestinationsQuery(filters: DestinationFilters) {
  return useQuery({
    queryKey: destinationKeys.list(filters),
    queryFn: ({ signal }) => destinationRepository.getDestinations(filters, signal),
  });
}

export function useDestinationDetailQuery(id: string | undefined) {
  return useQuery({
    queryKey: destinationKeys.detail(id ?? ''),
    queryFn: ({ signal }) => destinationRepository.getDestinationById(id ?? '', signal),
    enabled: Boolean(id),
  });
}

export function useDestinationWeatherQuery(
  destination: Pick<Destination, 'id' | 'latitude' | 'longitude'> | null | undefined
) {
  return useQuery({
    queryKey: destinationKeys.weather(destination?.id ?? ''),
    queryFn: ({ signal }) =>
      destinationRepository.getDestinationWeather(
        {
          id: destination!.id,
          latitude: destination!.latitude,
          longitude: destination!.longitude,
        },
        signal
      ),
    enabled: Boolean(destination),
  });
}
