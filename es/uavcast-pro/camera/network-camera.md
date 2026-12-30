# Cámaras de red (IP)

> Añade a UAVcast-Pro una cámara IP RTSP o un gimbal como SIYI, ViewPro, Hikvision, Dahua o Axis, y envía su video H.264 o H.265 a tus estaciones de control en tierra sin recodificar.

Una cámara de red es una cámara IP o un gimbal que envía su video por Ethernet con RTSP: los gimbals SIYI y ViewPro, las cámaras térmicas y las cámaras de seguridad de Hikvision, Dahua, Axis y otras. UAVcast-Pro toma ese video y lo envía como cualquier otra cámara: a tu lista de estaciones de control en tierra, por el enlace directo, a la vista previa en vivo y al grabador. Puede funcionar sola, con [cambio por RC y stream dual](https://docs.uavmatrix.com/es/uavcast-pro/camera/multi-camera/), y junto a una cámara USB o CSI.

El video H.264 y H.265 se transmite tal cual. El dron no lo decodifica ni lo recodifica, así que añade casi ningún retardo y casi nada de carga de CPU.

Las cámaras de red necesitan UAVcast-Pro v6.6.7 o una versión más nueva.

## Conectar la cámara

Conecta la cámara al puerto Ethernet del dron, o a un switch al que también esté conectado el dron. El dron y la cámara deben tener direcciones IP de la misma subred. Una cámara que viene con una dirección IP fija, como un gimbal SIYI en `192.168.144.25`, necesita que el puerto Ethernet del dron tenga una dirección de ese rango, por ejemplo `192.168.144.20`.

En una placa con NetworkManager (Raspberry Pi OS y la mayoría de los demás sistemas), configúralo una vez por SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

El primer comando lista los nombres de conexión. Usa en los otros dos comandos el nombre que corresponde a `eth0` o `end0`.

> **Solo para un puerto Ethernet que se usa para la cámara**
>
> Estos comandos dan al puerto Ethernet una dirección fija sin puerta de enlace. Si hoy llegas al dron o a internet por ese puerto, perderás esa conexión. Con un módem 4G o Wi-Fi para internet, no cambia nada más.

Comprueba que el dron llega a la cámara con `ping 192.168.144.25`.

## Añadir la cámara

1. Ve a **Cámara → Ajustes de cámara**.
2. Haz clic en la ranura **CAM 1**, o en **Agregar Cámara** para una segunda cámara, y elige **Cámara de red (RTSP)…**.
3. Elige tu cámara en **Modelo de cámara**. Eso rellena **Dirección de la cámara**. En una cámara IP, reemplaza `CAMERA-IP` por la dirección IP de la cámara. Si tu cámara no está en la lista, escribe la dirección RTSP de su manual.
4. Si la cámara pide inicio de sesión, escribe **Nombre de usuario** y **Contraseña**.
5. Selecciona **Probar conexión**. Tras unos segundos verás **La cámara responde** con el formato, el tamaño y los FPS, o qué falla y qué revisar.
6. Selecciona **Añadir cámara**.

![Diálogo de cámara de red con la dirección de la cámara, el nombre de usuario, una contraseña guardada y una prueba de conexión superada que muestra H.264, 1280×720 y 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Una prueba superada muestra lo que envía la cámara. El video H.264 de esta cámara se transmite tal cual.*

La transmisión arranca sola. Cada cámara de red tiene su propia fila debajo de las ranuras de cámara, con su dirección, su estado y lo que envía. **Editar** vuelve a abrir los ajustes.

![Dos cámaras de red, Gimbal y Thermal, ambas En vivo, con su dirección, formato, tamaño y FPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dos cámaras de red en stream dual. El punto verde y En vivo indican que la cámara está enviando.*

### Direcciones de las cámaras

**Modelo de cámara** conoce estas direcciones. Muchas cámaras tienen un stream principal a tamaño completo y un subflujo más pequeño. Por 4G, el subflujo suele ser la mejor opción.

| Cámara | Dirección |
| --- | --- |
| SIYI A8 mini, ZR10 y otras | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (térmica), `/video2` (de día) |
| ViewPro (serie T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (subflujo: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (subflujo: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (subflujo: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Son las direcciones predeterminadas de los fabricantes. Una cámara con ajustes cambiados o con otro firmware puede usar otra: el manual de la cámara o su propia página de ajustes la indica.

## Transmitir tal cual o recodificar

En **Vídeo** eliges qué hace el dron con el video de la cámara:

| Opción | Qué pasa | Úsala cuando |
| --- | --- | --- |
| **Pasar tal cual** (predeterminado) | El video va a las estaciones de control en tierra exactamente como lo envía la cámara. Menor retardo y carga de CPU casi nula. | Casi siempre. Configura el tamaño, los FPS y la tasa de bits en la propia cámara. |
| **Volver a codificar en el dron** | El dron decodifica el video y lo codifica en H.264 con la **Resolución**, el valor de **Seleccionar FPS** y la **Tasa de bits** que elijas en la página Cámara. También puedes voltear o girar la imagen. Usa CPU y añade un poco de retardo. | La tasa de bits de la cámara es demasiado alta para tu enlace y no puedes bajarla en la cámara, o la estación de control en tierra no puede reproducir H.265. |

Mientras una cámara pasa tal cual, sus ajustes de **Resolución**, **Seleccionar FPS** y **Tasa de bits**, así como los de volteo y rotación, se ocultan en la página Cámara, porque el dron no cambia la imagen. Vuelven a aparecer cuando eliges **Volver a codificar en el dron**.

El video se vuelve a codificar siempre en dos casos:

- La cámara envía MJPEG. Entonces el dron lo codifica a H.264. Si la cámara puede enviar H.264 o H.265, elígelo en la cámara para ahorrar CPU.
- Dos cámaras con [cambio por RC](https://docs.uavmatrix.com/es/uavcast-pro/camera/multi-camera/). El cambio necesita una imagen común. En stream dual, cada cámara se transmite tal cual.

### Cámaras H.265

El H.265 se transmite como H.265, así que el receptor debe esperarlo:

- **MavCraft GCS** reproduce H.264 y H.265 en el mismo puerto. No hay que cambiar nada.
- **QGroundControl**: pon **Source** en **UDP h.265 Video Stream** en lugar de **UDP h.264 Video Stream**. Consulta [QGroundControl](https://docs.uavmatrix.com/es/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: haz clic derecho en el HUD, elige **Video → Set GStreamer Source** y pega este pipeline. Consulta [Mission Planner](https://docs.uavmatrix.com/es/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Algunos navegadores no pueden reproducir H.265. La vista previa en vivo se queda en negro y la página Cámara lo indica. Tus estaciones de control en tierra sí reciben el video. Las grabaciones de una cámara H.265 son archivos H.265: reprodúcelos en VLC si tu navegador no puede.

## Más ajustes

| Ajuste | Predeterminado | Valores | Notas |
| --- | --- | --- | --- |
| **Nombre** | Vacío | Texto libre | Se muestra en la ranura de la cámara y en la vista previa, por ejemplo *Gimbal*. |
| **Conexión** | **Automática (UDP, luego TCP)** | Automática, **UDP (menor retardo)**, **TCP (sin paquetes perdidos)** | Cómo recibe el dron el video de la cámara. Elige TCP cuando la imagen se corta entre la cámara y el dron. |
| **Búfer** | **Ninguno (menor retardo)** | Ninguno, 100 ms, 300 ms, 1000 ms | Suaviza una cámara que se entrecorta. Añade ese mismo retardo. |

## Cuando la cámara no responde

El dron espera a una cámara de red en lugar de detenerse. Al arrancar, inicia el stream en cuanto la cámara responde, y cuando una cámara se cae en vuelo, se reconecta sola. En stream dual y con cambio por RC, la otra cámara sigue transmitiendo mientras tanto. La fila de la cámara muestra el motivo:

| Mensaje | Qué revisar |
| --- | --- |
| **Sin respuesta de** la dirección de la cámara | El cable, la alimentación de la cámara y que el dron tenga una dirección de la misma subred que la cámara. Consulta [Conectar la cámara](https://docs.uavmatrix.com/es/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **La cámara rechazó el inicio de sesión** | El nombre de usuario y la contraseña. |
| **La cámara responde, pero no tiene vídeo en esta dirección** | La parte de la dirección después de la dirección IP. Cambia según el modelo de cámara. |
| **La cámara respondió, pero no llegó vídeo a tiempo** | Vuelve a intentarlo. Si sigue pasando, pon **Conexión** en TCP. |
| **La cámara envía un formato de vídeo que no se puede usar** | Pon la cámara en H.264 o H.265 en sus propios ajustes. |
| **La cámara dejó de enviar** | El cable y la alimentación de la cámara. |

## La contraseña

La contraseña de la cámara se guarda solo en el dron. Nunca se devuelve al navegador ni se escribe en los registros, así que después no se puede leer desde la interfaz web. Para cambiarla, abre **Editar** y escribe la nueva. Un campo vacío mantiene la contraseña guardada, y **Quitarla** la borra.

## Límites

- El sonido de una cámara de red no se transmite. Para sonido, añade un micrófono en el dron: consulta [Audio](https://docs.uavmatrix.com/es/uavcast-pro/camera/audio/).
- Las cámaras no se encuentran automáticamente. Tú escribes la dirección o eliges el modelo de cámara.
- Solo cámaras RTSP. Para una cámara que envíe otra cosa, usa un [pipeline personalizado](https://docs.uavmatrix.com/es/uavcast-pro/camera/custom-pipeline/).

## Relacionado

- [Ajustes de cámara](https://docs.uavmatrix.com/es/uavcast-pro/camera/)
- [Dos cámaras: cambio por RC y stream dual](https://docs.uavmatrix.com/es/uavcast-pro/camera/multi-camera/)
- [Grabaciones y revisión de vuelo](https://docs.uavmatrix.com/es/uavcast-pro/camera/recordings/)
- [No hay video en QGroundControl ni en Mission Planner](https://docs.uavmatrix.com/es/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/es/uavcast-pro/camera/network-camera/
