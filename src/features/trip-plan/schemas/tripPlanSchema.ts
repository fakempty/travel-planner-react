import { z } from 'zod';

export const tripPlanSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Назва маршруту має містити щонайменше 3 символи')
    .max(80, 'Назва маршруту не може перевищувати 80 символів'),
  startDate: z.string().min(1, 'Оберіть дату початку поїздки'),
  travelers: z
    .number({ message: 'Вкажіть кількість мандрівників' })
    .int('Кількість мандрівників має бути цілим числом')
    .min(1, 'Мінімум 1 мандрівник')
    .max(12, 'Максимум 12 мандрівників'),
  notes: z
    .string()
    .trim()
    .max(300, 'Нотатки не можуть перевищувати 300 символів')
    .optional(),
});

export type TripPlanFormValues = z.infer<typeof tripPlanSchema>;
