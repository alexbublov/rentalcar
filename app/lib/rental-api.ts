import axios, { type AxiosResponse } from "axios";
import { api } from "./api-config";

export type Car = {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img: string;
  description: string;
  fuelConsumption: number | string;
  engine: string;
  features: string[];
  rentalPrice: number | string;
  rentalCompany: string;
  location: {
    country: string;
    city: string;
    address: string;
  };
  rentalConditions: string[];
  mileage: number;
  stockNumber?: number;
};

export type CarFilters = {
  brand: string;
  price: string;
  minMileage: string;
  maxMileage: string;
};

export type CarsResponse = {
  cars: Car[];
  totalCars: number;
  page: number;
  perPage: number;
  totalPages: number;
};

export type CarFilterOptions = {
  brands: string[];
  price: {
    min: number;
    max: number;
  };
};

export type BookingRequest = {
  name: string;
  email: string;
  comment: string;
};

export class RentalApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "RentalApiError";
  }
}

type ApiErrorPayload = {
  message?: unknown;
  error?: unknown;
};

function throwRentalApiError(error: unknown): never {
  if (axios.isAxiosError<ApiErrorPayload>(error)) {
    const payload = error.response?.data;
    const message =
      typeof payload?.message === "string"
        ? payload.message
        : typeof payload?.error === "string"
          ? payload.error
          : error.message;

    throw new RentalApiError(message, error.response?.status ?? 502);
  }

  throw error;
}

async function requestJson<T>(
  request: () => Promise<AxiosResponse<T>>,
): Promise<T> {
  try {
    return (await request()).data;
  } catch (error) {
    throwRentalApiError(error);
  }
}

export async function getCars(
  filters: CarFilters,
  page: number,
  perPage = 12,
): Promise<CarsResponse> {
  const params: Record<string, string | number> = { page, perPage };

  if (filters.brand) params.brand = filters.brand;
  if (filters.price) params.price = filters.price;
  if (filters.minMileage) params.minMileage = filters.minMileage;
  if (filters.maxMileage) params.maxMileage = filters.maxMileage;

  return requestJson(() => api.get<CarsResponse>("/cars", { params }));
}

export function getCarFilterOptions(): Promise<CarFilterOptions> {
  return requestJson(() => api.get<CarFilterOptions>("/cars/filters"));
}

export function getCar(carId: string): Promise<Car> {
  return requestJson(() => api.get<Car>(`/cars/${carId}`));
}

export function createBookingRequest(
  carId: string,
  request: BookingRequest,
): Promise<{ message: string }> {
  return requestJson(() =>
    api.post<{ message: string }>(
      `/cars/${carId}/booking-requests`,
      request,
    ),
  );
}
