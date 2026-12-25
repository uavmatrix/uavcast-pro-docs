# Asistente de IA

> Cómo funciona el asistente de IA opcional de MavCraft GCS: respuestas sobre cómo hacer algo, con enlaces a la página correcta, diagnóstico de problemas de armado y de accidentes a partir de registros de vuelo, parámetros, modos de vuelo y borradores de misión, tu propia clave de API y por qué nunca envía nada a la controladora de vuelo.

El asistente de IA responde preguntas sobre MavCraft GCS y tu vehículo en lenguaje sencillo. Pregunta "¿cómo hago que un botón del joystick cambie el modo de vuelo?", "pon serial0 a 57600 baudios", "¿por qué no arma?", "¿por qué se estrelló en el último vuelo?" o "haz un levantamiento del campo en el mapa a 60 m". El asistente busca la respuesta, lee el estado de salud del vehículo y sus registros de vuelo, te lleva a la página correcta con un botón, y sugiere el cambio o redacta la misión.

El asistente viene **desactivado por defecto**. Tú lo activas, eliges el proveedor de IA e introduces tu propia clave de API. Mientras está desactivado, no se envía nada a ningún proveedor.

> **Nunca envía comandos a la controladora de vuelo**
>
> El asistente solo puede leer y sugerir. Un cambio de parámetro sugerido pasa a la página Params como edición sin guardar, y solo llega al vehículo cuando **tú** pulsas **Escribir** allí, igual que un cambio que hayas escrito tú. Una misión redactada pasa a la vista Plan como ediciones sin guardar, y solo llega al vehículo cuando **tú** pulsas **Escribir** allí. El asistente no puede armar, cambiar modos, escribir parámetros, subir misiones ni enviar ningún otro comando.

