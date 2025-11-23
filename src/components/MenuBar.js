import React, { useState, useEffect } from 'react';
import styles from './MenuBar.module.css';

function MenuBar() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update time every second
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  // Format time as HH:MM AM/PM
  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // Convert 0 to 12
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    
    return `${hours}:${minutesStr} ${ampm}`;
  };

  return (
    <div className={styles.menuBar}>
      <div className={styles.leftSection}>
        <span className={styles.appleLogo}>🍎</span>
        <span className={styles.menuItem}>Finder</span>
        <span className={styles.menuItem}>File</span>
        <span className={styles.menuItem}>Edit</span>
      </div>
      <div className={styles.rightSection}>
        <span className={styles.systemIcon}>🔋</span>
        <span className={styles.systemIcon}>📶</span>
        <span className={styles.clock}>{formatTime(currentTime)}</span>
      </div>
    </div>
  );
}

export default MenuBar;
