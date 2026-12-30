# Vídeo

> Configura el vídeo del dron en MavCraft GCS: busca una cámara o escribe una dirección RTSP, UDP o MJPEG, pon el HUD sobre el vídeo, elige el decodificador y graba en disco.

La pestaña **Vídeo** en el borde derecho configura de dónde llega el vídeo, cómo se muestra y cómo se graba. Para enviar el vídeo a otros espectadores, consulta [Emitir en directo](https://docs.uavmatrix.com/es/mavcraft/settings/go-live/) y [Salida del HUD](https://docs.uavmatrix.com/es/mavcraft/settings/hud-output/).

## Fuente

![La sección Fuente: un campo de dirección con udp://0.0.0.0:5600, un botón Mostrar y otro Detener, y Estado: Vídeo desactivado](https://docs.uavmatrix.com/es/img/mavcraft/settings/video-source.webp)

Escribe o pega la dirección de tu transmisión y haz clic en **Mostrar**. **Estado** te indica lo que está pasando.

Si no conoces la dirección, usa **Buscar fuentes de vídeo** en la sección siguiente.

```text
udp://0.0.0.0:5600                        H.264 o H.265 sobre RTP, enviado al puerto 5600 de este equipo
udp://239.255.0.1:5600                    lo mismo, desde un grupo multidifusión
rtsp://192.168.1.20:8554/main             una cámara o servidor RTSP
rtsp://user:password@192.168.1.20/stream  una cámara RTSP con inicio de sesión
http://192.168.1.20:8080/video            MJPEG en una página web
```

Un dron con UAVcast-Pro en un [enlace directo](https://docs.uavmatrix.com/es/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) no necesita dirección. Su vídeo se inicia solo.

## Fuentes

![La sección Fuentes: Aún no se ha encontrado ningún vídeo, un botón Buscar fuentes de vídeo, un botón Dispositivos de captura USB e Iniciar vídeo automáticamente activado](https://docs.uavmatrix.com/es/img/mavcraft/settings/video-sources.webp)

- **Buscar fuentes de vídeo** busca transmisiones en la red y las muestra en una lista. Haz clic en una para mostrarla, o añádela como otra transmisión.
- **Dispositivos de captura USB** muestra las webcams y los sticks de captura HDMI de este equipo, por ejemplo un receptor de gafas analógicas o digitales.
- **Iniciar vídeo automáticamente** muestra la primera transmisión que encuentra: en UDP 5600 a 5602, por RTSP en el vehículo, o anunciada por la cámara del vehículo.

## Visualización

![La sección Visualización: Superposición del HUD en Completo, Seguir el vehículo activo activado, Máximo de transmisiones a la vez 6, Vista principal en Mapa, Relación de aspecto en Auto y el volumen del sonido del vídeo](https://docs.uavmatrix.com/es/img/mavcraft/settings/video-display.webp)

- **Superposición del HUD:** los instrumentos sobre el vídeo. Elige **Completo**, **Mínimo** o **Desactivado**.
- **Seguir el vehículo activo:** cuando cambias a otro vehículo, el vídeo cambia a su cámara.
- **Máximo de transmisiones a la vez:** cuántas tarjetas de vídeo pueden reproducirse juntas. Bájalo en un equipo lento.
- **Vista principal:** si el mapa o el vídeo ocupa la ventana. Haz doble clic en el pequeño para intercambiarlos.
- **Relación de aspecto:** déjala en **Auto** salvo que la imagen se vea estirada.
- **Volumen del sonido del vídeo:** activa el sonido de un vídeo con el botón del altavoz de ese vídeo.

## Decodificación

![La sección Decodificación: Decodificador de vídeo en Automático, y Modo de baja latencia activado](https://docs.uavmatrix.com/es/img/mavcraft/settings/video-decoding.webp)

- **Decodificador de vídeo:** **Automático** usa la tarjeta gráfica cuando puede, y si no, el software. Elige otro solo si la imagen está rota o se congela.
- **Modo de baja latencia:** omite los fotogramas atrasados para el retardo más corto. Desactívalo para una imagen más fluida, con un poco más de retardo, por ejemplo cuando solo miras o grabas.

## Almacenamiento local de vídeo

![La sección Almacenamiento local de vídeo: Formato del archivo de grabación en MP4, Eliminar automáticamente las grabaciones guardadas desactivado y Uso máximo de almacenamiento en 20 GB](https://docs.uavmatrix.com/es/img/mavcraft/settings/video-storage.webp)

- **Formato del archivo de grabación:** MP4 se reproduce en cualquier sitio y puede verse junto con los registros de vuelo. MKV conserva lo grabado si la app o el equipo se detienen a mitad. Las transmisiones H.265 siempre se guardan como MKV.
- **Eliminar automáticamente las grabaciones guardadas:** cuando está activado, una grabación nueva borra las más antiguas cuando la carpeta supera el **Uso máximo de almacenamiento**.

Inicia una grabación desde el menú contextual del vídeo (clic derecho).

El vídeo está desactivado hasta que lo inicies. La [demo](https://docs.uavmatrix.com/es/mavcraft/connections/#demo) muestra una cámara simulada.

Source: https://docs.uavmatrix.com/es/mavcraft/settings/video/
