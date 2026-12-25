# Alertas

> Elige qué mensajes aparecen en MavCraft GCS, cuánto tiempo permanecen y qué se dice en voz alta. Configura los niveles de aviso de batería y enlace, y crea tus propias reglas de aviso.

La pestaña **Alertas** del borde derecho configura cómo te enteras de los problemas. Estos ajustes son para este equipo. No cambian lo que hace el vehículo. Para eso, consulta [Seguridad](https://docs.uavmatrix.com/es/mavcraft/settings/safety/).

## Mensajes emergentes

![La sección Mensajes emergentes: un selector de posición, el tamaño del texto, el nivel más bajo que aparece para mensajes de la app y para textos del autopiloto, cuánto tiempo permanece cada nivel, y un botón Mostrar un mensaje de prueba](https://docs.uavmatrix.com/es/img/mavcraft/settings/alerts-popups.webp)

- **Posición** y **Tamaño del texto:** dónde aparecen los mensajes emergentes y qué tamaño tienen.
- **Los mensajes de la app aparecen desde:** el nivel más bajo que aparece como mensaje emergente para los mensajes propios de MavCraft.
- **Los textos del autopiloto aparecen desde:** lo mismo, para los textos que envía el vehículo.
- **Tiempo visible:** cuánto tiempo permanece cada nivel en pantalla. **Hasta cerrarlo** lo deja ahí.
- **Mostrar un mensaje de prueba** te muestra el resultado.

Todo aparece siempre en el Panel de mensajes, aunque no salte como mensaje emergente. Las alarmas de seguridad de un vehículo armado siempre aparecen como mensaje emergente.

## Panel de mensajes

![La sección Panel de mensajes: Agrupar repeticiones activado, unir una repetición que llegue dentro de 2 minutos y Columna de activos ahora activada](https://docs.uavmatrix.com/es/img/mavcraft/settings/alerts-panel.webp)

- **Agrupar repeticiones:** el mismo texto otra vez suma en un contador, en lugar de crear una fila nueva.
- **Unir una repetición que llegue dentro de:** cuánto esperar antes de que una repetición reciba una fila nueva.
- **Columna de activos ahora:** muestra los avisos y errores que siguen activos.

## Silenciados por ahora

![La sección Silenciados por ahora con un mensaje, GPS 1: interferencia detectada, 15 minutos restantes, y un botón Reactivar](https://docs.uavmatrix.com/es/img/mavcraft/settings/alerts-silenced.webp)

Haz clic derecho en un mensaje emergente o en una fila de Mensajes para silenciarlo entre 1 minuto y 1 hora, o para **este vuelo**. Sigue apareciendo en Mensajes, pero no salta ni habla. Los mensajes silenciados aparecen aquí, con un botón para volver a activarlos.

Mientras el vehículo está armado, una alarma de seguridad puede silenciarse como máximo 5 minutos.

## Textos silenciados

![La sección Textos silenciados con un texto, EKF3 IMU0 usa GPS, un botón Reactivar y Reiniciar ajustes de mensajes](https://docs.uavmatrix.com/es/img/mavcraft/settings/alerts-muted.webp)

Un texto silenciado permanece callado hasta que lo reactives. Silencia un texto desde su fila en el Panel de mensajes. **Restablecer ajustes de mensajes** devuelve los valores predeterminados.

## Voz

![La sección Voz: Anunciar alertas activado, voz Ava English, volumen, velocidad de habla, tonos de aviso y un botón Probar](https://docs.uavmatrix.com/es/img/mavcraft/settings/alerts-voice.webp)

- **Anunciar alertas:** activa o desactiva la voz.
- **Voz:** **Ava** es una voz grabada en inglés. Llega como un plugin gratuito. **Predeterminada del sistema** usa la voz de tu equipo.
- **Grabar nombres y textos nuevos:** la primera vez que Ava necesita un nombre o un texto nuevo, esas palabras se envían una vez a UAVmatrix para grabarlas, y la grabación se guarda en este equipo. El texto no se almacena. Desactívalo si no quieres enviar nada.
- **Tonos de aviso:** un tono para un aviso, dos para uno crítico.
- **Probar** reproduce un ejemplo.

## Anuncios

![La sección Anuncios: un interruptor de activado o desactivado para cambios de modo, armado, puntos de ruta, batería, enlace, GPS, mensajes del autopiloto y tráfico, y avisos de altitud](https://docs.uavmatrix.com/es/img/mavcraft/settings/alerts-announce.webp)

Elige qué se dice en voz alta.

- **Anunciar mensajes de:** la gravedad que debe tener un mensaje del autopiloto para leerse en voz alta.
- **Avisos de altitud:** dice la altitud cada tantos metros. 0 lo desactiva.
- **Lectura de estado:** dice la altitud, la velocidad y la batería cada tantos segundos. 0 lo desactiva.

Una batería crítica siempre se anuncia.

## Umbrales de aviso

![La sección Umbrales de aviso: batería baja 30 %, batería crítica 15 %, voltajes, dispersión de celdas, señal de radio, pérdida de paquetes, altitud y distancia a casa](https://docs.uavmatrix.com/es/img/mavcraft/settings/alerts-thresholds.webp)

Los niveles en los que MavCraft te avisa en el HUD, en la barra superior y por voz. 0 desactiva una comprobación.

- Usa los dos niveles de **voltaje** cuando el porcentaje de batería no esté calibrado. Son para todo el paquete.
- **Dispersión de celdas** necesita una batería que informe de cada celda.
- **Altitud sobre casa** y **Distancia a casa** solo avisan. No detienen el vehículo. Para eso, usa la [geovalla](https://docs.uavmatrix.com/es/mavcraft/settings/safety/#geofence).

## Reglas de aviso

Crea tus propios avisos sobre cualquier valor que envíe el vehículo.

![Una regla de aviso abierta: valor Corriente, cuando está por encima de 45 A, durante al menos 3 s, decir Corriente alta, gravedad Aviso, luego Hablar, Tono y Mensaje, para el vehículo activo, repetir cada 30 s](https://docs.uavmatrix.com/es/img/mavcraft/settings/alerts-rule-open.webp)

1. Haz clic en **Añadir regla**.
2. Elige el **Valor**, por ejemplo **Corriente**.
3. En **Cuándo**, elige por encima o por debajo y escribe el límite. **Ahora** muestra el valor en este momento.
4. **Durante al menos** es cuánto tiempo debe mantenerse. Unos segundos evitan falsas alarmas.
5. En **Decir**, escribe lo que quieres oír y ver.
6. Elige la **Gravedad** y qué debe pasar: **Hablar**, **Tono** o **Mensaje**.
7. Haz clic en **Probar** para comprobarla.

Algunas reglas útiles:

| Regla | Valor | Cuándo | Durante al menos |
| --- | --- | --- | --- |
| Corriente alta | Corriente | por encima de 45 A | 3 s |
| Cerca del límite de altura | Altitud | por encima de 110 m | 1 s |
| Pocos satélites | Satélites | por debajo de 8 | 5 s |

Source: https://docs.uavmatrix.com/es/mavcraft/settings/messages-and-alerts/
