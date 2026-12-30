# Registro de cambios

> Qué cambió en cada versión de UAVcast-Pro v6, desde la reescritura en Rust de la v6.0.0 hasta la grabación, la revisión de vuelo, el audio, RTK por NTRIP y Fleet Manager.

Todas las versiones de UAVcast-Pro v6, de la más reciente a la más antigua. Actualiza desde **Aplicación → Actualizar Aplicación**, o vuelve a ejecutar el instalador.

## v6.6.7 (30 dic 2026)

**Novedades**

- **Cámaras de red (IP)**: una cámara IP o de cardán que envía RTSP, en el puerto Ethernet del dron o detrás de un switch, ahora se puede agregar como cualquier otra cámara. En **Cámara → Ajustes de cámara**, las dos posiciones de cámara ofrecen **Cámara de red (RTSP)…**. El diálogo completa la dirección para las cámaras SIYI, ViewPro, Hikvision, Dahua, Axis y otras, y **Probar conexión** muestra lo que envía la cámara, o qué falla y qué revisar. Una cámara de red usa tu lista de estaciones en tierra, el enlace directo, la vista previa en vivo, la grabación, la transmisión doble y el cambio entre dos cámaras con el interruptor del mando RC, y funciona junto con una cámara USB o CSI. El vídeo H.264 y H.265 se pasa tal cual, sin codificarlo en el dron. Los ajustes de imagen que no aplican se ocultan, y **Volver a codificar en el dron** los vuelve a mostrar. El dron espera a la cámara al arrancar y se reconecta solo, y la página Cámara muestra el estado de cada cámara de red y por qué no envía. La contraseña de la cámara se queda en el dron y no se vuelve a mostrar. El sonido de una cámara de red todavía no se pasa. Consulta [Cámaras de red (IP)](https://docs.uavmatrix.com/es/uavcast-pro/camera/network-camera/).

**Mejoras**

- **Página Gestión de flota**: la página se rehízo alrededor de una sola tarea, conectar el dron con Fleet Manager. El código sigue disponible tras recargar la página, indica cuándo caducó y abre Fleet Manager con el código ya escrito. **Conectado** ahora significa que Fleet Manager recibe de verdad al dron, y no solo que el dron está emparejado. Consulta [Emparejamiento de Fleet Management](https://docs.uavmatrix.com/es/uavcast-pro/fleet-pairing/).

**Correcciones**

- Tras un corte de internet, el dron podía dejar de enviar datos a Fleet Manager hasta que se reiniciara. Ahora vuelve a enviarlos solo cuando regresa internet.

## v6.6.6 (25 dic 2026)

**Novedades**

- **36 idiomas**: UAVcast-Pro está ahora disponible en 36 idiomas en lugar de 10. Los nuevos son alemán, árabe, búlgaro, checo, coreano, croata, danés, eslovaco, filipino, finés, francés, griego, hebreo, hindi, húngaro, indonesio, japonés, lituano, malayo, noruego, rumano, serbio, sueco, tailandés, ucraniano y vietnamita. También se han traducido los textos que seguían en inglés en los demás idiomas, como los de la página Gestión de flota. Las fechas y los números siguen el idioma elegido, y el árabe y el hebreo se muestran de derecha a izquierda. Algunos mensajes que envía el propio dron, por ejemplo por qué falló el enlace con la controladora de vuelo, siguen en inglés.
- **Nuevo menú de idiomas**: la página de inicio de sesión, el menú de usuario y la página Aplicación comparten ahora un mismo menú, con una bandera junto a cada idioma y un campo de búsqueda. Se conserva el idioma que ya habías elegido.

**Mejoras**

- Los textos largos ya no dejan botones y campos fuera de la vista en las páginas de cámara, controladora de vuelo, NTRIP, gestión de flota, estaciones de tierra y mapa de vuelo. En el móvil ya se puede llegar a las herramientas del mapa de vuelo que quedaban fuera de la pantalla.
- La página Aplicación solo ofrece una actualización cuando es más reciente que la versión instalada. A un dron con una beta ya no se le ofrece como actualización una versión estable más antigua.

**Correcciones**

- **Un micrófono perdido solo silencia su propia cámara**: en doble cámara, desconectar una cámara dejaba sin sonido a las dos e interrumpía la imagen de la otra, y el sonido no volvía hasta el siguiente reinicio. Ahora la otra cámara conserva la imagen y el sonido, y el micrófono perdido vuelve solo cuando se conecta de nuevo. La página Cámara muestra el error de audio solo en la cámara que perdió su micrófono.
- Cuando el dron no podía conectar con el servidor de actualizaciones, la página Aplicación decía que tenías la versión más reciente. Ahora dice **No se pueden buscar actualizaciones**, con un botón **Reintentar**.

## v6.6.5 (22 dic 2026)

**Novedades**

- **Sonido AAC**: la sección Audio de la página Cámara tiene un nuevo ajuste **Formato**, **Opus** (por defecto) o **AAC**, para la cámara 1 y la cámara 2. Elige AAC cuando un servidor de streaming o un reproductor no admita Opus. Un servidor RTMP puede recibir entonces la imagen y el sonido RTSP del dron sin volver a codificarlos. AAC también se usa en las grabaciones y en el sonido enviado a las estaciones de tierra, y añade un poco más de retardo que Opus. La vista previa en vivo tiene sonido con ambos formatos. MavCraft debe estar actualizado para reproducir AAC. Consulta [Elegir Opus o AAC](https://docs.uavmatrix.com/es/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 dic 2026)

**Novedades**

- **Sonido de la cámara por el enlace directo**: cuando el audio de una cámara está activado y **Direct link** también, MavCraft recibe ahora el sonido, incluso con **Send audio to ground stations** desactivado. MavCraft lo reproduce cuando activas el sonido de ese vídeo. Solo las estaciones de tierra que aprobaste para vídeo reciben el sonido.
- **Audio para la cámara 2**: en doble cámara, la sección Audio tiene ahora **Audio with camera 1** y **Audio with camera 2**. La cámara 2 puede usar su propio micrófono, cualquier otro dispositivo de captura, el tono de prueba o **Same audio as camera 1**. Su sonido se oye en la vista previa de la cámara 2 y va a cada estación de tierra al puerto de vídeo de la cámara 2 + 2 (5603 por defecto). Cada vista previa muestra su propio nivel de audio.
- **Volteo y rotación para las dos cámaras** en modo conmutador (dos cámaras, se envía una cada vez): la página Camera muestra los ajustes de ambas cámaras, con una etiqueta **LIVE** en la que se está enviando, así que la cámara 2 se puede voltear sin cambiar antes a ella.
- **Todas las páginas en tu idioma**: unos 530 textos por idioma seguían en inglés (cámara, panel, controladora de vuelo, estaciones de tierra, VPN, página Application e inicio de sesión). Ahora están traducidos a los diez idiomas, igual que los nombres, descripciones y diálogos de confirmación de los modos de vuelo en el mapa de vuelo. Tras una actualización, el navegador carga las nuevas traducciones de inmediato.

**Mejoras**

- **Las actualizaciones ya no congelan la página**: la pantalla de actualización se quedaba en "Stopping UAVcast services..." (14 %) hasta que terminaba la instalación, y una instalación fallida dejaba caídos la página web y el enlace con la controladora de vuelo. Ahora todo sigue funcionando mientras se instala la actualización, y cada servicio se reinicia una vez con la nueva versión al final, así que la telemetría y el vídeo solo se detienen unos segundos. El progreso se pone al día si la página se perdió una parte.
- **Sin cámara conectada**: el servicio de cámara ahora espera a que haya una cámara en lugar de reiniciarse cada 10 segundos, así que la página Camera y el panel ya no alternan entre **LIVE** y detenido. La página Camera dice **Waiting for a camera**, el panel muestra **No camera found** y la transmisión empieza sola al conectar una cámara.
- **Panel**: ya no aparece un falso **Link stopped** con **1 problem** en los primeros segundos al abrirlo con la controladora conectada. El tiempo encendido se muestra en tu idioma, como "1 h 44 min" en lugar de "0 days 1 hours 44 minutes". El nombre de la CPU ya no repite el fabricante ("Intel Intel(R) …").
- **Modos de vuelo**: ArduPlane muestra ahora **Manual** y **Training**, ArduSub muestra **Manual**, y los decacópteros tienen lista de modos.
- **Redes**: cuando **Interfaces for streaming** está vacía, la página explica por qué: NetworkManager no controla ninguna interfaz en esta placa, así que el vídeo y la telemetría usan la ruta por defecto del sistema.
- Los **Action Logs** de la página Flight Controller ya no se llenan de mensajes del archivo de misión cada vez que se abre el mapa de vuelo.
- El instalador ya no se detiene en el primer paso en sistemas sin el comando `ping`.

**Correcciones**

- ArduPilot mostraba "No ap_message for mavlink id (252)" en cada conexión, y el mensaje llegaba a todas las estaciones de tierra. UAVcast-Pro ya no pide flujos que ArduPilot no tiene.
- **RTL** en un submarino siempre se rechazaba; ahora cambia al modo Surface. **Loiter Unl** en un rover siempre se rechazaba; ahora cambia al modo Loiter.
- HDOP y VDOP se mostraban 100 veces más grandes (por ejemplo 121.00 en lugar de 1.21), y la tarjeta del mapa daba el HDOP en metros.
- La altitud y la velocidad de ascenso en tierra podían mostrar "-0.0".
- En aviones, el recuadro de velocidad del HUD no estaba en la línea central y "GS" se dibujaba encima de la escala.
- La comprobación de conexión con la controladora mostraba el nombre del puerto dos veces, por ejemplo "Hardware UART (ttyS0) (ttyS0)".
- El enlace de **dispositivos compatibles** de la página Modem no hacía nada, y los campos PPP estaban apretados.

## v6.6.3 (17 dic 2026)

**Mejoras**

- **El modo de doble cámara sigue funcionando si una cámara se cae**: con dos cámaras USB, desconectar una (o un conector flojo que se suelta en vuelo) detenía las dos, y la primera solo volvía tras quitar la segunda a mano. Ahora solo se detiene la cámara perdida. La otra sigue enviando vídeo a todas las estaciones de tierra y a su vista previa, y el audio no se corta. La cámara perdida vuelve sola al conectarla de nuevo, también si aparece como otro dispositivo `/dev/video`. Una cámara que falta o no se puede abrir al arrancar ya no impide que arranque la otra.
- **Lista de cámaras al día**: la lista de cámaras de la página Camera se actualiza al abrir un menú de cámara y cada 15 segundos, así que una cámara conectada más tarde aparece en **Add camera**.
- **Volteo para cámaras USB**: **Horizontal Flip** y **Vertical Flip** están ahora en la página Camera (y en los ajustes de doble cámara) también para cámaras USB, no solo para cámaras de Raspberry Pi. Si la imagen sale en espejo y el texto se lee al revés, activa **Horizontal Flip**.
- **Rotación más clara**: los botones de **Rotation** indican ahora cómo está montada la cámara, vista desde detrás: **Upright**, **Turned right**, **Upside down** o **Turned left**, con un pequeño dibujo. El vídeo se vuelve a poner derecho.

**Correcciones**

- Con el procesado de vídeo por hardware (GPU), la rotación se perdía si también había un volteo activo, así que 180° más **Horizontal Flip** daba solo el volteo. Ahora se aplican las dos cosas, igual que con el procesado por software.

## v6.6.2 (14 dic 2026)

**Correcciones**

- **Vista previa en Raspberry Pi**: la vista previa de la página Camera en Raspberry Pi y otras placas arm64 mostraba "could not load reader.js" y no reproducía nada. Vuelve a funcionar, y la vista previa ahora reintenta por sí sola si el reproductor no carga al principio, también en una ventana que había guardado en caché el error anterior.
- **Vídeo fluido desde cámaras USB con Frame rate en Auto**: Auto podía elegir un modo sin comprimir que la cámara solo ofrece a 5 fps (habitual a 1080p por USB 2.0), así que el vídeo iba a saltos y se congelaba varios segundos tras cualquier paquete perdido. Ahora Auto usa MJPEG con el mismo tamaño, a la mejor tasa hasta 30 fps, y envía un fotograma clave cada segundo para que la imagen se recupere rápido.
- **Diagnóstico en vivo** en la página Camera muestra la tasa de bits real y el estado de envío de cada estación de tierra. Antes, las estaciones podían mostrar unos 1 kbit/s y **Not sending** mientras el vídeo sí salía.

## v6.6.1 (13 dic 2026)

**Novedades**

- **Actualizaciones firmadas**: cada actualización de UAVcast-Pro está ahora firmada por UAVmatrix, y el dron comprueba la firma antes de borrar o descomprimir nada. Una actualización que no pasa la comprobación, o que se hizo para otro canal, tipo de placa o versión, se rechaza, y el dron sigue con la versión que tiene. El comando de instalación también comprueba la firma.

**Mejoras**

- Cuando una actualización falla, la página Application ahora dice por qué: falló la descarga, el paquete no pasó la comprobación de firma o la instalación se detuvo a medias.

## v6.6.0 (11 dic 2026)

**Novedades**

- **Direct link**: vuela con MavCraft por 4G/5G desde cualquier lugar, sin configurar ninguna VPN. Actívalo en **Control en Tierra → Direct link**, pega el **Connect ID** del dron en MavCraft y luego aprueba la estación de tierra escribiendo el código de seis dígitos que muestra. El enlace va cifrado de extremo a extremo (con intercambio de claves poscuántico) y va de punto a punto; el servidor de UAVmatrix solo presenta los dos extremos y retransmite el tráfico cuando una ruta directa está bloqueada. Activarlo requiere una cuenta de administrador, y el enlace permanece apagado en un dron que no tenga una.
- **Control en Tierra** rediseñado: destinos IP en una sola tabla con un interruptor de encendido y apagado en cada fila, y un panel lateral para añadir o editar uno con preajustes para Mission Planner, QGroundControl y MavCraft. **¿Cuál necesito?** abre un diagrama animado que explica los destinos IP y Direct link.
- **Tablero** rediseñado como una ruta de enlace en vivo: controlador de vuelo y cámara, este dispositivo, cada red (celular, Ethernet, Wi-Fi, VPN), luego las estaciones de control en tierra y RTK, con el estado de cada una y lo que fluye entre ellas. Debajo aparecen el tráfico de red por interfaz, la memoria y el almacenamiento.
- **Interfaces para transmisión** en la página Redes: elige el orden de Ethernet, Wi-Fi y celular, apaga una interfaz y usa **Conmutación automática** para omitir una interfaz que no tenga internet. Sin un orden guardado, Ethernet y el módem ahora van antes que Wi-Fi, así que la transmisión ya no se queda en el Wi-Fi de casa cuando se conecta un módem.
- **VPN** tiene su propia página en **Redes → VPN**, con una configuración en 1-2-3 para ZeroTier o Tailscale y la dirección VPN del dron con un botón de copiar.
- Página **Cámara** rediseñada: todos los ajustes en una sola lista, con la vista previa en vivo, el estado de la transmisión y el destino del video fijados a la derecha.
- **Codificación de video por hardware**: la cámara codifica H.264 en la GPU o el codificador de video de la placa cuando la tiene (VA-API de Intel/AMD, NVIDIA, Jetson, Rockchip, cámaras USB de Raspberry Pi 4 y otros codificadores V4L2), lo que usa mucha menos CPU. UAVcast-Pro comprueba que el codificador sigue el ritmo de cuadros y, si no, pasa al software. Elígelo con el nuevo ajuste **Codificador**; la página Cámara indica cuál está en uso y por qué.
- **Diagnóstico en vivo** en la página Cámara: CPU de la cámara, cuadros por segundo y tasa de bits frente a los ajustes, lo que envía la cámara, cuadros descartados, el codificador en uso y el estado de envío de cada estación de control en tierra.
- Reproductor de **Vista Previa en Vivo** con menos retardo: muestra el retardo actual y se pone al día solo cuando se queda atrás.
- **Nombre de la placa**: pon nombre a cada dron en **Aplicación → Nombre de la placa**. El nombre aparece en la barra superior y en la pestaña del navegador, y se envía a Fleet Manager y a MavCraft.
- Página **Aplicación** rediseñada, con mensajes de licencia claros: cada problema (clave desconocida, todos los drones en uso, caducada, sin internet) explica qué ha pasado y muestra el botón que lo soluciona. **Cambiar clave** parte de la clave completa actual (solo administradores).
- Nueva **página de inicio de sesión**: Tab pasa del nombre de usuario directamente a la contraseña, **Alt+F8** muestra u oculta la contraseña, y una instalación nueva pide crear la cuenta de administrador.
- **Mapa de Vuelo**: cada vehículo tiene un icono para su chasis (quad, hexa, octo, heli, avión, VTOL, rover, barco, sub y más), y un vehículo que pierde el enlace aparece atenuado en su última posición y marcado como **Sin enlace**.

**Mejoras**

- La **cámara se inicia sola** tras un reinicio o una actualización. **Stop** se recuerda hasta que pulsas **Start**, y los cambios en los ajustes de la cámara se aplican sin reiniciar a mano.
- Una estación de control en tierra lenta ya no puede retener el video de las demás ni la vista previa en vivo.
- **Cámaras USB**: los modos que la cámara solo ofrece como MJPEG ahora funcionan, y se pueden elegir 5, 10 y 15 fps.
- **Controladores de vuelo con cables USB a serie** (FTDI, CP210x, CH340, PL2303) funcionan con más fiabilidad: el instalador evita que el gestor de módems y los controladores braille los ocupen, y fija una latencia FTDI más baja. En ordenadores x86, **Serie automático** prueba primero los cables USB a serie, y ya no se ofrecen puertos serie vacíos.
- UAVcast-Pro ahora funciona **completamente en Rust** en el dron (sin Node.js, Redis ni Python), y la descarga pesa unos 25 MB menos.
- Nuevo aspecto del instalador en la terminal: una lista de pasos con progreso, un resumen con la dirección web al final y una tarjeta de error clara si algo falla.
- Volver a una versión anterior, desde la página Aplicación o con el instalador, vuelve a funcionar.
- Los botones **Copiar** funcionan cuando UAVcast-Pro se abre con `http://` simple. Si el navegador sigue bloqueando la copia, el texto queda seleccionado para ti.
- El ajuste **Idioma** ya no aparece vacío en una instalación nueva cuando el idioma del navegador no es uno de los diez compatibles.
- El archivo de diagnóstico de las descargas de registros incluye más datos del sistema, USB, dispositivos de video y SSH para soporte.
- Las páginas rediseñadas muestran una etiqueta **Nuevo** en la barra lateral hasta que las abres.
- Se ha eliminado el tour guiado.

## v6.5.3 (4 dic 2026)

**Novedades**

- Interruptor **Transmisión RTSP** en la página Cámara, con un nombre de usuario y una contraseña opcionales. Otros dispositivos solo pueden obtener el video por RTSP (puerto 8554) mientras el interruptor está activado y, si hay un nombre de usuario, deben iniciar sesión. La vista previa en vivo del navegador no se ve afectada. **RTSP queda desactivado tras actualizar**: si un PC de grabación, un reproductor de video o una estación de control en tierra obtiene el video por RTSP, activa **Transmisión RTSP**.
- **Alarma de failsafe en Fleet Manager**: cuando la controladora de vuelo activa un failsafe, el dron lo notifica y Fleet Manager muestra **Failsafe active** con el motivo, por ejemplo *Radio Failsafe*. La alarma desaparece cuando la controladora de vuelo desactiva el failsafe.
- **Velocidad aerodinámica para aviones y VTOL**: la vista de cabina y el reproductor de revisión de vuelo muestran primero la velocidad aerodinámica, con la velocidad respecto al suelo debajo. Sin un fix GPS 3D, la velocidad respecto al suelo se marca como poco fiable.

**Mejoras**

- Las estaciones de control en tierra **Read Only** ya no pueden cambiar nada en el vehículo: se bloquean las escrituras de parámetros, las subidas de misiones, los comandos y el RC override desde ellas. Antes, Read Only no bloqueaba las escrituras de parámetros.
- El instalador ahora funciona en **cualquier placa arm64** (Jetson, Orange Pi, Banana Pi y otras), no solo en una Raspberry Pi. Los paquetes de cámara de Raspberry Pi y la configuración del puerto serie solo se aplican en una Pi.
- Un **Puerto del Servidor** personalizado en la página Aplicación se conserva al actualizar (las versiones anteriores lo restablecían a 80). Solo se aceptan números de puerto enteros de 80 a 65535.
- **Desinstalar** vuelve a funcionar. Pide confirmación y conserva tus grabaciones de vuelo salvo que añadas `--delete-recordings`.
- **RTK**: los mensajes de corrección grandes (como MSM7 con muchos satélites) ahora se pasan al GPS en lugar de descartarse.
- Cuando tu sesión ha caducado, UAVcast-Pro ahora indica que **se ha cerrado tu sesión** y abre la página de inicio de sesión, y después te devuelve a la página en la que estabas. Antes se mostraban errores no relacionados, como *Permisos insuficientes*.
- Un puerto de video de la cámara 2 definido a mano se conserva cuando Fleet Manager actualiza los destinos de las estaciones de control en tierra.
- Enlaces a la documentación corregidos.

## v6.5.2 (21 nov 2026)

- Corregido: al habilitar la cámara podía aparecer **"Permisos insuficientes"**.
- Corregido: la cámara se detenía cuando se desactivaba la **vista previa en vivo** mientras la grabación estaba activa. El video hacia la estación de control en tierra ahora sigue funcionando, y la vista previa y la grabación vuelven solas cuando el servidor de video vuelve a estar disponible.
- Corregido: el servicio de la cámara podía quedarse bloqueado después de un reinicio automático del video, hasta que se reiniciara el servicio.

## v6.5.1 (16 nov 2026)

**Novedades**

- **Grabación de cámara**: graba la cámara 1 y la cámara 2 con un clic desde el mapa de vuelo, o automáticamente mientras el dron está armado. La grabación usa el stream que ya está codificado, así que no consume CPU adicional y nunca interrumpe el video en vivo hacia la estación de control en tierra.
- **Gestión de almacenamiento**: graba en el disco interno o en una unidad USB o SSD, mantén una reserva de espacio libre y elimina automáticamente las grabaciones más antiguas antes de que el disco se llene (o detén la grabación en su lugar).
- **Página Cámara → Grabaciones**: cada vuelo con su video y su telemetría, miniaturas, un indicador de en vivo mientras se graba, descargas en MP4, y eliminación (solo video, o video y telemetría).
- **Reproductor de revisión de vuelo**: el video de un vuelo junto con la trayectoria en el mapa, la vista de cabina y los datos de vuelo en una sola línea de tiempo, con marcadores de armado/desarmado y de modo de vuelo, velocidad de 0.5× a 4× y diseños con dos cámaras.
- **Ajuste Grabar telemetría**: mientras está armado (predeterminado), siempre mientras esté conectado, o desactivado.
- **Botón ARMAR / DESARMAR** en el mapa de vuelo, siempre con confirmación. Las propias comprobaciones de seguridad del controlador de vuelo siguen decidiendo.
- **Lista de mensajes** en el mapa de vuelo: cada mensaje del controlador de vuelo, con los problemas de prearmado actuales mostrados por separado. Los mensajes que llegan en ráfagas ya no se pierden.
- **APN automática**: deja el campo APN vacío y UAVcast-Pro encuentra el correcto para tu SIM y lo recuerda.

**Mejoras**

- **Limpiar misión** ahora elimina la misión del controlador de vuelo y espera su confirmación; antes solo la ocultaba en el mapa.
- La altitud **AGL** ahora muestra la altura sobre el punto de despegue (antes mostraba la altura sobre el nivel del mar).
- **Vista de cabina** rediseñada para que ningún texto se superponga, en ningún tamaño de panel; el panel lateral tiene un asa visible para cambiar su tamaño.
- **Ventana de cámara** rediseñada: conserva la forma propia de la cámara (sin bordes negros), con controles que aparecen al pasar el cursor.
- **Menor latencia de video en Raspberry Pi 5**: cerca de la mitad de uso de CPU, sin almacenamiento en búfer de cuadros y con tasa de cuadros completa en cámaras CSI.
- La vista previa en vivo se recupera sola si el servidor de video se reinicia.
- Los **usuarios de solo lectura** pueden ver todo, pero ya no pueden controlar el dron ni las grabaciones.
- Se corrigió la conexión automática del módem en Ubuntu y en otros sistemas con netplan; un módem conectado ahora se conecta automáticamente de forma predeterminada.
- Conexiones de módem más robustas, incluidos los módems que se conectaban sin obtener una dirección de internet.
- La página del módem muestra su información en cuanto se abre.
- La versión instalada se muestra en la barra lateral.

## v6.5.0 (9 nov 2026)

- Nuevo **audio de cámara**: sonido de un micrófono USB o del micrófono integrado de una cámara USB, codificado en Opus. El micrófono propio de la cámara se elige automáticamente cuando lo tiene.
- El audio viaja en la **vista previa en vivo** (activa el sonido del reproductor para escucharlo) y puede enviarse a cada estación de control en tierra como un stream RTP/Opus separado en **Puerto de Video + 2**, para receptores GStreamer o VLC.
- Nuevo **indicador de audio** en la página de Cámara: medidor de nivel en vivo, el dispositivo activo y un motivo en lenguaje claro si el audio no pudo iniciarse. Un micrófono que falla nunca interrumpe el video.
- Seleccionar una cámara que no puede entregar la resolución configurada ya no detiene el video: el stream recurre al tamaño compatible más grande, y el registro indica qué resolución elegir.
- Un error fatal de video ahora reinicia el pipeline automáticamente.
- **Recuperación más rápida de NTRIP/RTK**: tras una breve caída de internet, las correcciones se reanudan en segundos en lugar de hasta unos 18 minutos. Una conexión silenciosa con el caster se detecta en 15 s y se vuelve a conectar.
- **El interruptor de telemetría ahora controla el acceso por completo**: el enrutador de telemetría ya no acepta conexiones TCP en el puerto 5760, así que una estación de control en tierra con telemetría desactivada no recibe datos. Si te conectabas por TCP 5760, añade tu PC como estación de control en tierra y conéctate por UDP.
- Desactivar **Habilitar Endpoint** en una estación de control en tierra ahora también detiene su video y su audio, no solo la telemetría.
- Las capas Claro y Oscuro del mapa de vuelo ya no muestran el aviso «Se requiere clave de API».
- Las etiquetas de altitud se renombraron a términos aeronáuticos: **REL → AGL** y **MSL → AMSL**.
- Se corrigieron las acciones de servicio (alternar la vista previa en vivo, iniciar y detener la cámara) que fallaban en instalaciones de desarrollo.

## v6.4.3 (2 oct 2026)

- **Conexión con el controlador de vuelo reconstruida para mayor fiabilidad**: el enlace se reconecta solo tras un reinicio del controlador de vuelo, un fallo de USB o un encendido tardío.
- Nuevo **puerto y tasa de baudios automáticos** (predeterminado, también tras actualizar): UAVcast-Pro encuentra el controlador de vuelo, recuerda lo que funcionó y lo sigue si cambia el nombre del dispositivo.
- Nuevo botón **Detección automática** y **Verificación de conexión** en vivo en la página de Controlador de Vuelo, que muestra paso a paso si se encuentra el dispositivo, si llegan datos y si la telemetría llega a cada estación de control en tierra, con una solución en lenguaje claro para el primer problema encontrado.
- La **telemetría y el video** se inician al encender **sin esperar a internet** y empiezan a transmitir en cuanto la conexión está activa, sin importar cuánto tarde el módem.
- **Tarjeta de estado del tablero** rediseñada, con un resumen de salud general, tipo de fijación de GPS, batería, señal celular, tráfico de las estaciones de control en tierra y una advertencia de fuente de alimentación (bajo voltaje).
- Las **descargas de registros** ahora incluyen una instantánea `diagnostics.txt` (ajustes, puertos serie, eventos de energía y USB).
- Se eliminó la selección de tipo de controlador (solo ArduPilot); los ajustes de conexión se aplican al instante, sin reiniciar.

## v6.4.2 (26 jul 2026)

- Instalaciones más confiables en placas de bajo consumo (Pi Zero 2 W), con una estimación de tiempo realista.
- Registro completo y persistente en todos los servicios, incluido en el archivo de registros descargable, y registro más claro de la conexión con el controlador de vuelo.
- Se corrigió: una dirección IP de destino faltante o no válida podía romper la conexión con el controlador de vuelo. Ahora esas direcciones se rechazan en la interfaz y el enrutador de telemetría las omite.

## v6.4.1 (9 jul 2026)

- Nuevo **stream dual de cámaras**: transmite dos cámaras al mismo tiempo, cada una con su propia resolución, FPS y tasa de bits.
- Nuevo **indicador de carga de CPU** en la página de Cámara, que advierte cuando la codificación H.264 por software se acerca al límite.
- El **mapa de vuelo** muestra una ventana de video por cada stream activo, que puedes ocultar como pestañas en la parte inferior del mapa.
- El instalador resuelve los paquetes de cámara renombrados (`rpicam-apps` → `rpicam-apps-core`) y los plugins de GStreamer, lo que corrige las instalaciones en versiones nuevas de Raspberry Pi OS y Debian.
- El stream CSI recurre a un pipeline GStreamer x264 cuando rpicam-apps no tiene soporte para H.264 (Raspberry Pi OS Lite / Debian trixie en Pi 5).
- Varias cámaras y el dual stream arrancan de forma confiable en cada sistema compatible, con recuperación automática si el stream se detiene.
- Las resoluciones no compatibles ya no impiden que la cámara se inicie (incluido **Igualar Resolución de Cámara 1**): la captura recurre a otra resolución y la salida se escala.

## v6.4.0 (20 may 2026)

- Nueva página **Flujos de Datos**: tableros de telemetría personalizados con gráficos, medidores, líneas compactas y mosaicos numéricos vinculados a cualquier valor MAVLink o señal `NAMED_VALUE_FLOAT`. Varios tableros, diseño con arrastrar y redimensionar, e historial que se conserva al recargar la página.
- Nuevos **inyectores de telemetría** (Controlador de Vuelo → Inyectores): envían datos de sensores externos al flujo MAVLink por HTTP, UDP o serie, como `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Los listeners arrancan con el sistema, sin necesidad de tener abierta la interfaz web.
- Nueva pestaña **NTRIP / RTK**: conecta con un caster NTRIP, explora sus puntos de montaje y envía correcciones RTCM al controlador de vuelo, incluidos los casters TLS.
- Gracias a Bobby Russell por la solicitud de función y los comentarios de sus vuelos de globo de gran altitud, que inspiraron Flujos de Datos y los inyectores.

## v6.3.2 (13 abr 2026)

- Actualizaciones de dependencias por seguridad y rendimiento (Vite, Axios, bibliotecas de backend y frontend, crates de Rust).

## v6.3.1 (20 mar 2026)

- Se corrigió el instalador en Raspberry Pi Compute Module.
- Más opciones de tasa de baudios para la telemetría serie.
- Mejor manejo de errores y retroalimentación.
- Actualizaciones de dependencias.

## v6.3.0 (19 feb 2026)

- Nueva función **Fleet Management**: conecta dispositivos UAVcast-Pro a Fleet Manager para monitorear y administrar toda la flota desde un solo lugar.
- Apariencia consistente entre UAVcast-Pro, Fleet Manager y la tienda.
- Vista previa en vivo para pipelines personalizados con streams RTSP en la página de Cámara.

## v6.2.3 (12 ene 2026)

- Varias cámaras CSI aparecen cada una como dispositivo separado (por ejemplo, "Raspberry Pi Camera 0 - imx219" y "Raspberry Pi Camera 1 - imx708").
- Las resoluciones y los FPS máximos de las cámaras CSI se detectan a partir del sensor conectado.

## v6.2.2 (5 ene 2026)

- Categorías en la barra lateral.
- Se corrigió la restauración de la aplicación desde una copia de seguridad de la base de datos.
- Iconos del mapa de vuelo mejorados.
- Enlace al registro de cambios en la tarjeta de actualización.
- Se corrigió que las grabaciones se guardaran en la carpeta incorrecta.
- El instalador agrega `rpicam-apps` en Ubuntu y Debian en Raspberry Pi para cámaras CSI, y aumenta la memoria CMA (128 MB → 512 MB) en `config.txt` para configuraciones con varias cámaras.
- Se corrigió el cambio manual de cámara después de desactivar el cambio por canal RC.
- Se corrigió que los datos de MAVLink no se cargaran en las pestañas Radio e Inspector sin recargar la página.

## v6.2.1 (29 dic 2025)

- Chino (tradicional).
- Validación de licencia mejorada; algunos usuarios no podían desregistrar dispositivos antiguos.

## v6.2.0 (20 dic 2025)

- **Soporte para arm64 y amd64**: UAVcast-Pro ya no se limita a Raspberry Pi y funciona en NVIDIA Jetson, computadoras x86/x64 y otros dispositivos arm64/amd64.

## v6.1.0 (7 dic 2025)

- **Soporte de doble cámara** con cambio instantáneo desde la interfaz o desde un canal RC (canales 1–18).

## v6.0.5

- Se corrigió que el puerto de telemetría no se guardara cuando era distinto de 14550.
- Se corrigieron los conflictos de nombres de endpoint con varios destinos en la misma IP y puertos distintos.

## v6.0.4

- Soporte para todos los tipos de vehículo de ArduPilot, incluido VTOL.
- Manejo de conexión MAVLink más estable.

## v6.0.3

- Nueva página **Analíticas de Vuelo** con datos MAVLink en gráficos.
- Grabación de MAVLink en un archivo para su análisis.
- Permisos más estrictos para los usuarios de solo lectura.

## v6.0.2

- El ID de sistema MAVLink y la versión de MAVLink se detectan desde el controlador de vuelo.

## v6.0.1

- Instalador más confiable en dispositivos con pocos recursos, como Raspberry Pi Zero 2 W.
- Configuración del UART mejorada en Pi Zero 2 W.

## v6.0.0

- Versión principal: el backend se reescribió en Rust para mejorar el rendimiento y reducir el uso de recursos, y el paquete es aproximadamente un 70 % más pequeño.
- Nuevas páginas **Mapa de Vuelo**, **Planificador de Misión**, **Inspector MAVLink** y **Radio**.
- Nuevo ajuste de **prioridad de red** para elegir entre Wi-Fi y módem.
- Nueva **Gestión de Usuarios** con roles.
- Nuevo manejo de cámaras y vista previa en vivo basados en MediaMTX.
- La v6 usa una nueva base de datos: los ajustes de v4 y v5 no se pueden importar.

Source: https://docs.uavmatrix.com/es/reference/changelog/
