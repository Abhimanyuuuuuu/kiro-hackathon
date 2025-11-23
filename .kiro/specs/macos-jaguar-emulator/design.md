# Design Document

## Overview

This design document outlines the architecture and implementation approach for a Mac OS X 10.2 "Jaguar" emulator web application. The application will be built as a single-page React application that faithfully recreates the Aqua interface aesthetic and core window management functionality.

The design emphasizes component reusability, clean state management, and CSS Modules for styling isolation. The application will consist of five primary components (Desktop, MenuBar, Dock, Window, FinderApp) orchestrated by a root App component.

## Architecture

### High-Level Component Hierarchy

```
App (Root Component)
├── MenuBar
├── Desktop
│   └── Window (multiple instances)
│       └── FinderApp (or other app components)
└── Dock
```

### State Management Strategy

The application will use React's built-in state management (useState, useRef hooks) with a unidirectional data flow:

1. **App Component**: Manages global state including focused window ID
2. **Window Component**: Manages local state for position (x, y) and size (width, height)
3. **Desktop Component**: Stateless, handles click events for unfocusing windows
4. **MenuBar Component**: Stateless presentation component
5. **Dock Component**: Stateless presentation component
6. **FinderApp Component**: Stateless presentation component

### Event Flow

```mermaid
graph TD
    A[User clicks Desktop] --> B[Desktop onClick handler]
    B --> C[App.setFocusedWindow null]
    C --> D[All Windows receive isFocused=false]
    
    E[User clicks Window] --> F[Window onClick handler]
    F --> G[stopPropagation]
    G --> H[App.setFocusedWindow windowId]
    H --> I[Target Window receives isFocused=true]
    
    J[User mouseDown on TitleBar] --> K[Window starts drag]
    K --> L[Attach mousemove listener]
    L --> M[Update Window position state]
    M --> N[Re-render at new coordinates]
    
    O[User mouseUp] --> P[Remove mousemove listener]
    P --> Q[Window stops at final position]
```

## Components and Interfaces

### 1. App Component

**File**: `src/App.js`

**Purpose**: Root component that manages global application state and renders the main layout.

**State**:
```javascript
{
  focusedWindowId: string | null  // ID of currently focused window
}
```

**Props**: None (root component)

**Methods**:
- `handleWindowFocus(windowId)`: Updates focusedWindowId state
- `handleDesktopClick()`: Clears focusedWindowId (unfocus all windows)

**Rendering Logic**:
- Renders MenuBar at the top
- Renders Desktop with Window instances as children
- Renders Dock at the bottom
- Passes focus handlers and focusedWindowId to child components

---

### 2. Desktop Component

**File**: `src/components/Desktop.js`
**Styles**: `src/components/Desktop.module.css`

**Purpose**: Serves as the main workspace background and container for windows.

**Props**:
```javascript
{
  onDesktopClick: function,  // Handler for unfocusing windows
  children: ReactNode        // Window components
}
```

**Styling Requirements**:
- Full viewport height (minus MenuBar)
- Static background (blue gradient or star field pattern)
- Position: relative (for absolute-positioned windows)
- Overflow: hidden

**Event Handling**:
- onClick: Calls onDesktopClick when background is clicked (not windows)

---

### 3. MenuBar Component

**File**: `src/components/MenuBar.js`
**Styles**: `src/components/MenuBar.module.css`

**Purpose**: Displays the persistent top menu bar with system menus and status items.

**Props**: None (static content)

**Structure**:
```
<div className="menuBar">
  <div className="leftSection">
    <span className="appleLogo">🍎</span>
    <span className="menuItem">Finder</span>
    <span className="menuItem">File</span>
    <span className="menuItem">Edit</span>
  </div>
  <div className="rightSection">
    <span className="systemIcon">🔋</span>
    <span className="systemIcon">📶</span>
    <span className="clock">{currentTime}</span>
  </div>
</div>
```

**Styling Requirements**:
- Position: fixed, top: 0, width: 100%
- Height: 24px
- Background: rgba(0, 0, 0, 0.7) with backdrop-filter: blur(8px)
- Color: white
- Z-index: 1000 (always on top)
- Flexbox layout for left/right sections

**State** (for clock):
- Uses useState and useEffect to update time every second

---

### 4. Dock Component

**File**: `src/components/Dock.js`
**Styles**: `src/components/Dock.module.css`

**Purpose**: Application launcher bar with icon hover effects.

**Props**: None (hardcoded icons initially)

**Structure**:
```
<div className="dock">
  <div className="dockContainer">
    <div className="dockIcon">Finder</div>
    <div className="dockIcon">Safari</div>
    <div className="dockIcon">Mail</div>
    <div className="dockIcon">TextEdit</div>
    <div className="dockIcon">iTunes</div>
    <div className="dockIcon">System Prefs</div>
  </div>
</div>
```

