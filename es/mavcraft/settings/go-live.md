# Emitir en directo

> Dónde encontrar tu clave de transmisión de YouTube, dónde pegarla en MavCraft GCS y cómo emitir en directo con el HUD sobre el vídeo. También Twitch, Facebook, cualquier servidor RTMP y SRT.

**Emitir en directo** envía el vídeo del dron, con el HUD dibujado encima, directamente desde MavCraft a YouTube, Twitch, Facebook, tu propio servidor o un receptor de difusión. No necesitas OBS ni ningún otro programa.

Abre la pestaña **Vídeo** en el borde derecho y abre la sección **Emitir en directo**.

## Emitir a YouTube

Necesitas una cosa de YouTube: tu **clave de transmisión**. Le indica a YouTube a qué canal pertenece el vídeo.

### 1. Copia la clave de transmisión

*Ilustración de YouTube Studio: 1 el botón Create arriba a la derecha con Go live en su menú, 2 Stream en el menú de la izquierda, 3 el campo Stream key con un botón Copy al lado.*

*Ilustración Dónde está la clave de transmisión en YouTube Studio.*

1. En MavCraft, haz clic en **Abrir YouTube Studio** en la sección Emitir en directo, e inicia sesión en tu canal.
2. Haz clic en **Create** arriba a la derecha y luego en **Go live**.
3. Haz clic en **Stream** en el menú de la izquierda. La primera vez, haz clic en **Create stream** y ponle un título.
4. Junto a **Stream key**, haz clic en **Copy**.

No necesitas la URL de transmisión de esa página. MavCraft ya conoce la dirección de YouTube y envía el vídeo cifrado.

