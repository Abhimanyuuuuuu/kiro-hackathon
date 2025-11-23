import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Mac OS X Jaguar Emulator - Verification Tests', () => {
  
  test('renders MenuBar with Apple logo and menu items', () => {
    render(<App />);
    expect(screen.getByText('🍎')).toBeInTheDocument();
    expect(screen.getByText('Finder')).toBeInTheDocument();
    expect(screen.getByText('File')).toBeInTheDocument();
    expect(screen.getByText('Edit')).toBeInTheDocument();
  });

  test('renders Dock with 6 application icons', () => {
    const { container } = render(<App />);
    const dockIcons = container.querySelectorAll('[class*="dockIcon"]');
    expect(dockIcons.length).toBe(6);
  });

  test('renders Finder window with correct title', () => {
    render(<App />);
    expect(screen.getByText('Finder')).toBeInTheDocument();
  });

  test('renders FinderApp with directory list', () => {
    render(<App />);
    expect(screen.getByText('Desktop')).toBeInTheDocument();
    expect(screen.getByText('Documents')).toBeInTheDocument();
    expect(screen.getByText('Applications')).toBeInTheDocument();
    expect(screen.getByText('📁 System')).toBeInTheDocument();
    expect(screen.getByText('📁 Library')).toBeInTheDocument();
    expect(screen.getByText('📁 Users')).toBeInTheDocument();
  });

  test('window focus changes when clicking window', () => {
    const { container } = render(<App />);
    const window = container.querySelector('[class*="window"]');
    
    // Initially window should be unfocused
    expect(window).toHaveClass('unfocused');
    
    // Click on window
    fireEvent.click(window);
    
    // Window should now be focused
    expect(window).toHaveClass('focused');
  });

  test('window unfocuses when clicking desktop', () => {
    const { container } = render(<App />);
    const window = container.querySelector('[class*="window"]');
    const desktop = container.querySelector('[class*="desktop"]');
    
    // Focus window first
    fireEvent.click(window);
    expect(window).toHaveClass('focused');
    
    // Click desktop
    fireEvent.click(desktop);
    
    // Window should be unfocused
    expect(window).toHaveClass('unfocused');
  });

  test('window has traffic lights', () => {
    const { container } = render(<App />);
    const trafficLights = container.querySelectorAll('[class*="trafficLight"]');
    expect(trafficLights.length).toBe(3);
  });

  test('MenuBar clock displays time', () => {
    const { container } = render(<App />);
    const clock = container.querySelector('[class*="clock"]');
    expect(clock).toBeInTheDocument();
    expect(clock.textContent).toMatch(/\d{1,2}:\d{2} (AM|PM)/);
  });

  test('Desktop has correct styling', () => {
    const { container } = render(<App />);
    const desktop = container.querySelector('[class*="desktop"]');
    expect(desktop).toBeInTheDocument();
    const styles = window.getComputedStyle(desktop);
    expect(styles.position).toBe('relative');
  });

  test('Window is draggable', () => {
    const { container } = render(<App />);
    const titleBar = container.querySelector('[class*="titleBar"]');
    const window = container.querySelector('[class*="window"]');
    
    // Get initial position
    const initialLeft = window.style.left;
    
    // Simulate drag
    fireEvent.mouseDown(titleBar, { clientX: 100, clientY: 100 });
    fireEvent.mouseMove(document, { clientX: 200, clientY: 200 });
    fireEvent.mouseUp(document);
    
    // Position should have changed
    expect(window.style.left).not.toBe(initialLeft);
  });
});
