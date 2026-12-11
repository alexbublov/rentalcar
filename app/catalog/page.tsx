import type { Metadata } from 'next';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import CatalogClient from './Catalog.client';
import {
  getCarFilterOptions,
  getCars,
  type CarFilters,
} from '../lib/rental-api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Car catalog',
  description: 'Browse rental cars and filter by brand, price, and mileage.',
};

const initialFilters: CarFilters = {
  brand: '',
  price: '',
  minMileage: '',
  maxMileage: '',
};

export default async function CatalogPage() {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.fetchInfiniteQuery({
      queryKey: ['cars', initialFilters],
      queryFn: ({ pageParam }) => getCars(initialFilters, pageParam),
      initialPageParam: 1,
      getNextPageParam: lastPage =>
        lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
      staleTime: 30_000,
    }),
    queryClient.fetchQuery({
      queryKey: ['car-filter-options'],
      queryFn: getCarFilterOptions,
      staleTime: 5 * 60_000,
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CatalogClient initialFilters={initialFilters} />
    </HydrationBoundary>
  );
}
