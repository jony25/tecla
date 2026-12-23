import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.tecla.piano',
  appName: 'Tecla',
  webDir: 'dist',
  // Shown behind the page while the bundle loads; same colour as the splash.
  backgroundColor: '#17100F',
  server: {
    // getUserMedia (microphone) only works in a secure context.
    androidScheme: 'https',
  },
  plugins: {
    SystemBars: {
      // Edge to edge: env(safe-area-inset-*) has the real insets on WebView 140+. On older ones
      // Capacitor keeps the page clear of the bars itself and those variables are 0.
      insetsHandling: 'native',
      initialViewportFitValueHint: 'cover',
      // Light icons, for a dark interface. Can be changed at run time with SystemBars.setStyle().
      style: 'DARK',
    },
  },
};

export default config;
