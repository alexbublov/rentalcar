"use client";

import { useState } from "react";
import {
  createBookingRequest,
  type BookingRequest,
} from "../lib/rental-api";

export type BookingFeedback = {
  type: "success" | "error";
  message: string;
};

export function useRentalRequest(carId: string) {
  const [feedback, setFeedback] = useState<BookingFeedback | null>(null);

  function clearFeedback() {
    setFeedback(null);
  }

  async function submitRequest(values: BookingRequest) {
    setFeedback(null);

    try {
      await createBookingRequest(carId, {
        name: values.name.trim(),
        email: values.email.trim(),
        comment: values.comment.trim(),
      });
      setFeedback({
        type: "success",
        message: "Your rental request was sent successfully.",
      });
      return true;
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your rental request.",
      });
      return false;
    }
  }

  return {
    feedback,
    clearFeedback,
    submitRequest,
  };
}
