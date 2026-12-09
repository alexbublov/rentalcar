import Icon from "../Icon/Icon";
import styles from "./LoadingOverlay.module.css";

export default function LoadingOverlay() {
  return (
    <div className={styles.loadingOverlay} role="status" aria-live="polite">
      <div className={styles.loadingDialog}>
        <Icon name="catalog-loading-spinner" width={72} height={72} />
        <div className={styles.loadingMessage}>
          <p className={styles.loadingTitle}>Loading cars...</p>
          <p>
            Please wait while we fetch the best
            <br />
            cars for you
          </p>
        </div>
      </div>
    </div>
  );
}
