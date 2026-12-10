"use client";

import { useMutation } from "@tanstack/react-query";
import {
  createBookingRequest,
  type BookingRequest,
} from "../lib/rental-api";

export type BookingFeedback = {
  type: "success" | "error";
  message: string;
};

export function useRentalRequest(carId: string) {
  const bookingMutation = useMutation({
    mutationFn: (values: BookingRequest) =>
      createBookingRequest(carId, {
        name: values.name.trim(),
        email: values.email.trim(),
        comment: values.comment.trim(),
      }),
  });

  const feedback: BookingFeedback | null = bookingMutation.isSuccess
    ? {
        type: "success",
        message: "Your rental request was sent successfully.",
      }
    : bookingMutation.isError
      ? {
          type: "error",
          message:
            bookingMutation.error instanceof Error
              ? bookingMutation.error.message
              : "Unable to send your rental request.",
        }
      : null;

  function clearFeedback() {
    if (!bookingMutation.isPending) {
      bookingMutation.reset();
    }
  }

  async function submitRequest(values: BookingRequest): Promise<boolean> {
    try {
      await bookingMutation.mutateAsync(values);
      return true;
    } catch {
      return false;
    }
  }

  return {
    feedback,
    clearFeedback,
    submitRequest,
  };
}
