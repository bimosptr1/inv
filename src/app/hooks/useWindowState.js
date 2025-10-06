'use client'
import { useState, useCallback } from 'react';

export function useWindowState(initialState = true) {
  const [isFirstScreen, setIsFirstScreen] = useState(initialState);
  
  const showFirstScreen = useCallback(() => {
    console.log('Switching to first screen'); // Debug log
    setIsFirstScreen(true);
  }, []);
  
  const showMainContent = useCallback(() => {
    console.log('Switching to main content'); // Debug log
    setIsFirstScreen(false);
  }, []);
  
  // Debug: log current state
  console.log('Current state:', isFirstScreen);
  
  return { isFirstScreen, showFirstScreen, showMainContent };
}