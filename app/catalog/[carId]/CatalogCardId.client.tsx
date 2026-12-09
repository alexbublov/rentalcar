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
              priority
              sizes="(min-width: 1200px) 640px, 90vw"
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
