# Fleet Manager

> UAVmatrix Fleet Manager muestra cada dron UAVcast-Pro en un único mapa en vivo, con control remoto, misiones, conexiones con estaciones de control en tierra y roles de equipo.

UAVmatrix Fleet Manager es una aplicación web en [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) para operar muchos drones desde un solo lugar. Cada dron que ejecuta UAVcast-Pro puede vincularse a tu organización. Después, lo verás en un mapa en vivo, podrás abrir su terminal, enviarle comandos, subir misiones y enrutar su video y su telemetría a las estaciones de control en tierra que usan tus pilotos.

![Panel de Fleet Manager con tarjetas de estadísticas, lista de estado de UAV y actividad reciente](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Panel: tarjetas de estadísticas, la lista UAV Status y Recent Activity de varios miembros del equipo.*

## Qué puedes hacer con ella

[Añade tu primer dronVincula un dron UAVcast-Pro con un código de 8 dígitos en unos dos minutos.](https://docs.uavmatrix.com/es/fleet-manager/pair-uav/)[Sigue la flota en vivoCada dron en un solo mapa, con anillos de estado, una estela de 5 minutos y modo de seguimiento.](https://docs.uavmatrix.com/es/fleet-manager/map/)[Controla drones a distanciaModos de vuelo, armar y desarmar, misiones y calibración de prevuelo desde el navegador.](https://docs.uavmatrix.com/es/fleet-manager/fleet/remote-control/)[Conectar una estación de control en tierraVuela desde MavCraft por el enlace directo del dron, o desde QGroundControl o Mission Planner por tu propia VPN.](https://docs.uavmatrix.com/es/fleet-manager/connect-gcs/)[Invita a tu equipoRoles Owner, Admin y Viewer por organización.](https://docs.uavmatrix.com/es/fleet-manager/team/)[Planifica misionesDibuja puntos de ruta, guarda misiones para la organización y súbelas a cualquier dron.](https://docs.uavmatrix.com/es/fleet-manager/missions/)

## Cómo encaja todo

Fleet Manager nunca se comunica directamente con el controlador de vuelo. Eso lo hace UAVcast-Pro en la computadora de a bordo del dron, que mantiene una única conexión cifrada con Fleet Manager:

1. **Emparejamiento.** UAVcast-Pro pide a Fleet Manager un código de emparejamiento. Tú escribes el código en Fleet Manager. Luego, Fleet Manager entrega al dron su propio certificado de cliente.
2. **Canal de control.** El dron se conecta al broker MQTT de Fleet Manager sobre TLS, en el puerto **8883**, autenticado con ese certificado. La telemetría, los latidos (heartbeats), los comandos, las sesiones de terminal y el acceso remoto a la interfaz web de UAVcast-Pro viajan por esta conexión. Funciona a través de NAT y de redes celulares porque el dron siempre se conecta hacia afuera.
3. **Software de control en tierra (opcional).** Para volar también el dron desde software en tu propia computadora, MavCraft se conecta por el enlace directo del dron, y QGroundControl o Mission Planner por la VPN propia del dron. Fleet Manager no necesita nada de esto para mostrar y controlar el dron. Consulta [Conectar una estación de control en tierra](https://docs.uavmatrix.com/es/fleet-manager/connect-gcs/).

## Conceptos

| Término | Qué significa en Fleet Manager |
| --- | --- |
| **Organization** | Tu empresa o equipo. Los drones, las misiones y los miembros pertenecen a una organización. Cada usuario puede ser propietario de una organización y miembro de cualquier número de otras. |
| **UAV** | Un dron (o rover, bote u otro vehículo) que ejecuta UAVcast-Pro, vinculado a una organización a la vez. Fleet Manager lo identifica con un ID de dispositivo que UAVcast-Pro deriva del número de serie de la CPU y del disco de arranque de la computadora de a bordo, así que conserva su identidad tras los reinicios y los cambios de red. |
| **Pairing** | Vincular un UAV con una organización mediante un código de 8 dígitos que muestra UAVcast-Pro. El código es válido durante 5 minutos. |
| **Ground station (GCS)** | Una laptop o PC que ejecuta MavCraft, QGroundControl, Mission Planner o similar y recibe el video y la telemetría de un dron. Consulta [Conectar una estación de control en tierra](https://docs.uavmatrix.com/es/fleet-manager/connect-gcs/). |
| **Connect ID** | El código que identifica el enlace directo de un dron. Pégalo en MavCraft para volar el dron sin VPN. |
| **Roles** | **Owner**, **Admin** o **Viewer**, asignados por organización. Los Viewers pueden observar; los Admins y el Owner pueden vincular, controlar y configurar. Consulta [Roles y permisos](https://docs.uavmatrix.com/es/fleet-manager/team/roles-and-permissions/). |
| **Licenses and seats** | Cada UAV vinculado necesita una licencia activa de UAVcast-Pro que pertenezca a un miembro de la organización. Los miembros del equipo no consumen plazas. Consulta [Licencias](https://docs.uavmatrix.com/es/fleet-manager/licenses/). |
| **Status and alerts** | Avisos de en línea, fuera de línea, sin MAVLink y de GPS en el mapa y en la lista de flota, además de anuncios del sistema. Consulta [Indicadores de estado y notificaciones](https://docs.uavmatrix.com/es/fleet-manager/alerts-and-status/). |

## Qué necesitas

Fleet Manager está incluido con tu licencia de UAVcast-Pro: no hay suscripción aparte ni plazas adicionales.

> Fleet Manager está incluido con una licencia de UAVcast-Pro. Cada dron que vincules necesita una.
>
> [Comprar UAVcast-Pro](https://uavmatrix.com/es/checkout) · [Ver planes y precios](https://uavmatrix.com/es/products)

- Una cuenta de UAVmatrix (la misma que usas en [uavmatrix.com](https://uavmatrix.com/) para comprar licencias).
- Al menos una computadora de a bordo con UAVcast-Pro instalado y su licencia activada. Consulta [Instalación](https://docs.uavmatrix.com/es/get-started/installation/) y [Activa tu licencia](https://docs.uavmatrix.com/es/get-started/license-activation/).
- Conexión a internet en el dron, con HTTPS saliente (443) y TCP **8883** abiertos.

## Empieza aquí

1. [Configura tu organización](https://docs.uavmatrix.com/es/fleet-manager/set-up-organization/)
2. [Añade tu primer dron](https://docs.uavmatrix.com/es/fleet-manager/pair-uav/)
3. [Conecta una estación de control en tierra](https://docs.uavmatrix.com/es/fleet-manager/connect-gcs/)
4. [Invita a tu equipo](https://docs.uavmatrix.com/es/fleet-manager/team/)

Source: https://docs.uavmatrix.com/es/fleet-manager/
