"use client";

import RouteError from "../components/RouteError/RouteError";

export default function CatalogError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <RouteError
      error={error}
      retry={retry}
      title="Unable to load cars"
    />
  );
}
