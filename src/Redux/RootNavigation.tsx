import * as React from 'react';
import { NavigationContainerRef } from '@react-navigation/native';

export const navigationRef = React.createRef<NavigationContainerRef<any>>();

// Queue to hold navigation actions until the navigation reference is set
const pendingNavigationActions: Array<() => void> = [];

// Define the types for the navigate function parameters
export function navigate(name: string, params?: object) {
  if (navigationRef.current) {
    navigationRef.current.navigate(name, params);
  } else {
    // Queue the navigation action if the navigation reference is not set yet
    pendingNavigationActions.push(() => navigate(name, params));
  }
}

// Define the type for the setNavigationReference function parameter
export function setNavigationReference(ref: NavigationContainerRef<any> | null) {
  navigationRef.current = ref;
  
  // Execute any pending navigation actions
  while (pendingNavigationActions.length > 0) {
    const action = pendingNavigationActions.shift();
    action && action();
  }
}
export function goBack() {
  if (navigationRef.current?.canGoBack()) {
    navigationRef.current.goBack();
  } else {
    // console.warn('Cannot go back: no previous route.');
  }
}