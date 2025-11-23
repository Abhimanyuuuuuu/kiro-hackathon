import React from 'react';
import styles from './Desktop.module.css';

const Desktop = ({ onDesktopClick, children }) => {
  const handleClick = (e) => {
    // Only call onDesktopClick if the click target is the desktop itself
    // This prevents clicks on windows from triggering desktop click
    if (e.target === e.currentTarget) {
      onDesktopClick();
    }
  };

  return (
    <div className={styles.desktop} onClick={handleClick}>
      {children}
    </div>
  );
};

export default Desktop;
