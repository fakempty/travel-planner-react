import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  tripPlanSchema,
  type TripPlanFormValues,
} from '../schemas/tripPlanSchema';

interface TripMetaFormProps {
  defaultValues: TripPlanFormValues;
  isSubmitting?: boolean;
  onSaveMeta: (values: TripPlanFormValues) => Promise<void> | void;
}

export function TripMetaForm({
  defaultValues,
  isSubmitting = false,
  onSaveMeta,
}: TripMetaFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<TripPlanFormValues>({
    resolver: zodResolver(tripPlanSchema),
    defaultValues,
  });

  return (
    <form
      className="trip-form"
      onSubmit={handleSubmit((values) => void onSaveMeta(values))}
      noValidate
    >
      <div className="trip-form__field">
        <label htmlFor="trip-title" className="trip-form__label">
          Назва маршруту
        </label>
        <input
          id="trip-title"
          type="text"
          className="input"
          {...register('title')}
        />
        {errors.title && (
          <span className="trip-form__error" role="alert">
            {errors.title.message}
          </span>
        )}
      </div>

      <div className="trip-form__row">
        <div className="trip-form__field">
          <label htmlFor="trip-start-date" className="trip-form__label">
            Дата старту
          </label>
          <input
            id="trip-start-date"
            type="date"
            className="input"
            {...register('startDate')}
          />
          {errors.startDate && (
            <span className="trip-form__error" role="alert">
              {errors.startDate.message}
            </span>
          )}
        </div>

        <div className="trip-form__field">
          <label htmlFor="trip-travelers" className="trip-form__label">
            Кількість осіб
          </label>
          <input
            id="trip-travelers"
            type="number"
            min={1}
            max={12}
            className="input"
            {...register('travelers', { valueAsNumber: true })}
          />
          {errors.travelers && (
            <span className="trip-form__error" role="alert">
              {errors.travelers.message}
            </span>
          )}
        </div>
      </div>

      <div className="trip-form__field">
        <label htmlFor="trip-notes" className="trip-form__label">
          Нотатки
        </label>
        <textarea
          id="trip-notes"
          rows={3}
          className="input"
          placeholder="Квитки, проживання, локації..."
          {...register('notes')}
        />
        {errors.notes && (
          <span className="trip-form__error" role="alert">
            {errors.notes.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="btn btn--primary"
        disabled={isSubmitting || !isDirty}
      >
        {isSubmitting ? 'Збереження...' : 'Зберегти параметри маршруту'}
      </button>
    </form>
  );
}
