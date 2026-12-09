import { notFound } from 'next/navigation';
import { getCar, RentalApiError, type Car } from '../../lib/rental-api';
import CarDetailsClient from './CatalogCardId.client';

export const dynamic = 'force-dynamic';

export default async function CarDetailsPage({
  params,
}: {
  params: Promise<{ carId: string }>;
}) {
  const { carId } = await params;
  let car: Car;

  try {
    car = await getCar(carId);
  } catch (error) {
    if (error instanceof RentalApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  return <CarDetailsClient car={car} />;
}
