import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.masterchef.global',
  appName: 'Master Chef Global Institute',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#1a2e1a',
      showSpinner: true,
      spinnerColor: '#c4a35a'
    },
    StatusBar: {
      backgroundColor: '#1a2e1a',
      style: 'LIGHT'
    }
  }
};

export default config;
