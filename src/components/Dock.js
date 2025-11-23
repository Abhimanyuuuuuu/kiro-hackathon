import React from 'react';
import styles from './Dock.module.css';

const Dock = () => {
  return (
    <div className={styles.dock}>
      <div className={styles.dockContainer}>
        <div className={styles.dockIcon}>
          <span role="img" aria-label="Finder">📁</span>
        </div>
        <div className={styles.dockIcon}>
          <span role="img" aria-label="Safari">🧭</span>
        </div>
        <div className={styles.dockIcon}>
          <span role="img" aria-label="Mail">✉️</span>
        </div>
        <div className={styles.dockIcon}>
          <span role="img" aria-label="TextEdit">📝</span>
        </div>
        <div className={styles.dockIcon}>
          <span role="img" aria-label="iTunes">🎵</span>
        </div>
        <div className={styles.dockIcon}>
          <span role="img" aria-label="System Preferences">⚙️</span>
        </div>
      </div>
    </div>
  );
};

export default Dock;
