import LoadingOverlay from "../LoadingOverlay/LoadingOverlay";
import pageStyles from "../../catalog/Catalog.module.css";

export default function CatalogLoadingState() {
  return (
    <main className={pageStyles.page} aria-busy="true">
      <LoadingOverlay />
    </main>
  );
}
