import React from 'react';
import styles from './FinderApp.module.css';

function FinderApp() {
  return (
    <div className={styles.finderApp}>
      <div className={styles.sidebar}>
        <div className={styles.sidebarItem}>Desktop</div>
        <div className={styles.sidebarItem}>Documents</div>
        <div className={styles.sidebarItem}>Applications</div>
      </div>
      <div className={styles.mainView}>
        <div className={styles.listItem}>📁 Applications</div>
        <div className={styles.listItem}>📁 Documents</div>
        <div className={styles.listItem}>📁 System</div>
        <div className={styles.listItem}>📁 Library</div>
        <div className={styles.listItem}>📁 Users</div>
      </div>
    </div>
  );
}

export default FinderApp;
