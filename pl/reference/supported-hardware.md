# Obsługiwany sprzęt

> Płytki, systemy operacyjne, kontrolery lotu, kamery, modemy LTE i odbiorniki RTK współpracujące z UAVcast-Pro v6: Raspberry Pi, Jetson i inne płytki arm64 oraz komputery x86.

UAVcast-Pro v6 działa na każdym 64-bitowym komputerze z Linuksem, na którym działa Raspberry Pi OS, Debian lub Ubuntu, na **arm64** lub **amd64** (płytki arm64 inne niż Raspberry Pi – od UAVcast-Pro 6.5.3). Poniższe tabele zawierają sprzęt, który jest wykrywany i testowany. Informacje o zasilaniu, okablowaniu i zakupach znajdziesz w [Wymagania sprzętowe](https://docs.uavmatrix.com/pl/get-started/hardware-requirements/).

## Komputery towarzyszące

| Płytka | Architektura | Port szeregowy dla TELEM | Uwagi |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Najlepsza wydajność wideo. Do ciągłego kodowania wymaga aktywnego chłodzenia. |
| Raspberry Pi 4 | arm64 | GPIO UART | Zalecany wszechstronny wybór. |
| Raspberry Pi 3 | arm64 | GPIO UART | Wystarczający do telemetrii i jednej kamery przy umiarkowanych ustawieniach. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Działa, ale instalacja trwa długo, a wideo jest ograniczone. Jedna kamera, niska rozdzielczość. |
| Raspberry Pi Compute Module | arm64 | Zależy od płytki nośnej | Obsługa instalatora naprawiona w v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` na 40-pinowym złączu | Kamery USB. Kamery CSI na Jetsonie nie są obsługiwane przez serwer kamer; wymagają ręcznie napisanego **Niestandardowego Pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, zależnie od modelu | Kamery USB. UART może wymagać włączenia w device tree. |
| Banana Pi i inne płytki arm64 | arm64 | Zależnie od modelu | Kamery USB. |
| Mini PC x86, Intel NUC, laptop | amd64 | Adapter USB-szeregowy | Kamery USB. |

> **Płytki arm64 inne niż Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi i inne płytki arm64, które nie są Raspberry Pi, wymagają UAVcast-Pro 6.5.3 lub nowszego. Starsze instalatory zatrzymują się na nich z komunikatem *Device is not a Raspberry Pi*.

**Tylko Raspberry Pi:** kamery CSI (rpicam/libcamera) wymagają Raspberry Pi. Na Pi instalator włącza UART, usuwa konsolę szeregową i, na Pi 3/4/Zero 2 W, wyłącza Bluetooth, aby cały UART był wolny.

## Systemy operacyjne

| System | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Zalecany na Raspberry Pi. Wymagany dla kamer CSI. |
| Debian (64-bit) | Obsługiwany. |
| Ubuntu (64-bit), w tym Ubuntu for Raspberry Pi | Obsługiwany. Kamery CSI na Pi nie działają na Ubuntu, ponieważ stos kamer Raspberry Pi nie jest spakowany; kamery USB działają. |
| Dowolny 32-bitowy system | **Nieobsługiwany.** Instalator zatrzymuje się z komunikatem *No installation candidate*. |

## Kontrolery lotu

UAVcast-Pro v6 współpracuje z każdym kontrolerem lotu MAVLink przez USB lub port TELEM: ArduPilot (Copter, Plane, Rover, VTOL i inne typy pojazdów) oraz PX4, na płytach z rodzin Pixhawk i Cube, Matek, Holybro, CUAV i innych. Nazwy trybów lotu i przyciski trybów na mapie lotu oraz w Fleet Manager odpowiadają ArduPilot; w przypadku PX4 zmieniaj tryby z poziomu stacji naziemnej.

## Kamery

| Typ | Przykłady | Uwagi |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 i 3, HQ Camera, inne sensory libcamera (imx219, imx708 …) | Raspberry Pi OS lub Debian. Dwie kamery CSI na płytach z dwoma złączami (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 i większość kamer internetowych UVC | Dowolny system. |
| Kamery sieciowe | Kamery IP i gimbale z RTSP (H.264, H.265, MJPEG) | Dodawane jako [kamera sieciowa](https://docs.uavmatrix.com/pl/uavcast-pro/camera/network-camera/). |
| Inne źródła | Przechwytywanie HDMI | Przez **Niestandardowy Pipeline**. |

Do dwóch kamer, przełączanych lub strumieniowanych jednocześnie. Audio z mikrofonu USB lub wbudowanego mikrofonu kamery.

## Modemy LTE / 4G

| Typ | Jak działa | Przykłady |
| --- | --- | --- |
| **HiLink** | Modem jest małym routerem i pojawia się jako karta sieciowa (sterowniki `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradycyjny (PPP)** | Zarządzany przez ModemManager; UAVcast-Pro łączy go, wybiera APN i łączy ponownie | Huawei E3372s, moduły Quectel i Sierra Wireless na nośnikach USB |

Modemy tradycyjne muszą być obsługiwane przez ModemManager: zobacz [listę urządzeń obsługiwanych przez ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Wybierz model, którego pasma pasują do twojego operatora.

## Odbiorniki GPS RTK

Poprawki NTRIP wymagają odbiornika z obsługą RTK (fazy nośnej) po stronie kontrolera lotu, na przykład modułów opartych na u-blox ZED-F9P, CubePilot Here3+ lub Septentrio Mosaic. Standardowe moduły nawigacyjne, takie jak M8N, M9N lub M10, nie mogą wykorzystywać poprawek RTK.

Source: https://docs.uavmatrix.com/pl/reference/supported-hardware/
