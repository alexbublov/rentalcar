import type { Metadata } from 'next';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { getCar, RentalApiError, type Car } from '../../lib/rental-api';
import CarDetailsClient from './CatalogCardId.client';

export const dynamic = 'force-dynamic';

type CarDetailsPageProps = {
  params: Promise<{ carId: string }>;
};

const getCachedCar = cache(getCar);

async function getCarOrNotFound(carId: string): Promise<Car> {
  try {
    return await getCachedCar(carId);
  } catch (error) {
    if (error instanceof RentalApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
}

export async function generateMetadata({
  params,
}: CarDetailsPageProps): Promise<Metadata> {
  const { carId } = await params;
  const car = await getCarOrNotFound(carId);

  return {
    title: `${car.brand} ${car.model} ${car.year}`,
    description: car.description,
  };
}

export default async function CarDetailsPage({ params }: CarDetailsPageProps) {
  const { carId } = await params;
  const car = await getCarOrNotFound(carId);

  return <CarDetailsClient car={car} />;
}
