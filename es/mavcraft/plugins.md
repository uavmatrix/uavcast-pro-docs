# Plugins

> Qué es un plugin de MavCraft GCS y cómo usarlo: instalación desde el registro, las etiquetas Oficial, Comunidad, Revisado y Sin verificar, lo que añade un plugin (temas, diseños del HUD, capas de mapa, listas de comprobación, scripts Lua, comandos, vistas reemplazadas y controladores de dispositivo), propuestas de parámetros y misiones, la insignia Vuela el dron y el Acceso de vuelo, plugins de acceso total, la franja de seguridad, firmas y el modo seguro.

Los plugins añaden gadgets, temas, datos de mapa, comandos, controladores de dispositivos y otras funciones a MavCraft GCS sin cambiar la app. Los instalas desde la página **Plugins**. Los plugins propios de UAVmatrix, como el **Agent MCP** (consulta [Control de agentes (MCP)](https://docs.uavmatrix.com/es/mavcraft/plugins/agent-control/)), aparecen en **Por UAVmatrix**.

## Tipos de plugin

La página del plugin indica de qué tipo es.

| Tipo | Qué es | Qué se ejecuta |
| --- | --- | --- |
| **Solo datos** (paquete) | Temas de color, diseños del HUD, capas de mapa, listas de comprobación previas al vuelo y scripts Lua para el dron. | Nada. MavCraft usa directamente los datos. |
| **Gadgets y páginas** (plugin de interfaz) | Una pequeña página web: gadgets, comandos, una página que se ejecuta en segundo plano, o una página que sustituye a una vista integrada. | Su código se ejecuta en un entorno aislado. Solo llega a MavCraft a través del SDK. Consulta [El entorno aislado](https://docs.uavmatrix.com/es/mavcraft/plugins/#the-sandbox). |
| **Controlador de dispositivo** | Lee un dispositivo, como un sonar o un sensor de gases, en un puerto que tú eliges, y muestra sus valores. | En un entorno aislado dentro de MavCraft, con límites de CPU y memoria. Solo recibe ese puerto. Solo en escritorio. |
| **Programa de acceso total** | Su propio programa en tu ordenador, para cosas que un entorno aislado no puede hacer, como el software de cámara o radio de un fabricante. | Un programa aparte con todos los derechos de tu cuenta de usuario. Consulta [Acceso total a este ordenador](https://docs.uavmatrix.com/es/mavcraft/plugins/#full-access-to-this-computer). Solo en escritorio. |

## Instalar un plugin

1. Abre **Plugins** desde la barra izquierda. Usa los filtros para mostrar solo los **Paquetes**, los plugins **Revisados**, las **Actualizaciones** o los plugins que **Funcionan con este dron**.

2. Elige un plugin. El panel lista lo que puede hacer, lo más arriesgado primero.

3. Pulsa **Instalar**. El diálogo te pide que aceptes cada permiso que lista el plugin.

   - Los plugins de la comunidad piden marcar una casilla de riesgo.
   - Un plugin que puede volar el dron pide su propia marca. Consulta [Vuela el dron](https://docs.uavmatrix.com/es/mavcraft/plugins/#flies-the-drone).
   - Un plugin de acceso total pide marcar **Entiendo que este programa puede hacer todo lo que puede hacer mi cuenta de usuario**, en cada instalación y en cada actualización.

4. Usa lo que añade desde su página. Consulta [Lo que añade](https://docs.uavmatrix.com/es/mavcraft/plugins/#what-it-adds).

Para gestionar los plugins instalados, abre **App › Plugins**. Ahí puedes activar o desactivar un plugin, revertir una actualización, quitarlo, o pulsar **Todos los plugins desactivados** de una vez.

Nada se instala ni se actualiza por sí solo. Una actualización que añade un permiso vuelve a pedirte confirmación. Las actualizaciones esperan a que todos los drones estén desarmados.

## Lo que añade

La página de un plugin tiene una lista llamada **Lo que añade**. Cada elemento tiene un botón que lo usa, así no tienes que buscarlo en la app. Los botones funcionan mientras el plugin está activado.

| Elemento | Botón | Qué pasa |
| --- | --- | --- |
| Gadget | **Añadir a Volar** o **Mostrar** | Añade el gadget a la vista Volar, o muestra el que ya está allí. |
| Tema de color | **Usar** | Cambia la app al tema. También puedes elegirlo en **App › Apariencia › Tema del plugin**. |
| Diseño del HUD | **Usar en HUD** | Sustituye tu diseño del HUD para ese tipo de vehículo. **Restablecer** en el editor de diseño del HUD devuelve el predeterminado. |
| Capa de mapa | **Mostrar** u **Ocultar** | Muestra la capa en todos los mapas. También encontrarás las capas del plugin en **Mapa › Capas del plugin**. |
| Lista de comprobación previa | **Añadir a prevuelo** | Añade los elementos a tu lista de prevuelo. Pasan a ser tuyos, así que se quedan aunque quites el plugin. |
| Script Lua | **Instalar en el dron** | Copia el script a la controladora de vuelo (solo ArduPilot). Solo con todos los drones desarmados, tras una confirmación. |
| Comando | **Ejecutar** | Ejecuta un comando de Ctrl+K. Consulta [Comandos](https://docs.uavmatrix.com/es/mavcraft/plugins/#commands). |
| Reemplaza una vista | **Usar en lugar de Volar** (u otra vista) | Consulta [Vistas mostradas por un plugin](https://docs.uavmatrix.com/es/mavcraft/plugins/#views-shown-by-a-plugin). |
| Valor | (ninguno) | Un valor de un controlador de dispositivo. Consulta [Controladores de dispositivo](https://docs.uavmatrix.com/es/mavcraft/plugins/#device-drivers). |

### Temas

Un tema de plugin cambia los colores, y también puede cambiar tipos de letra, tamaños y formas en toda la app. Solo se aplica mientras su plugin está activado. En modo seguro, cuando el plugin está desactivado y tras **Todos los plugins desactivados**, la app vuelve a su aspecto sencillo.

Mientras un tema de plugin está activo, la [franja de seguridad](https://docs.uavmatrix.com/es/mavcraft/plugins/#the-safety-strip) aparece en la parte inferior de la ventana.

### Comandos

Los plugins pueden añadir comandos en tres sitios:

- **Ctrl+K**, la paleta de comandos;
- el **menú del clic derecho de cada mapa**, con el lugar donde hiciste clic;
- el **menú de un vehículo**, con ese vehículo.

Cada comando muestra el nombre del plugin. Un comando no puede hacer nada que el plugin no pueda ya hacer: cada llamada que realiza se comprueba con sus permisos. Si un comando necesita el gadget del plugin y no se muestra ninguno, MavCraft te indica que primero muestres el gadget.

Algunos plugins ejecutan una página sin ventana mientras están activados, así que sus comandos funcionan sin un gadget. Eso es el permiso **Ejecutar en segundo plano**.

### Propuestas

Un plugin puede sugerir cambios de parámetros o una misión. Nunca los escribe. Recibes una tarjeta que indica lo que sugiere el plugin:

1. Pulsa **Revisar**. Los cambios pasan a **Parámetros**, o la misión a **Plan**, como ediciones sin guardar marcadas con el nombre del plugin.
2. Revísalos. Cámbialos o descártalos como quieras.
3. Solo tu **Escribir** envía algo al dron.

Pulsa **Descartar** para desechar la sugerencia.

### Vistas mostradas por un plugin

Un plugin con el permiso **Reemplazar vistas integradas** puede mostrar su propia página en lugar de Volar, Plan, Configuración, Params o Herramientas. Nada cambia hasta que pulses **Usar en lugar de Volar** (o la vista que indique) en la página del plugin.

La vista muestra entonces una barra arriba: **Mostrada por** el plugin, y **Usar vista integrada**. Un clic te devuelve a la vista integrada, y MavCraft recuerda tu elección para esa vista. La [franja de seguridad](https://docs.uavmatrix.com/es/mavcraft/plugins/#the-safety-strip) sigue abajo. No se reemplaza nada en modo seguro ni mientras el plugin está desactivado.

### Controladores de dispositivo

Un controlador lee un dispositivo conectado a un puerto serie de este ordenador, a un socket UDP o a una conexión TCP. En la página del plugin, bajo **Puerto del dispositivo**:

1. Elige el puerto (y la velocidad, si es serie), o escribe la dirección del dispositivo.
2. Pulsa **Iniciar**.

La página muestra si se está ejecutando, cuántos valores por segundo lee, sus valores y su último error. Los valores numéricos también aparecen en **Estado** bajo **Valores de complementos**, en el selector de valores de los gadgets (Valores rápidos, cuadrantes, barras) y en las reglas de aviso, con nombres como "Distancia (Sensor de línea)".

Un controlador no puede usar un puerto serie que utilice un enlace con un dron. Si falla, lo intenta de nuevo tres veces y después se queda detenido hasta que pulses **Iniciar**. Los controladores solo funcionan en ordenadores de escritorio.

## Etiquetas

Cada plugin lleva una de estas etiquetas.

| Etiqueta | Significado |
| --- | --- |
| **Oficial** | Creado por UAVmatrix. |
| **Comunidad** | Creado por otra persona y publicado en el registro mediante una solicitud de cambios. UAVmatrix no lo ha probado a fondo. Su instalador te pide marcar una casilla de riesgo. Pruébalo primero en el simulador. |
| **Revisado** | Un plugin de la comunidad cuya versión actual ha leído un mantenedor. No es una garantía de que sea seguro para volar. |
| **Sin verificar** | Cargado desde una carpeta de tu ordenador, no desde el registro. Consulta [Plugins sin verificar](https://docs.uavmatrix.com/es/mavcraft/plugins/#unverified-plugins). |

Dos etiquetas rojas te advierten de lo que puede hacer un plugin:

- **Vuela el dron**: puede enviar comandos de vuelo. Consulta [Vuela el dron](https://docs.uavmatrix.com/es/mavcraft/plugins/#flies-the-drone).
- **Acceso total a este ordenador**: ejecuta su propio programa. Consulta [Acceso total a este ordenador](https://docs.uavmatrix.com/es/mavcraft/plugins/#full-access-to-this-computer).

## Permisos

El diálogo de instalación enumera todos los permisos antes de que aceptes. Una actualización que añada uno vuelve a preguntar.

| Permiso | En el diálogo | Qué permite al plugin | Riesgo |
| --- | --- | --- | --- |
| `telemetry.read` | Leer telemetría | Leer la posición, altura, velocidad, batería y modo de tus drones, y los valores de los controladores de dispositivo en ejecución. | Bajo |
| `gadget` | Añadir gadgets | Añadir gadgets a la vista Volar y guardar sus ajustes junto con tu diseño. | Bajo |
| `notify` | Mostrar mensajes | Mostrar avisos emergentes breves con su nombre, hasta 6 por minuto. | Bajo |
| `storage` | Guardar sus propios ajustes | Guardar un pequeño almacén en este ordenador, hasta 256 KB. | Bajo |
| `net` | Acceder a Internet | Obtener direcciones https, solo de los servidores que enumera. Un paquete lo usa para las teselas del mapa. | Medio |
| `service` | Ejecutarse en segundo plano | Ejecutar una página sin ventana mientras el plugin está activado. | Medio |
| `params.propose` | Proponer cambios de parámetros | Leer los parámetros del dron y sugerir nuevos valores. No se escribe nada hasta que pulses Escribir. | Medio |
| `mission.propose` | Proponer misiones | Leer el plan y sugerir una misión. No se envía nada hasta que pulses Escribir. | Medio |
| `ui.replace` | Reemplazar vistas integradas | Mostrar su propia página en lugar de una vista integrada, solo después de que lo actives. | Medio |
| `local.server` | Escuchar en este ordenador | Escuchar en 127.0.0.1, solo para programas de este ordenador. Lo usa el Agent MCP. | Medio |
| `device.port` | Usar un puerto de dispositivo | Leer y escribir en el único puerto que eliges en su página. Sin drones, archivos ni Internet. Solo controladores. | Alto |
| `vehicle.scripts` | Colocar scripts Lua en el dron | Ofrecer scripts Lua que puedes instalar en la controladora de vuelo, solo cuando pulses Instalar con todos los drones desarmados. | Alto |
| `flight.command` | Volar el dron | Enviar comandos de vuelo a través de la compuerta de comandos, solo a los drones que permitas. Se muestra con la insignia roja **Vuela el dron**. | Alto |
| `system.full` | Acceso total a este ordenador | Ejecutar su propio programa con los derechos de tu cuenta de usuario. MavCraft no puede limitar lo que hace. | Completo (por encima de alto) |

No hay ningún permiso para mensajes MAVLink sin procesar, para armar fuera de la compuerta de comandos, para escribir parámetros sin tu intervención, para enlaces de conexión ni para archivos. El puerto de un controlador es el que eliges tú, nunca un enlace con un dron.

## Vuela el dron

Un plugin con el permiso `flight.command` lleva una insignia roja **Vuela el dron** en su ficha, en su diálogo de instalación y en la lista de plugins. Su diálogo de instalación pide una marca adicional.

- **Solo mediante la compuerta de comandos.** El plugin envía peticiones tipificadas, como despegar, ir a un punto, orbitar, regresar o aterrizar. MavCraft comprueba cada una según el tipo de dron, su estado y tus límites, y su supervisor vigila la tarea. El plugin nunca envía comandos directamente al dron.
- **Nada vuela hasta que lo permitas.** Instalar no concede nada. En la página del plugin, bajo **Acceso de vuelo**, elige para cada dron: **No (solo ver)**, **Preguntar en cada tarea** (cada tarea espera a que la apruebes en la barra superior) o **Sin preguntar**. Elige **Esta sesión** o **Siempre**.
- **Deténlo cuando quieras.** **Revocar** (por dron, o **Revocar todo**) detiene de inmediato las tareas del plugin; los drones se mantienen. **Detener** en la barra superior o en la franja de seguridad hace lo mismo. Desactivar el plugin, quitarlo, actualizarlo y **Todos los plugins desactivados** también detienen sus tareas.
- **Tú siempre tomas el control.** Si cambias el modo, mueves las palancas o pulsas Intro, la tarea suelta ese dron de inmediato.
- **Solo simuladores.** En esta versión se rechaza cualquier dron real, lo que tú permitas. Un plugin sin verificar solo puede volar simuladores.

Los límites que debe respetar un plugin, como la altitud máxima y la distancia máxima, son los de **App › Plugins › Límites para plugins que vuelan**. Se aplican a todos los plugins que vuelan, incluido el Agent MCP. Cada petición, rechazo y comando se escribe en `plugin-flight-audit.jsonl` en la carpeta de registros.

Para el Agent MCP, consulta [Control de agentes (MCP)](https://docs.uavmatrix.com/es/mavcraft/plugins/agent-control/).

## Acceso total a este ordenador

Un plugin de acceso total ejecuta su propio programa en tu ordenador, con los derechos de tu cuenta de usuario. Puede leer, cambiar y enviar tus archivos, usar la red y los dispositivos, y hacer todo lo que puedes hacer tú. MavCraft no puede aislarlo. Por eso:

- lleva la etiqueta roja más grande, **Acceso total a este ordenador**, en su ficha, en su página y en **App › Plugins**;
- el diálogo de instalación te pide marcar **Entiendo que este programa puede hacer todo lo que puede hacer mi cuenta de usuario**, en cada instalación y en cada actualización;
- en el registro debe ser de **código abierto**, su programa se **compila desde su código fuente por el registro**, y **cada versión es revisada** por un mantenedor. MavCraft se niega a instalar uno que no esté revisado;
- MavCraft comprueba que el programa es el que firmó el registro antes de cada inicio. Si lo han modificado, no se inicia.

Sus comandos de vuelo siguen pasando solo por la compuerta de comandos, y solo a los drones que permitas.

En la página del plugin, bajo **Programa**, ves si se está ejecutando, cuántas veces se ha reiniciado tras un fallo, y su registro. **Detener** lo mantiene parado hasta que pulses **Iniciar**. Si se cae tres veces seguidas, se queda detenido hasta que pulses **Iniciar**.

Nunca se ejecuta en modo seguro. **Todos los plugins desactivados**, desactivarlo, quitarlo, actualizarlo o revertirlo, un bloqueo desde el registro y cerrar MavCraft lo detienen, junto con todo lo que haya iniciado. Los plugins de acceso total solo funcionan en ordenadores de escritorio.

Instálalo solo si confías en su autor y necesitas lo que hace.

## La franja de seguridad

Mientras un tema de plugin está activo, una vista es mostrada por un plugin, o un plugin vuela, MavCraft mantiene una franja fina en la parte inferior de la ventana. Ningún plugin puede taparla ni cambiar su estilo. Muestra:

- cuántos drones están armados;
- la alarma crítica o el failsafe más reciente;
- qué plugin está volando, con **Detener**;
- **Usar vista integrada** cuando un plugin muestra una vista;
- **Todos los plugins desactivados**, que te pide confirmar en la propia franja.

## Firmas y comprobaciones

Los plugins del registro se comprueban antes de instalarse.

- **Lista firmada.** El registro publica su lista de plugins (`index.json`) con una firma Ed25519. MavCraft incluye las claves públicas del registro. Una lista que ninguna de esas claves verifica se rechaza, incluida una copia en caché.
- **Comprobación del paquete.** Un paquete descargado debe coincidir con el tamaño y el hash SHA-256 que indica la lista firmada. Si no coincide, MavCraft no lo descomprime.
- **Comprobación de archivos.** La lista firmada también contiene el SHA-256 de cada archivo del paquete. Tras descomprimirlo, no puede faltar, cambiar ni sobrar nada. No se puede instalar un plugin de acceso total sin esta lista.
- **Comprobación del manifiesto.** El `plugin.toml` del paquete debe coincidir exactamente con la entrada firmada, incluidos sus permisos, los servidores a los que puede acceder y sus gadgets.
- **Descompresión segura.** Los archivos se descomprimen en una carpeta nueva. Las rutas que saldrían fuera de esa carpeta, y los enlaces, se rechazan.
- **Lista de bloqueo.** El registro puede bloquear un plugin. Entonces MavCraft lo desactiva: un plugin que puede volar se detiene de inmediato, y los demás en el siguiente desarme. Un plugin bloqueado no se puede volver a activar.

Los plugins cargados desde una carpeta no están firmados por el registro, así que siempre son **Sin verificar**.

## Plugins sin verificar

Un plugin cargado desde una carpeta de tu ordenador solo se ejecuta con un simulador, la demo o la reproducción de un registro. Para dejarlo funcionar con drones reales, activa **Plugins sin verificar en drones reales** en **App › Plugins**. Desactívalo cuando ya no lo necesites.

Dos cosas nunca cambian con ese interruptor:

- Un plugin sin verificar solo puede volar simuladores.
- El programa de un plugin de acceso total sin verificar solo se inicia si activas **Ejecutar plugins con acceso total sin verificar** en **App › Plugins**, y nunca mientras haya un dron real conectado. Ese interruptor es para desarrolladores de plugins.

## El entorno aislado

El código de los plugins no se ejecuta en la ventana principal de MavCraft.

- La página de un plugin de interfaz se muestra en un marco aislado. No tiene cookies, almacenamiento local, acceso a los componentes internos de la app ni acceso a la ventana de MavCraft.
- Solo puede cargar sus propios archivos. No puede abrir conexiones de red ni marcos por su cuenta.
- Cada llamada a MavCraft pasa por un intermediario, que la comprueba con los permisos que aceptaste. Un plugin desactivado no recibe nada.
- El acceso a la red solo pasa por MavCraft, solo a los servidores que enumera el plugin, y solo por https.
- Un controlador de dispositivo se ejecuta en un intérprete dentro de MavCraft con límites de CPU y memoria. Solo recibe su puerto.

## Modo seguro

Para ejecutar MavCraft con todos los plugins desactivados, inícialo con la opción `--no-plugins`. También puedes pulsar **App › Plugins › Todos los plugins desactivados** mientras MavCraft está abierto. No se ejecuta nada hasta que vuelvas a activar los plugins: ni gadgets, temas, vistas reemplazadas, controladores, programas ni tareas de vuelo. La página Plugins muestra un aviso cuando MavCraft se inició en modo seguro.

## Buenas prácticas

- Instala solo lo que necesitas, y lee los permisos antes de aceptar.
- Prefiere un paquete o un plugin revisado cuando haya opción.
- Prueba un plugin de la comunidad o sin verificar primero en el simulador o en la demo.
- Mantén desactivados **Plugins sin verificar en drones reales** y **Ejecutar plugins con acceso total sin verificar**, salvo que tengas un motivo para activarlos.
- Informa de un plugin dañino en el [registro de plugins](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Plugins de ejemplo

El [registro de plugins](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) tiene un ejemplo de cada tipo. Cárgalo con **Plugins › Cargar desde carpeta…** para ver lo que hace.

| Ejemplo | Muestra |
| --- | --- |
| Vigilancia de lluvia | Un gadget con una previsión de lluvia y un aviso. Consulta [Vigilancia de lluvia](https://docs.uavmatrix.com/es/mavcraft/plugins/rain-watch/). |
| Paquete de campo | Un tema, un diseño del HUD, capas de mapa, una lista de comprobación y un script Lua. |
| Comandos rápidos | Comandos en Ctrl+K y en los menús del mapa y del vehículo, con propuestas de parámetros y misiones. |
| Cabina sencilla | Una cabina con números grandes que puedes usar en lugar de la vista Volar. |
| Orbitar aquí | Un plugin que vuela: hace orbitar un simulador alrededor de donde está. |
| Sensor de línea | Un controlador de dispositivo para un sensor de distancia serie. |
| Hola (acceso total) | Un programa de acceso total que muestra un aviso cuando un dron sube por encima de 10 m. |

## Páginas de esta sección

- [Control de agentes (MCP)](https://docs.uavmatrix.com/es/mavcraft/plugins/agent-control/): el plugin Agent MCP, que permite a agentes de IA volar simuladores.
- [Vigilancia de lluvia](https://docs.uavmatrix.com/es/mavcraft/plugins/rain-watch/): el plugin oficial de ejemplo.
- [Crear un plugin](https://docs.uavmatrix.com/es/mavcraft/plugins/developers/): cómo escribir un plugin de cada tipo, probarlo y publicarlo en el registro.

Source: https://docs.uavmatrix.com/es/mavcraft/plugins/
