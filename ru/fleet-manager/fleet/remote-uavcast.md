# Открытие UAVcast-Pro удалённо

> Доступ к настройкам UAVcast-Pro на дроне из любой точки через встроенный прокси Fleet Manager — без VPN и без проброса портов.

Вы можете изменять настройки UAVcast-Pro на дроне (камера, модем, наземные станции и т. д.), не находясь в одной сети с дроном. На [странице UAV](https://docs.uavmatrix.com/ru/fleet-manager/fleet/uav-details/) в карточке **UAVcast Application** есть кнопка **Open via Proxy**: она открывает дрон через зашифрованное соединение Fleet Manager — для любого дрона в сети, VPN не нужен. Используйте её для изменения настроек и базового управления.

Прокси доступен Owner и Admin. Fleet Manager отказывает в доступе роли Viewer с сообщением **Access denied. Only administrators can access UAVcast remotely.**

## Open via Proxy

1. На странице UAV нажмите **Open via Proxy**.
2. Прочтите диалог **Remote UAVcast Access via Proxy** и нажмите **Continue**.
3. UAVcast-Pro откроется в новой вкладке на странице **Application**. Войдите под пользователем UAVcast-Pro дрона: прокси не передаёт ваш логин Fleet Manager. (Дрон, на котором ещё нет пользователей UAVcast-Pro, откроется без входа.)

![Диалог Remote UAVcast Access via Proxy с перечнем недоступных функций](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Диалог Remote UAVcast Access via Proxy с перечнем недоступных функций WebSocket: телеметрия в реальном времени, статус соединения MAVLink и карта полёта.*

Прокси передаёт обычные запросы страниц, но не постоянные соединения. **WebSocket features unavailable** означает, что через него не работают:

- телеметрия и обновления в реальном времени
- статус соединения MAVLink
- карта полёта

На каждый запрос отводится 30 секунд. На медленном соединении большие страницы могут не загрузиться: появится **Request timed out. UAVcast may be unreachable.** Если дрон офлайн, вы увидите **Drone is offline. UAVcast interface is not available.**

> **Будьте осторожны с сетевыми настройками через прокси**
>
> Прокси работает через собственное интернет-соединение дрона. Если вы измените настройки модема, приоритет сети или VPN, и дрон потеряет интернет, прокси тоже перестанет работать, и для исправления понадобится локальный доступ.

Source: https://docs.uavmatrix.com/ru/fleet-manager/fleet/remote-uavcast/
