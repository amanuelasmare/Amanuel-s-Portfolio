import styles from './ScrollProgress.module.css';

/**
 * Decorative reading progress. It uses a CSS scroll timeline, so it costs no
 * JavaScript and simply does not render where scroll-driven animation is unsupported.
 */
export default function ScrollProgress() {
  return <div className={styles.progress} aria-hidden="true" />;
}
