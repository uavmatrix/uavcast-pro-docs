# Volar más allá del alcance visual por 4G

> Vuela un dron por 4G/LTE con UAVcast-Pro, un módem celular y tu propia VPN de Tailscale o ZeroTier, con telemetría y video en vivo en QGroundControl o Mission Planner.

Esta guía lleva un dron desde el banco de pruebas hasta un vuelo por la red celular: telemetría y video en vivo en QGroundControl o Mission Planner, siempre que ambos extremos tengan cobertura. Por 4G el dron no tiene una dirección pública a la que tu laptop pueda llegar, así que el dron y la laptop se unen a la misma VPN —tu propia tailnet de Tailscale o red de ZeroTier— y ninguno de los dos lados necesita una IP pública ni reenvío de puertos.

[Fleet Manager](https://docs.uavmatrix.com/es/fleet-manager/) muestra y controla el dron sin VPN; esta guía sirve cuando además quieres una estación de control propia.

**Tiempo:** alrededor de una hora. **Necesitas:**

- Una computadora de a bordo (Raspberry Pi 4 o 5, u otra [placa compatible](https://docs.uavmatrix.com/es/reference/supported-hardware/)) con UAVcast-Pro [instalado](https://docs.uavmatrix.com/es/get-started/installation/) y la [licencia activada](https://docs.uavmatrix.com/es/get-started/license-activation/).
- Un controlador de vuelo MAVLink (ArduPilot o PX4), un cable de datos USB o cableado TELEM.
- Un módem USB 4G/LTE y una SIM de datos. Desactiva primero el PIN de la SIM en un teléfono; te ahorrará problemas.
- Una cámara, si quieres video.
- Una laptop con QGroundControl o Mission Planner, y el [cliente de Tailscale](https://tailscale.com/download) o ZeroTier.
- Tu propia tailnet de Tailscale o red de ZeroTier, con una cuenta con la que puedas registrar dispositivos.

> **Reglas para volar fuera de la línea de visión directa (BVLOS)**
>
> Volar fuera de la línea de visión directa (BVLOS) requiere autorización en la mayoría de los países. UAVcast-Pro te proporciona el enlace; la aprobación operacional, la evaluación de riesgos y los sistemas de seguridad son tu responsabilidad.

## Cómo encaja todo

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

El dron envía MAVLink y video H.264 a la dirección VPN de tu laptop. La VPN hace que la laptop sea accesible por 4G como si ambos estuvieran en la misma red local.

## 1. Conecta el controlador de vuelo

1. Conecta el controlador de vuelo a la computadora de a bordo por USB, o cablea un puerto TELEM (TX→RX, RX→TX, GND→GND) y habilita MAVLink en ese puerto (`SERIALx_PROTOCOL = 2` en ArduPilot, `MAV_x_CONFIG` en PX4).
2. En UAVcast-Pro, abre **Controlador de Vuelo → Conexión**. Elige **USB** o **UART / Serial** en **Tipo de enlace**, y deja **Puerto** y **Tasa de baudios** en **Automático**.
3. Espera a que el estado sea **Conectado** y aparezca un vehículo en **Vehículo**. Si sigue en **Sin heartbeat**, consulta [Sin heartbeat de MAVLink](https://docs.uavmatrix.com/es/troubleshooting/no-mavlink-heartbeat/).

## 2. Configura el módem

1. Conecta el módem y abre **Módem**.
2. Establece **¿Habilitar módem celular?** en **Sí** y elige el **Tipo de módem**: **HiLink** para módems que funcionan como adaptador de red USB (por ejemplo, Huawei E3372h), **Tradicional (PPP)** para el resto.
3. En un módem tradicional, deja **Nombre del Punto de Acceso (Opcional)** vacío. UAVcast-Pro encuentra el APN de tu SIM y lo recuerda.
4. En **Información del Módem**, espera a que aparezcan un operador y una dirección IPv4.
5. Ve a **Redes** y elige **Prioridad Módem (Modo Exterior)**, para que el tráfico salga por el módem incluso cuando haya Wi-Fi cerca.

Detalles: [Módem celular](https://docs.uavmatrix.com/es/uavcast-pro/connectivity/cellular-modem/). Si el módem se conecta pero no carga nada: [Módem conectado, sin internet](https://docs.uavmatrix.com/es/troubleshooting/modem-no-internet/).

## 3. Pon el dron en una VPN

1. En UAVcast-Pro, abre los ajustes de **VPN** y establece **Habilitar VPN** en **Sí**.
2. Elige **Tailscale** o **ZeroTier** e inicia sesión del dron: para Tailscale, usa **Inicio de Sesión Web → Generar URL de inicio de sesión** o una **Clave de Autenticación**; para ZeroTier, ingresa tu **ID de Red** y autoriza el dron en tu controlador de ZeroTier.
3. Espera a que **Información de VPN** muestre **Conectado** con una dirección `100.x.y.z` (Tailscale) o `10.x` (ZeroTier).

Detalles: [Conecta tu dron por 4G con una VPN](https://docs.uavmatrix.com/es/uavcast-pro/connectivity/vpn/) y [Acceso remoto con Tailscale](https://docs.uavmatrix.com/es/guides/remote-access-tailscale/).

## 4. Pon la laptop en la misma VPN

1. Instala el cliente de Tailscale o ZeroTier en la laptop y únete a la misma tailnet o red.
2. Anota la dirección VPN de la laptop: `tailscale ip` (o la aplicación de Tailscale), o la dirección del adaptador de ZeroTier.
3. Prueba: `ping <drone VPN IP>` desde la laptop. Ya puedes abrir la interfaz web del dron en `http://<drone VPN IP>/`.

## 5. Envía telemetría y video a la laptop

1. En UAVcast-Pro, abre **Ground Control Stations** y selecciona **Add Destination**.
2. En **Destination IP or Host**, ingresa la dirección **VPN** de la laptop, no su dirección Wi-Fi.
3. Configura los puertos de telemetría y video. Los predeterminados son `14550` y `5600`. Activa **Telemetry** y **Video**.
4. En la laptop, permite UDP entrante en esos puertos en el firewall (comandos en [Sin video, comprobación 3](https://docs.uavmatrix.com/es/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Inicia la cámara

1. Abre **Cámara → Ajustes de cámara**, establece **¿Habilitar Cámara?** en **Sí** y elige la cámara en **Seleccionar Cámara**.
2. Para LTE, empieza con **Resolución** 1280×720, **Seleccionar FPS** 15–20 y **Tasa de bits:** alrededor de 1000–1500 kbps.
3. Los ajustes se guardan al cambiarlos. Presiona **Iniciar** si la cámara todavía no está en funcionamiento.

## 7. Abre la estación de control en tierra

- **QGroundControl** se conecta sola al UDP 14550. Para el video, establece **Source** en **UDP h.264 Video Stream** en el puerto de video del destino, en los ajustes de video.
- **Mission Planner**: elige **UDP**, presiona **Connect** e introduce el puerto de telemetría del destino. Para el video, configura la fuente de GStreamer como se describe en la página de [Mission Planner](https://docs.uavmatrix.com/es/uavcast-pro/ground-stations/mission-planner/).

## 8. Prueba por 4G antes de volar

1. Apaga el Wi-Fi de la computadora de a bordo, o aleja el dron de ella, para que la única ruta sea el módem.
2. Revisa el panel: **Cellular** conectado, **VPN** conectada, **Ground station** *Sending*, **Video** en ejecución.
3. Observa el enlace durante 10 minutos en tierra, idealmente en el sitio de despegue. Busca congelamientos de video y pérdidas de telemetría.
4. En **Flight Controller → Connection**, revisa **GCS Failsafe Information**. Si muestra **Warning - Failsafe Disabled**, habilita el failsafe de GCS en el controlador de vuelo (ArduPilot: `FS_GCS_ENABL` en Plane, `FS_GCS_ENABLE` en Copter; PX4: `NAV_DLL_ACT`) y elige su acción, para que el dron actúe por sí mismo cuando se caiga el enlace.

> **Graba cada vuelo**
>
> Activa **Grabar automáticamente al armar** en **Cámara → Grabaciones → Ajustes**. Así obtienes el video y un registro de telemetría de cada vuelo para revisarlo más tarde: [Graba vuelos y revísalos](https://docs.uavmatrix.com/es/guides/recording-flight-review/).

> **UAVnet se está retirando**
>
> UAVnet, el controlador ZeroTier alojado de UAVmatrix, se está descontinuando. Si tus drones usan hoy una red de UAVnet, pásalos a tu propia red de Tailscale o ZeroTier como se describe arriba.

## Próximos pasos

- [Transmite a varias estaciones de control en tierra](https://docs.uavmatrix.com/es/guides/multiple-ground-stations/)
- [Añade correcciones RTK desde un caster NTRIP](https://docs.uavmatrix.com/es/guides/rtk-ntrip-caster/)
- ¿Administras varios drones? [Incorpora una flota con Fleet Manager](https://docs.uavmatrix.com/es/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/es/guides/bvlos-4g/