> **¿Es la primera vez en este canal?**
>
> YouTube puede tardar **hasta 24 horas** en activar las transmisiones en directo, y el canal debe estar verificado. Hazlo el día antes de necesitarlo. Consulta [Empezar con las transmisiones en directo](https://support.google.com/youtube/answer/2474026) en el centro de ayuda de YouTube.

### 2. Pégala en MavCraft y emite

![La sección Emitir en directo con cinco marcas numeradas: Emitir a con YouTube, el campo Clave de transmisión con puntos, Enviar en Vídeo + HUD, la tasa de bits y el botón naranja Emitir en directo](https://docs.uavmatrix.com/es/img/mavcraft/settings/golive-youtube.webp)

1. Pon **Emitir a** en **YouTube**.
2. Pega la clave en **Clave de transmisión** y pulsa **Enter**. Se guarda en el llavero de este equipo, así que solo lo haces una vez.
3. Elige qué **Enviar**. **Vídeo + HUD** es la opción habitual.
4. Deja el tamaño y la tasa de bits como están para una primera prueba. Consulta [Calidad de imagen](https://docs.uavmatrix.com/es/mavcraft/settings/go-live/#quality).
5. Haz clic en **Emitir en directo**.

### 3. Comprueba que estás en directo

![La parte inferior de la sección Emitir en directo durante la emisión: un botón Detener la transmisión y una línea con un punto rojo, En vivo, 1280×720, 30 fps, 4.1 Mbit/s, codificador GPU, sonido activado](https://docs.uavmatrix.com/es/img/mavcraft/settings/golive-live.webp)

La línea debajo del botón muestra **En vivo** cuando YouTube ha aceptado el vídeo. Tarda unos segundos.

Un chip rojo **LIVE** con el tiempo en emisión permanece en la barra superior en todas las páginas, para que nunca olvides que está activo. Haz clic en él para volver a estos ajustes.

![El chip LIVE con el tiempo en emisión en la barra superior](data:image/webp;base64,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)

YouTube Studio muestra la imagen unos segundos más tarde. Si el inicio automático está desactivado en tu transmisión, pulsa también **Go live** en YouTube Studio.

Haz clic en **Detener la transmisión** en MavCraft cuando termines.

> **Prueba primero en privado**
>
> Pon la transmisión en **Private** o **Unlisted** en YouTube Studio antes de una prueba. Los espectadores ven todo lo que muestra el HUD.

> **Mantén la clave de transmisión en secreto**
>
> Cualquiera que tenga tu clave puede emitir en tu canal. MavCraft nunca muestra una clave guardada, y nunca se escribe en archivos de ajustes ni en registros. Si una clave se ha filtrado, por ejemplo en una captura de pantalla, haz clic en **Reset** junto a ella en YouTube Studio y pega la nueva en MavCraft.

## Twitch, Facebook y otros servidores RTMP

![La sección Emitir en directo con Emitir a en RTMP, una dirección de servidor que empieza por rtmps://live.example.com/app y una clave de transmisión mostrada con puntos](https://docs.uavmatrix.com/es/img/mavcraft/settings/golive-rtmp.webp)

1. Pon **Emitir a** en **RTMP**.
2. Escribe la dirección del **Servidor** de la tabla de abajo.
3. Pega la **Clave de transmisión** y pulsa **Enter**.
4. Haz clic en **Emitir en directo**.

Si te dieron una sola dirección larga con la clave al final, pégala entera en **Servidor**. MavCraft pasa la clave a su propio campo.

| Servicio | Servidor | Dónde encontrar la clave |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | La **Server URL** que aparece junto a la clave | Live Producer › Streaming software |
| Vimeo, Wowza y otros | La dirección RTMP o RTMPS en los ajustes del evento | La misma página |
| Tu propio servidor MediaMTX o nginx-rtmp | `rtmp://192.168.1.10/live` | El nombre que quieras, por ejemplo `drone` |

Elige una dirección que empiece por `rtmps://` cuando el servicio la ofrezca. Así el vídeo viaja cifrado.

## SRT, para un centro de mando o un emisor

SRT vuelve a enviar el vídeo que se pierde, así que aguanta mejor una red mala que RTMP. Úsalo cuando el receptor lo pida.

![La sección Emitir en directo con Emitir a en SRT: servidor 203.0.113.5:9000, ID de transmisión y frase de contraseña mostrados con puntos, y una latencia de 200 ms](https://docs.uavmatrix.com/es/img/mavcraft/settings/golive-srt.webp)

1. Pon **Emitir a** en **SRT**.
2. En **Servidor**, escribe el host y el puerto del receptor, por ejemplo `203.0.113.5:9000`.
3. Rellena el **ID de transmisión** y la **Frase de contraseña** si te los dieron. La frase de contraseña tiene entre 10 y 79 caracteres y cifra la transmisión.
4. Pon la **Latencia**. Usa unas cuatro veces el tiempo de ida y vuelta hasta el receptor, y más en una red mala. 200 ms es un buen punto de partida.
5. Haz clic en **Emitir en directo**.

También puedes pegar una dirección SRT completa en **Servidor**. MavCraft rellena los demás campos a partir de ella:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Para probar con [MediaMTX](https://mediamtx.org/) en tu propia red, usa el servidor `192.168.1.10:8890` y el ID de transmisión `publish:drone`. Después abre `http://192.168.1.10:8888/drone` en un navegador para ver el vídeo.

## Calidad de imagen

| Tu conexión a internet | Tamaño | Velocidad de imagen | Tasa de bits |
| --- | --- | --- | --- |
| 4G débil, unos 3 Mbit/s de subida | 480p | 25 | 1500 kbit/s |
| 4G o 5G normal, 6 Mbit/s de subida o más | 720p | 30 | 4000 kbit/s (el predeterminado) |
| Rápida, 12 Mbit/s de subida o más | 1080p | 30 | 8000 kbit/s |

Son buenos puntos de partida. Tu velocidad de subida debería ser de una vez y media la tasa de bits, porque una conexión nunca es constante. YouTube tiene su propia lista de [tasas de bits recomendadas](https://support.google.com/youtube/answer/2853702).

- **Enviar:** **Vídeo + HUD** dibuja los instrumentos sobre el vídeo. **Solo HUD** envía los instrumentos sin imagen de cámara. **Solo vídeo** reenvía el flujo de la cámara tal cual, lo que apenas usa CPU.
- **HUD:** **Completo** o **Mínimo** para los instrumentos en la transmisión. No cambia tu propia pantalla.
- **Sonido:** envía el sonido del vídeo principal, incluso con tus altavoces apagados. Puedes cambiarlo mientras emites.

Los demás ajustes están bloqueados mientras emites. Detén la transmisión para cambiarlos.

## Si no funciona

| Mensaje | Qué hacer |
| --- | --- |
| **Esperando vídeo** | El vídeo principal aún no se reproduce. Inícialo en [Vídeo › Fuente](https://docs.uavmatrix.com/es/mavcraft/settings/video/#source). |
| **El servidor rechazó la transmisión. Revise la clave de transmisión** | Copia la clave otra vez. Asegúrate de que es la clave de este canal y de que no se ha restablecido. |
| **El servidor sigue cerrando la conexión** | La clave es incorrecta, o las transmisiones en directo aún no están activadas en el canal. |
| **No se encuentra el nombre del servidor** o **No se puede acceder al servidor** | Revisa la dirección del servidor y la conexión a internet de este equipo. Algunas redes de empresa bloquean el puerto 1935 (RTMP). Prueba con una dirección `rtmps://`. |
| **La conexión a internet no da abasto** | Baja primero la **Tasa de bits**, y luego el **Tamaño**. |
| **Este equipo no puede generar la transmisión lo bastante rápido** | Baja el **Tamaño** o la **Velocidad de imagen**, o usa **Solo vídeo**. |
| **El receptor no responde** (SRT) | Revisa la dirección, y que el receptor esté en marcha y escuchando en ese puerto UDP. |
| **Frase de contraseña incorrecta, o solo un lado usa una** (SRT) | Escribe la misma frase de contraseña en los dos lados, o déjala vacía en los dos. |
| **Reconectando** | Se perdió la conexión. MavCraft sigue intentándolo por sí solo. |

Cuando emites la [demo](https://docs.uavmatrix.com/es/mavcraft/connections/#demo), el HUD lleva el sello **DEMO**, para que nadie lo tome por un vuelo real.

Para enviar la imagen a un programa de tu propia red, consulta [Salida del HUD](https://docs.uavmatrix.com/es/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/es/mavcraft/settings/go-live/
