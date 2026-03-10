import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hard75.app',
  appName: '75 Hard',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: true
  },
  plugins: {
    CapacitorSQLite: {
      iosDatabaseLocation: 'Library/CapacitorDatabase',
      iosIsEncryption: false,
      iosKeychainPrefix: '75hard',
      androidIsEncryption: false,
    },
    Camera: {
      allowEditing: false,
      resultType: 'uri',
      saveToGallery: true,
    },
  },
};

export default config;
