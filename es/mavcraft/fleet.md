# Flota

> Usa el panel Flota de la vista Volar de MavCraft GCS para seleccionar, dirigir y volar varios drones, liderar una formación y enviar un plan a toda la flota.

MavCraft GCS está en fase alfa. Espera errores y prueba con cuidado cualquier flujo de trabajo nuevo antes de depender de él.

El panel **Flota** muestra cada vehículo que has emparejado con MavCraft GCS. Selecciona uno o varios vehículos en él, y luego envíales órdenes, hazlos volar en formación o dales el mismo plan.

## El panel Flota

![El panel Flota en la vista Volar con cuatro vehículos: Copter 1 está ACTIVO y armado a 42 m con 76 % de batería; Copter 2 también está armado y seleccionado; Copter 3 está desarmado en LOITER con una advertencia de batería; Copter 4 está armado con un enlace desactualizado. La barra de comandos está en la parte inferior del panel](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Cada fila muestra un vehículo:

- Su nombre, con **ACTIVO** y una corona en el vehículo activo.
- Su modo de vuelo, su altitud sobre casa y su distancia a casa, o una advertencia como *Batería al 31 %*.
- **ARMADO** o **Desarmado**, su nivel de batería y un punto para el enlace: verde cuando los datos están al día, ámbar cuando están desactualizados y rojo cuando se ha perdido el enlace.

La cabecera del panel muestra cuántos vehículos están seleccionados, sobre el total.

## Seleccionar y activar un vehículo

- Haz clic en una fila para seleccionar ese vehículo. Mayús + clic o Ctrl + clic añade un vehículo a la selección.
- Haz doble clic en una fila, o pulsa Intro sobre ella, para hacer **activo** ese vehículo. El HUD, **Configuración** y **Parámetros** siguen al vehículo activo, salvo que mantengas el HUD en un vehículo con **Mantener el HUD en este vehículo**.
- **Seleccionar todos** elige todos los vehículos. **Borrar** vacía la selección.
- Con dos o más vehículos seleccionados, **Guardar como grupo** pone nombre a la selección. Los grupos guardados aparecen como chips encima de las filas: haz clic en un chip para seleccionar sus miembros, y usa su botón de borrar para eliminar el grupo.
- Haz clic con el botón derecho en una fila para abrir su menú.

![El menú del clic derecho para el Copter 2 en el panel Flota: Mostrar en el mapa, Activar, Mantener el HUD en este vehículo, Sígueme, Liderar una formación, Configuración, Parámetros, Vídeo, Nombre y color, Icono del vehículo, Etiquetas de vehículos, Grupos, Modo, Regreso al despegue, Aterrizar, Detener y mantener, Desconectar y Desvincular](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

El menú tiene estas acciones para un vehículo:

- **Mostrar en el mapa** centra el mapa en él y lo sigue.
- **Activar**, **Mantener el HUD en este vehículo**, **Configuración**, **Parámetros** y **Vídeo**.
- **Sígueme…** y **Liderar una formación**.
- **Nombre y color**, **Icono del vehículo**, **Etiquetas de vehículos** y **Grupos**.
- **Modo**, **Regreso al despegue**, **Aterrizar** y **Detener y mantener**, que actúan solo sobre este vehículo.
- **Desconectar** deja de escuchar al vehículo, pero lo mantiene emparejado. **Desvincular** lo quita de la flota.

## Enviar órdenes a la selección

La barra de comandos de la parte inferior del panel envía órdenes a los vehículos seleccionados. Si no hay nada seleccionado, envía a toda la flota, y la etiqueta lo indica (*Comando, los 4 vehículos*).

![La barra de comandos de la flota para dos vehículos seleccionados: botones Armar, Despegue, Misión, Modo, RTL, Aterrizar y Desarmar en una fila; debajo, un botón Formación y una barra roja Mantén para detener todos](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Los botones son **Armar**, **Despegue**, **Misión**, **Modo**, **RTL**, **Aterrizar** y **Desarmar**. **Modo** muestra primero los modos de vuelo que comparten todos los objetivos, y después los que solo tienen algunos.

Cada orden abre una vista previa antes de enviar nada. La vista previa indica qué pasa con cada vehículo, por ejemplo *Aterriza aquí desde 40 m*, y enumera cualquier vehículo que se omita y el motivo, como *Ya desarmado*. Puedes escalonar las altitudes, de modo que cada vehículo suba un escalón más que el anterior, y fijar un intervalo de inicio en segundos, para que los vehículos arranquen uno tras otro. Desliza para enviar.

**Mantén para detener todos** detiene en su sitio a todos los vehículos armados. Mantén pulsado durante un segundo.

## Vuelo en formación

Una formación tiene un líder y alas. El líder vuela como de costumbre, y las alas mantienen su posición alrededor de él.

![El cuadro Volar en formación con el Copter 1 como líder, la forma en V seleccionada, separación de 15 m y capas de altura de 5 m. El Copter 2 está marcado como ala en la capa 1 y 5 m más arriba; el Copter 3 está marcado pero no vuela; el Copter 4 no está marcado. Un deslizador en la parte inferior dice Desliza para iniciar con 1 ala](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Para iniciar una formación:

1. Selecciona los vehículos, dos o más, y elige **Formación** en la barra de comandos. O haz clic con el botón derecho en un vehículo y elige **Liderar una formación**.
2. Elige el **Líder**. El vehículo activo se elige primero.
3. Elige una forma: En V, Línea de frente, Columna, Escalón a la derecha, Escalón a la izquierda, Rombo, Cuadrado o Círculo.
4. Fija la **Separación**, de 5 a 200 m entre plazas vecinas, y las **Capas de altura**, de 0 a 20 m, para que ningún ala vuele a la misma altura.
5. Marca las alas. Un ala debe estar armada y volando, con posición, para unirse. Un vehículo que no está listo indica el motivo, como *No vuela*.
6. Desliza para iniciar.

Desde ese momento, las alas pasan a Guided y siguen la posición y el rumbo del líder. Volar hasta aquí, Misión, Mantener, la altitud y la velocidad enviadas al grupo van al líder, y las alas lo siguen. Regreso, Aterrizar y los cambios de modo van a todos los vehículos. Un ala sale de la formación cuando cambia su modo o cuando le envías una orden propia. Los aviones vuelan en un punto por delante de su plaza y aceleran o frenan para mantenerla.

**Detener** en la barra de formación, en el panel Flota, termina la formación, y las alas se quedan donde están hasta que les envíes una orden. Si se pierde el líder o se desarma, todas las alas mantienen su posición.

## Enviar un plan a una flota

En la vista Planificar, el botón **A la flota** de la barra de herramientas envía un plan a varios vehículos, cada uno con su propia ruta. Necesita dos o más vehículos en la flota.

![La barra de herramientas de la vista Planificar con las pestañas Misión, Geovalla y Rally, los botones Leer y Escribir, el botón A la flota con un icono de grupo, y un botón Volar parcialmente visible](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Cada vehículo recibe su propia copia del plan. Tú eliges cómo se reparten las rutas:

- **En paralelo** da a cada vehículo el plan completo, desplazado lateralmente respecto al siguiente, con un hueco entre las rutas.
- **Repartir líneas** reparte los puntos de ruta, de modo que cada vehículo vuela su propio tramo de líneas de levantamiento.

También puedes fijar el escalón de altura entre vehículos, el intervalo de inicio en segundos y la distancia mínima que deben mantener las rutas entre sí. Antes de enviar nada, MavCraft comprueba las rutas entre sí a lo largo del tiempo, y avisa si dos vehículos se acercan más de esa distancia.

## Añadir un dron

![La cabecera del panel Flota: el título Flota, un contador de 2 de 4 seleccionados, los enlaces Borrar y Seleccionar todo, un botón + Añadir, y los iconos de minimizar y de abrir en ventana](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Haz clic en **+ Añadir** en la cabecera del panel Flota para conectar un vehículo más junto a los que ya están conectados. Escribe su Connect ID, puerto UDP, dirección TCP o puerto USB. El mismo formulario se abre con **Añadir vehículo** en el panel Conexiones.

Los vehículos que MavCraft oye en un enlace pero que no están en la flota aparecen en **Nuevo vehículo detectado**. Solo los vehículos que añades reciben órdenes. Un vehículo que comparte ID de sistema con otro te pide que le des un ID nuevo.

## Minimizar y sacar en ventana

La cabecera del panel Flota tiene también dos botones:

- **Minimizar** mueve la flota a la navegación.
- **Abrir la flota en su propia ventana** muestra el panel en una ventana aparte. La selección y los ajustes de seguimiento se mantienen sincronizados entre la ventana principal y la ventana de Flota.

Para los controles de vuelo que actúan sobre los vehículos seleccionados, consulta [Controles de vuelo](https://docs.uavmatrix.com/es/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/es/mavcraft/fleet/
