# TeclaMidi: MIDI nativo en Android (el WebView no tiene Web MIDI)

`const TeclaMidi = registerPlugin<TeclaMidiPlugin>('TeclaMidi')` (de `@capacitor/core`; solo existe si `Capacitor.isNativePlatform()`)

- `listDevices(): Promise<{ devices: string[] }>`: nombres de los instrumentos conectados ahora mismo. No abre nada.
- `start(): Promise<{ devices: string[] }>`: abre todos los que emiten MIDI y vigila conexiones nuevas. Se puede llamar varias veces.
- `stop(): Promise<void>`: cierra todo; antes envía `off` de las notas que sigan pulsadas.
- `addListener('midi', (e: { type: 'on' | 'off'; note: number; velocity: number }) => void)`: `note` 0-127 (60 = do central), `velocity` 0-1 (0 en `off`).
- `addListener('devices', (e: { devices: string[] }) => void)`: lista completa cada vez que se conecta o desconecta algo.
- Registra los listeners antes de `start()`. Al desenchufar o pasar la app a segundo plano llega `off` de todo lo pulsado.
- Bluetooth: solo aparecen los pianos BLE-MIDI que otra app (p. ej. «MIDI BLE Connect») ya haya conectado al móvil. Por USB es automático.
