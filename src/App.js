import React, { useState } from 'react';
import styles from './App.module.css';
import MenuBar from './components/MenuBar';
import Desktop from './components/Desktop';
import Dock from './components/Dock';
import Window from './components/Window';
import FinderApp from './components/FinderApp';

function App() {
  const [focusedWindowId, setFocusedWindowId] = useState(null);

  const handleWindowFocus = (windowId) => {
    setFocusedWindowId(windowId);
  };

  const handleDesktopClick = () => {
    setFocusedWindowId(null);
  };

  // Window configuration array
  const windows = [
    {
      id: 'finder-1',
      title: 'Finder',
      component: FinderApp,
      initialX: 100,
      initialY: 100,
      initialWidth: 600,
      initialHeight: 400,
      showTrafficLights: true
    }
  ];

  return (
    <div className={styles.app}>
      <MenuBar />
      <Desktop onDesktopClick={handleDesktopClick}>
        {windows.map((window) => (
          <Window
            key={window.id}
            id={window.id}
            title={window.title}
            isFocused={focusedWindowId === window.id}
            onFocus={handleWindowFocus}
            initialX={window.initialX}
            initialY={window.initialY}
            initialWidth={window.initialWidth}
            initialHeight={window.initialHeight}
            showTrafficLights={window.showTrafficLights}
          >
            <window.component />
          </Window>
        ))}
      </Desktop>
      <Dock />
    </div>
  );
}

export default App;
