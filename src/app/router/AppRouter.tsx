import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { MainLayout } from '../../shared/ui/MainLayout';
import { DestinationDetailPage } from '../../features/destinations/pages/DestinationDetailPage';
import { DestinationsPage } from '../../features/destinations/pages/DestinationsPage';
import { SavedPage } from '../../features/destinations/pages/SavedPage';
import { TripPlanPage } from '../../features/destinations/pages/TripPlanPage';

export function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<DestinationsPage />} />
          <Route path="destinations/:id" element={<DestinationDetailPage />} />
          <Route path="saved" element={<SavedPage />} />
          <Route path="trip-plan" element={<TripPlanPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}