**Styling Requirements**:
- Position: fixed, bottom: 10px
- Centered horizontally (left: 50%, transform: translateX(-50%))
- Background: rgba(255, 255, 255, 0.2) with border-radius: 20px
- Padding: 10px
- Backdrop-filter: blur(10px)
- Box-shadow for depth

**Icon Styling**:
- Width/Height: 64px
- Transition: transform 0.2s ease
- Hover: transform: scale(1.3)
- Display: inline-block with margin

---

### 5. Window Component

**File**: `src/components/Window.js`
**Styles**: `src/components/Window.module.css`

**Purpose**: Reusable draggable window container for applications.

**Props**:
```javascript
{
  id: string,                    // Unique window identifier
  title: string,                 // Window title text
  isFocused: boolean,            // Whether window is currently focused
  onFocus: function,             // Callback when window is clicked
  initialX: number,              // Starting X position
  initialY: number,              // Starting Y position
  initialWidth: number,          // Starting width
  initialHeight: number,         // Starting height
  showTrafficLights: boolean,    // Whether to show close/min/max buttons
  children: ReactNode            // Application content
}
```

**State**:
```javascript
{
  position: { x: number, y: number },
  size: { width: number, height: number },
  isDragging: boolean
}
```

**Refs**:
- `dragStartPos`: useRef to store initial mouse position when drag starts

**Methods**:
- `handleMouseDown(e)`: Initiates drag operation
- `handleMouseMove(e)`: Updates position during drag
- `handleMouseUp()`: Ends drag operation
- `handleWindowClick(e)`: Stops propagation and calls onFocus

**Structure**:
```
<div className="window" style={{left: x, top: y, width, height}}>
  <div className="titleBar" onMouseDown={handleMouseDown}>
    <div className="trafficLights">
      <span className="close"></span>
      <span className="minimize"></span>
      <span className="zoom"></span>
    </div>
    <span className="title">{title}</span>
  </div>
  <div className="contentArea">
    {children}
  </div>
</div>
```

**Styling Requirements**:
- Position: absolute
- Border-radius: 8px
- Box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3)
- Background: white