![El panel del Asistente de IA que sugiere un nuevo valor de SERIAL0_BAUD en la vista Volar](https://docs.uavmatrix.com/es/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Activarlo

1. Abre el panel **Asistente**: la pestaña con el icono de destello en el borde derecho inferior de la vista Volar. Hasta que guardes una clave, se abre en su pestaña **Ajustes**. (**App** › **Asistente de IA** también tiene un botón que te lleva allí.)

2. Elige un **Proveedor**:

   - **Anthropic** para modelos Claude. Crea una clave en [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** para modelos GPT. Crea una clave en [platform.openai.com](https://platform.openai.com/api-keys).
   - **Servidor propio** para cualquier servidor compatible con OpenAI, como Ollama, LM Studio o vLLM, en tu ordenador o en tu red.

3. Revisa el **Modelo**. MavCraft pone un valor por defecto para cada proveedor. **Probar conexión** carga los modelos que tu clave puede usar, así que puedes elegir otro de la lista.

4. Pega tu **Clave de API** y pulsa **Guardar clave**. Al guardar una clave, **Asistente** se activa. Un servidor local a menudo no necesita clave: pon **Asistente** en **Activado** tú mismo.

5. Para **Servidor propio**, escribe la **URL del servidor**, por ejemplo `http://localhost:11434/v1` para Ollama.

6. Pulsa **Probar conexión** para comprobar que la clave y la URL funcionan.

Una vez guardada la clave, el panel cambia a su pestaña **Chat** y puedes empezar a preguntar. Cambia entre **Chat** y **Ajustes** en la parte superior del panel cuando quieras. Pulsa **Ctrl+K** (**Cmd+K** en macOS) y escribe "asistente" o "clave de API" para abrirlo desde cualquier lugar.

![La pestaña Ajustes del panel del Asistente, con la nota de seguridad arriba](https://docs.uavmatrix.com/es/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Tu clave de API

La clave es tuya, y el proveedor te cobra por lo que preguntas. MavCraft la guarda en el llavero del sistema: el Administrador de credenciales de Windows, el Llavero de macOS o el Secret Service de Linux. Si no hay ningún llavero disponible, la clave solo se conserva hasta que cierres MavCraft, y los ajustes lo indican. Pulsa **Quitar clave** (la **×** junto a ella) para borrarla.

La clave solo se envía al proveedor que elegiste, y solo cuando haces una pregunta.

## Haz una pregunta

Escribe en el cuadro de la parte inferior del panel y pulsa **Intro**. **Mayús+Intro** añade una nueva línea. Los ejemplos que aparecen bajo una conversación vacía son un buen punto de partida.

Mientras trabaja, el asistente busca cosas en MavCraft: cada página, panel, gadget y herramienta de Plan, y cómo se usa cada una; los modos de vuelo de tu vehículo; los nombres de parámetros y su documentación; los puertos serie; los mensajes recientes del vehículo, y dónde está cada ajuste. Bajo cada respuesta, **Miró** enumera lo que revisó. Pulsa **Detener** para cancelar, y **Nueva conversación** para empezar de nuevo.

El asistente responde en el idioma en que escribas. Conoce los nombres de parámetros de ArduPilot y PX4, incluidos los que ArduPilot 4.7 renombró, y los parámetros que MavCraft conoce en las controladoras ACFLY.

### ¿Cómo lo hago...?

Pregunta dónde está algo o cómo hacerlo, y la respuesta da la ruta y los pasos, por ejemplo **Configuración › Radio › Joystick** con cómo dar a un botón la acción **Modo**. Un botón bajo la respuesta, como **Abrir Configuración › Radio › Joystick**, te lleva allí.

### Modos de vuelo

Los modos cambian entre autopilotos: ArduPilot tiene **Loiter** y, en aviones, **Crucero**, mientras que PX4 y ACFLY tienen **Posición**. El asistente lee la lista de modos propia de tu vehículo. Si pides un modo que tu vehículo no tiene, como Crucero en un multirrotor, te lo dice y nombra el modo más parecido de los suyos.

## Cambios sugeridos

Cuando la respuesta es un cambio, el asistente lo muestra en una tarjeta marcada **Cambio sugerido · no enviado**:

- el parámetro, su valor actual y el sugerido, con lo que significa cada valor
- la unidad, y **Requiere reinicio** cuando el vehículo solo usa el valor nuevo tras reiniciarse
- por qué sugiere el cambio
- avisos cuando importan: el vehículo está armado, el valor es resultado de una calibración, el puerto es el USB, o el cambio apagaría MAVLink en el puerto por el que estás conectado

MavCraft comprueba cada sugerencia antes de mostrar la tarjeta. El parámetro debe existir en tu vehículo, no puede ser de solo lectura, y el valor debe estar dentro del rango y ser una de las opciones permitidas. Por ejemplo, ArduPilot no tiene una velocidad de 57000 baudios, así que el asistente sugiere 57600 (guardado como `57`) y explica por qué.

### Revisar y escribir

Pulsa **Revisar en Params** en la tarjeta. MavCraft abre la página Params filtrada por el parámetro, con el valor sugerido como edición sin guardar marcada **del asistente**.

![La página Params con el valor sugerido preparado como edición sin guardar, marcado como del asistente, y el botón Escribir](https://docs.uavmatrix.com/es/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Revisa el valor y pulsa **Escribir** para enviarlo al vehículo. Pulsa la **×** del valor para descartarlo. No se escribe nada hasta que pulses **Escribir**. **Descartar** en la tarjeta ignora la sugerencia.

### Ajustes de MavCraft

Algunas peticiones son sobre MavCraft en sí, no sobre el vehículo: "mueve las alarmas a la parte superior de la ventana", "muestra la altitud en pies", "mapa por satélite", "haz el texto más grande". El asistente conoce los ajustes de MavCraft, sus valores actuales y cada opción con el nombre que muestra la app, y los cambia por ti en este ordenador:

- Los ajustes del día a día (posición de los avisos emergentes y tamaño del texto, unidades, tema, idioma, tamaño de la interfaz, mapa, vídeo, valores por defecto de planificación y demás) cambian al momento. La tarjeta muestra **Modificado**, con **Deshacer** para volver atrás y **Mostrar** para abrir el panel en ese ajuste.
- Los ajustes que deciden si ves u oyes una advertencia (alertas habladas, tonos de aviso, qué avisos emergentes aparecen, y los niveles de aviso de batería y de enlace) esperan a que tú decidas: la tarjeta muestra **Aplicar**, y no cambia nada hasta que lo pulses. **Deshacer** también funciona ahí.

Los ajustes que no puede cambiar, como las claves de mapa o las direcciones de conexión, tienen un botón que abre el panel donde está el ajuste y te lo señala. Ninguno de estos ajustes llega al vehículo.

## Diagnosticar problemas

Pregunta al asistente qué salió mal, por ejemplo:

- "¿Por qué no arma?"
- "¿Por qué se estrelló en el último vuelo?"
- "¿Por qué entró en RTL?"
- "¿La vibración de mi último vuelo es demasiado alta?"
- "Gira en círculos en Loiter, ¿qué debo revisar?"

Responde basándose en pruebas, no en suposiciones. Nombra las horas, los valores y los mensajes que encontró, explica qué significan, y sugiere el siguiente paso con un botón a la página correcta. Cuando las pruebas no bastan, lo dice y te indica qué revisar.

### Qué revisa

- **Estado del vehículo:** las mismas comprobaciones de armado y sensores que la lista de Prevuelo y la barra superior, más los últimos mensajes de PreArm, para cada vehículo conectado.
- **Registros de vuelo:** los archivos `.bin` y `.ulg` de la página **Registros**, y el registro abierto en **Revisión de registros**. Primero lee un resumen del vuelo (modos, errores, failsafes, eventos, vibración, batería, GPS, EKF, salidas de motores, cómo terminó el vuelo) y luego examina más de cerca el momento que importa, por ejemplo los segundos antes de un accidente. Un registro de telemetría `.tlog` solo tiene lo que se envió por el enlace, así que puede decir menos.
- **El registro de la app:** el registro reciente de MavCraft, para problemas de enlace, vídeo y conexión.
- **Parámetros modificados:** los parámetros que difieren de sus valores por defecto, con los valores de calibración separados.
- **Una guía de solución de problemas** para problemas habituales (armado, brújula, GPS, EKF, vibración, accidentes, failsafes, batería, energía, motores, ajuste, radiocontrol, enlace, vídeo, misiones), con los parámetros y las páginas que los solucionan.

Para que lea el registro de un vuelo que todavía está en el vehículo, descárgalo primero: abre **Registros**, luego **En el vehículo**, y descarga el vuelo. El asistente lee los registros solo en este ordenador.

Las posiciones del registro (latitud y longitud) nunca se envían al proveedor. Recibe eventos, errores y lecturas, como altura, velocidad, actitud, vibración y batería.

## Redactar una misión

Pide puntos de ruta o un levantamiento, por ejemplo:

- "Haz un levantamiento del campo del mapa a 60 m"
- "Añade 6 puntos de ruta en un círculo de 40 m alrededor de casa"
- "Vuela un corredor por esta carretera, de 50 m de ancho"

El asistente no ve el mapa. Coloca la misión donde está centrado el mapa de Plan (o alrededor de casa, o en las coordenadas que des), y crea los levantamientos con la misma herramienta de levantamiento de la vista Plan. La tarjeta marcada **Misión redactada · no enviada** muestra el número de filas, la distancia, el tiempo de vuelo, la altura y las fotos, y avisa del espacio aéreo que atraviesa la ruta o de los aeropuertos cercanos, con la misma comprobación de la barra de herramientas de Plan.

Pulsa **Poner en Plan**. Las filas aparecen en la vista Plan como ediciones sin guardar. Un levantamiento sigue siendo editable: arrastra sus esquinas sobre el campo real y pulsa **Actualizar** en el panel del levantamiento. Revisa la misión y pulsa **Escribir** para enviarla al vehículo.

## Qué puede leer

En **Lo que puede leer**, en la pestaña **Ajustes** del asistente, eliges qué puede compartir MavCraft con el proveedor:

| Elemento | Por defecto | Qué se comparte |
| --- | --- | --- |
| Tipo de vehículo, firmware y parámetros | Activado | Nombres de parámetros, valores y su documentación, puertos serie |
| Ajustes de MavCraft GCS | Activado | Mapa, vídeo, unidades, avisos emergentes, alertas y otros ajustes de la app con sus valores actuales, y el panel donde está cada uno. Desactivarlo también impide que los cambie |
| Mensajes del vehículo, motivos de PreArm y estado | Activado | Textos de estado recientes y las comprobaciones de armado y sensores, para que pueda explicar un fallo de PreArm |
| Registros de vuelo y registro de la app | Activado | Eventos, errores y lecturas de los registros de vuelo de este ordenador (nunca posiciones), y el registro reciente de MavCraft |
| La misión que se edita y la zona del mapa | Activado | Puntos de ruta, casa y el centro del mapa, para que pueda redactar misiones |
| Telemetría en vivo y posición | Desactivado | Modo, actitud, velocidades, altitud, posición, GPS, batería y calidad del enlace |

El asistente solo ve lo que está marcado. Recibe una copia de los valores cuando preguntas, no una conexión en vivo con el vehículo. Tus preguntas y los valores compartidos van al proveedor que elegiste, bajo sus condiciones de privacidad. Con **Servidor propio**, nada sale de tu red.

## Cómo impide MavCraft que vuele tu dron

La regla de que el asistente nunca envía nada a la controladora de vuelo está integrada en MavCraft, no depende del modelo de IA:

- El asistente tiene dos tipos de herramientas: herramientas que **leen** una copia del estado de MavCraft, y herramientas que **proponen** un cambio en forma de tarjeta. Lo único que puede cambiar por sí mismo son los ajustes de MavCraft en este ordenador, uno a uno, cada uno con Deshacer. No hay ninguna herramienta que escriba un parámetro, suba una misión o envíe un comando.
- La parte de MavCraft que se comunica con el proveedor de IA no tiene acceso al enlace con el vehículo.
- Un parámetro sugerido solo se convierte en una edición sin guardar en la página Params cuando pulsas **Revisar en Params**. Escribirlo sigue requiriendo que pulses **Escribir**, con las mismas comprobaciones que cualquier otro cambio de parámetro. Una misión redactada funciona igual en la vista Plan.
- Las pruebas automáticas comprueban en cada versión que nada del código del asistente puede llegar a las partes de MavCraft que envían datos a un vehículo.

Aun así, las respuestas de la IA pueden ser incorrectas. Lee cada sugerencia antes de escribirla, sobre todo en failsafes, puertos serie y valores de calibración, y prueba los cambios en tierra.

## Solución de problemas

- **No hay clave guardada:** pega tu clave en la pestaña **Ajustes** del asistente y pulsa **Guardar clave**.
- **La clave fue rechazada:** comprueba que copiaste la clave completa y que pertenece al proveedor que elegiste.
- **Modelo no encontrado:** pulsa **Probar conexión** y elige un modelo de la lista.
- **Límite de peticiones alcanzado o sin crédito:** espera un momento, o revisa la página de facturación de tu proveedor.
- **No encuentra mi registro:** descarga el vuelo desde el vehículo en **Registros** › **En el vehículo**, o ábrelo en **Revisión de registros**, y vuelve a preguntar.
- **El servidor propio no responde:** comprueba la URL del servidor, incluido el `/v1` del final, y que el servidor esté en marcha y sea accesible desde este ordenador.

Source: https://docs.uavmatrix.com/es/mavcraft/ai-assistant/
