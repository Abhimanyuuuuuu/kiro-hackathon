import React, { useState, useRef, useEffect } from 'react';
import styles from './Window.module.css';

const Window = ({
  id,
  title,
  isFocused,
  onFocus,
  initialX,
  initialY,
  initialWidth,
  initialHeight,
  showTrafficLights = true,
  children
}) => {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [size] = useState({ width: initialWidth, height: initialHeight });
  const dragStartPos = useRef(null);

  const handleWindowClick = (e) => {
    e.stopPropagation();
    onFocus(id);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    dragStartPos.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      windowX: position.x,
      windowY: position.y
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e) => {
    if (!dragStartPos.current) return;

    const deltaX = e.clientX - dragStartPos.current.mouseX;
    const deltaY = e.clientY - dragStartPos.current.mouseY;

    setPosition({
      x: dragStartPos.current.windowX + deltaX,
      y: dragStartPos.current.windowY + deltaY
    });
  };

  const handleMouseUp = () => {
    dragStartPos.current = null;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`${styles.window} ${isFocused ? styles.focused : styles.unfocused}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`
      }}
      onClick={handleWindowClick}
    >
      <div className={styles.titleBar} onMouseDown={handleMouseDown}>
        {showTrafficLights && (
          <div className={styles.trafficLights}>
            <span className={`${styles.trafficLight} ${styles.close}`}></span>
            <span className={`${styles.trafficLight} ${styles.minimize}`}></span>
            <span className={`${styles.trafficLight} ${styles.zoom}`}></span>
          </div>
        )}
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.contentArea}>
        {children}
      </div>
    </div>
  );
};

export default Window;