**Title Bar Styling**:
- Height: 24px
- Background (focused): linear-gradient(180deg, #c5d5e8 0%, #8aa8c8 100%)
- Background (unfocused): linear-gradient(180deg, #e8e8e8 0%, #c8c8c8 100%)
- Border-radius: 8px 8px 0 0
- Cursor: move (for dragging)
- User-select: none (prevent text selection)

**Traffic Lights Styling**:
- Display: flex, gap: 8px
- Position: absolute, left: 8px
- Each button: 12px diameter circle
- Colors: #ff5f57 (close), #ffbd2e (minimize), #28ca42 (zoom)
- Box-shadow for depth

**Content Area Styling**:
- Padding: 16px
- Overflow: auto
- Custom scrollbar styling (webkit-scrollbar)

**Drag Implementation**:
1. onMouseDown on titleBar: Store initial mouse position and window position
2. Attach document-level mousemove listener
3. On mousemove: Calculate delta and update window position state
4. onMouseUp: Remove mousemove listener

---

### 6. FinderApp Component

**File**: `src/components/FinderApp.js`
**Styles**: `src/components/FinderApp.module.css`

**Purpose**: Mock file browser demonstrating Window component usage.

**Props**: None (hardcoded content)

**Structure**:
```
<div className="finderApp">
  <div className="sidebar">
    <div className="sidebarItem">Desktop</div>
    <div className="sidebarItem">Documents</div>
    <div className="sidebarItem">Applications</div>
  </div>
  <div className="mainView">
    <div className="listItem">📁 Applications</div>
    <div className="listItem">📁 Documents</div>
    <div className="listItem">📁 System</div>
    <div className="listItem">📁 Library</div>
    <div className="listItem">📁 Users</div>
  </div>
</div>
```

**Styling Requirements**:
- Display: flex (sidebar + main view)
- Sidebar: 150px width, light gray background
- Main view: flex: 1, white background
- List items: padding, hover effect

---

## Data Models

### Window Instance Data

```javascript
{
  id: "window-1",              // Unique identifier
  title: "Finder",             // Display title
  component: FinderApp,        // React component to render
  initialPosition: {x: 100, y: 100},
  initialSize: {width: 600, height: 400}
}
```

The App component will maintain an array of window configurations and render Window components accordingly.

---

## Error Handling

### Drag Operation Edge Cases

1. **Window dragged off-screen**: No constraints initially; future enhancement could add boundary checking
2. **Rapid mouse movements**: Use requestAnimationFrame for smooth updates if performance issues arise
3. **Mouse released outside window**: Document-level mouseup listener ensures drag ends properly

### Browser Compatibility

1. **backdrop-filter not supported**: Fallback to solid background colors
2. **CSS custom properties**: Use PostCSS or fallback values
3. **Touch devices**: Initial implementation mouse-only; touch support is future enhancement

### State Management

1. **Invalid window ID**: Check if focusedWindowId exists before operations
2. **Null/undefined props**: Use default props and prop-types validation
3. **Memory leaks**: Ensure event listeners are cleaned up in useEffect cleanup functions

---

## Testing Strategy

### Unit Testing

**Tools**: Jest + React Testing Library

**Component Tests**:
1. **Desktop**: Verify onClick handler is called when background clicked
2. **MenuBar**: Verify all menu items render correctly
3. **Dock**: Verify correct number of icons render
4. **Window**: 
   - Test drag functionality with simulated mouse events
   - Test focus state changes visual styling
   - Test traffic lights render when showTrafficLights=true
5. **FinderApp**: Verify directory list renders

### Integration Testing

**Scenarios**:
1. Click window → verify App state updates → verify Window receives isFocused=true
2. Click desktop → verify all windows become unfocused
3. Drag window → verify position updates correctly
4. Multiple windows → verify only one can be focused at a time

### Visual Regression Testing

**Tools**: Storybook + Chromatic (optional)

**Stories**:
1. Desktop with no windows
2. Desktop with single focused window
3. Desktop with multiple windows (one focused)
4. MenuBar in isolation
5. Dock with hover states
6. Window (focused vs unfocused)
7. FinderApp content

### Manual Testing Checklist

- [ ] Aqua aesthetic matches reference images
- [ ] Gradients render smoothly
- [ ] Window dragging feels responsive
- [ ] Focus states are visually clear
- [ ] Dock hover effect works smoothly
- [ ] MenuBar clock updates every second
- [ ] No console errors or warnings
- [ ] Works in Chrome, Firefox, Safari

---

## CSS Architecture

### CSS Modules Structure

Each component will have a corresponding `.module.css` file:

```
src/
├── components/
│   ├── Desktop.js
│   ├── Desktop.module.css
│   ├── MenuBar.js
│   ├── MenuBar.module.css
│   ├── Dock.js
│   ├── Dock.module.css
│   ├── Window.js
│   ├── Window.module.css
│   ├── FinderApp.js
│   └── FinderApp.module.css
├── App.js
├── App.module.css
└── index.js
```

### Global Styles

**File**: `src/index.css`

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Lucida Grande', 'Helvetica Neue', Arial, sans-serif;
  font-size: 13px;
  overflow: hidden;
}

#root {
  width: 100vw;
  height: 100vh;
}
```

### Aqua Color Palette

```css
/* Primary Blues */
--aqua-blue-light: #c5d5e8;
--aqua-blue-mid: #8aa8c8;
--aqua-blue-dark: #5a7fa8;

/* Grays */
--aqua-gray-light: #e8e8e8;
--aqua-gray-mid: #c8c8c8;
--aqua-gray-dark: #888888;

/* Traffic Lights */
--traffic-red: #ff5f57;
--traffic-yellow: #ffbd2e;
--traffic-green: #28ca42;

/* Translucency */
--translucent-dark: rgba(0, 0, 0, 0.7);
--translucent-light: rgba(255, 255, 255, 0.2);
```

### Custom Scrollbar Styling

```css
.contentArea::-webkit-scrollbar {
  width: 15px;
}

.contentArea::-webkit-scrollbar-track {
  background: #f0f0f0;
  border-radius: 10px;
}

.contentArea::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #8aa8c8 0%, #5a7fa8 100%);
  border-radius: 10px;
  border: 2px solid #f0f0f0;
}

.contentArea::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #7a98b8 0%, #4a6f98 100%);
}
```

---

## Implementation Notes

### Performance Considerations

1. **Window Dragging**: Use CSS transforms instead of left/top for better performance (future optimization)
2. **Re-renders**: Use React.memo for MenuBar and Dock (static components)
3. **Event Listeners**: Clean up document-level listeners in useEffect cleanup

### Accessibility

1. **Keyboard Navigation**: Future enhancement - add tab navigation and keyboard shortcuts
2. **ARIA Labels**: Add aria-label to traffic light buttons
3. **Focus Indicators**: Ensure keyboard focus is visible (outline)

### Future Enhancements

1. **Window Resizing**: Add resize handles to window corners
2. **Window Minimize**: Implement minimize animation to Dock
3. **Window Close**: Remove window from App state
4. **Multiple Apps**: Add more application components (TextEdit, Safari, etc.)
5. **Dock Magnification**: Implement parabolic zoom effect with JavaScript
6. **Menu Interactions**: Make MenuBar items clickable with dropdown menus
7. **Context Menus**: Right-click menus on desktop and windows
8. **Window Stacking**: Z-index management for overlapping windows
