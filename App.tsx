import { View, Text } from 'react-native'
import React from 'react'
import AppNavigation from './src/AppNavigation'
import { Provider } from 'react-redux'
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from './src/Redux/Store';
import { AlertNotificationRoot } from 'react-native-alert-notification';

export default function App() {
  return (
    <View style={{flex:1}}>
      <AlertNotificationRoot>
        <Provider store={store}>
            <PersistGate persistor={persistor}>
        <AppNavigation />
        </PersistGate>
        </Provider>
      </AlertNotificationRoot>
    </View>
)
}