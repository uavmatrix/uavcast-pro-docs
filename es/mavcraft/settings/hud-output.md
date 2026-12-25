# Salida del HUD

> Usa la salida del HUD de MavCraft GCS para compartir el vídeo con el HUD por RTSP o RTP/UDP, o grábalo. Ejemplos para copiar y pegar para OBS, VLC, ffplay y QGroundControl.

**Salida del HUD** envía el vídeo con el HUD a otros programas de este equipo o de tu red, y puede grabarlo. Para emitir a YouTube u otro servicio de internet, usa [Emitir en directo](https://docs.uavmatrix.com/es/mavcraft/settings/go-live/).

Abre la pestaña **Vídeo** en el borde derecho y abre la sección **Salida del HUD**.

## Iniciarla

![La sección Salida del HUD: Enviar Vídeo + HUD, servidor RTSP activado, puerto 8554, Quién puede ver Este equipo, el enlace rtsp://127.0.0.1:8554/hud con un botón de copiar, RTP/UDP desactivado, Grabar desactivado, tamaño, velocidad de imagen, tasa de bits, estilo del HUD y el botón Iniciar salida del HUD](https://docs.uavmatrix.com/es/img/mavcraft/settings/video-hud-out.webp)

1. Elige qué **Enviar**: **Vídeo + HUD**, **Solo HUD** o **Solo vídeo**.

2. Activa una o más salidas:

   - **Servidor RTSP:** otros programas abren un enlace. Es la opción más fácil.
   - **RTP/UDP:** MavCraft envía el vídeo a una dirección y un puerto.
   - **Grabar:** guarda un archivo en tu carpeta de Vídeos.

3. Haz clic en **Iniciar salida del HUD**.

4. Copia el enlace con el botón que tiene al lado y pégalo en el otro programa.

> **Quién puede ver**
>
> **Este equipo** mantiene el enlace privado para los programas de este equipo. **Otros equipos** también muestra enlaces con las direcciones de red de este equipo. La transmisión no tiene contraseña, así que cualquiera que llegue a este equipo podrá verla.

## Abrirla en otro programa

**OBS Studio**

1. En **Fuentes**, haz clic en **+** y elige **Fuente multimedia**.
2. Desmarca **Archivo local**.
3. Pega el enlace en **Entrada**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Elige **Medio › Abrir flujo de red** y pega el enlace, o inicia VLC desde una terminal con un pequeño retardo:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Activa **RTP/UDP** en MavCraft y pon **Enviar a** en la dirección y el puerto 5600 del otro equipo, por ejemplo `192.168.1.30:5600`. En QGroundControl, abre **Application Settings › Video**, pon **Source** en **UDP h.264 Video Stream** y usa el puerto 5600.

En otro equipo, sustituye `127.0.0.1` por la dirección que muestra MavCraft después de iniciar la salida con **Otros equipos** seleccionado.

## Detalles de RTP/UDP

El flujo es H.264 sobre RTP con el tipo de carga 96. VLC no puede abrirlo solo con la dirección. Haz clic en **Copiar SDP para VLC** mientras MavCraft envía, guarda el texto como `hud.sdp` y abre ese archivo en VLC.

Ejemplo de GStreamer para el lado receptor:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Conviene saber

- **Solo vídeo** reenvía el flujo de la cámara sin volver a codificarlo. Necesita un flujo RTSP o RTP/UDP en la vista principal.
- La **Salida del HUD** y [Emitir en directo](https://docs.uavmatrix.com/es/mavcraft/settings/go-live/) pueden funcionar a la vez.
- Una insignia **OUT** en el vídeo principal indica que la salida está activa.
- Las grabaciones usan el formato y el límite de tamaño de [Vídeo › Almacenamiento local de vídeo](https://docs.uavmatrix.com/es/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/es/mavcraft/settings/hud-output/
