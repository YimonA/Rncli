import { NavigationContainer } from '@react-navigation/native';
import { Provider as ReduxProvider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from '../index';
import { store } from '../stores';

function AppProvider() {
  return (
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <NavigationContainer>
          <App />
        </NavigationContainer>
      </ReduxProvider>
    </SafeAreaProvider>
  );
}

export default AppProvider;
