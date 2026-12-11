'use client';

import Image from 'next/image';
import type { Car } from '../../lib/rental-api';
import { useRentalRequest } from '../../hooks/useRentalRequest';
import CarDetailsInfo from '../../components/CarDetailsInfo/CarDetailsInfo';
import RentalRequestForm from '../../components/RentalRequestForm/RentalRequestForm';
import styles from './CatalogCardId.module.css';

export default function CarDetailsClient({ car }: { car: Car }) {
  const rentalRequest = useRentalRequest(car.id);

  return (
    <main className={styles.page}>
      <div className={styles.columns}>
        <div className={styles.leftColumn}>
          <div className={styles.carImage}>
            <Image
              src={car.img}
              alt={`${car.brand} ${car.model}`}
              fill
              preload
              sizes="(min-width: 1248px) 640px, (min-width: 1101px) calc(100vw - 608px), (min-width: 761px) calc(52.63vw - 42px), calc(100vw - 32px)"
            />
          </div>
          <RentalRequestForm
            feedback={rentalRequest.feedback}
            clearFeedback={rentalRequest.clearFeedback}
            onSubmit={rentalRequest.submitRequest}
          />
        </div>
        <CarDetailsInfo car={car} />
      </div>
    </main>
  );
}
