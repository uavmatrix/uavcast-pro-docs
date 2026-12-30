# Hardware compatível

> Placas, sistemas operacionais, controladores de voo, câmeras, modems LTE e receptores RTK compatíveis com o UAVcast-Pro v6: Raspberry Pi, Jetson e outras placas arm64, e PCs x86.

O UAVcast-Pro v6 roda em qualquer computador Linux de 64 bits que execute Raspberry Pi OS, Debian ou Ubuntu, em **arm64** ou **amd64** (placas arm64 diferentes de um Raspberry Pi só a partir do UAVcast-Pro 6.5.3). As tabelas abaixo listam o que é detectado e testado. Para fontes de alimentação, fiação e orientações de compra, veja [Requisitos de hardware](https://docs.uavmatrix.com/pt/get-started/hardware-requirements/).

## Computadores companheiros

| Placa | Arquitetura | Porta serial para TELEM | Observações |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | UART GPIO (`uart0`) | Melhor desempenho de vídeo. Precisa de refrigeração ativa para codificação contínua. |
| Raspberry Pi 4 | arm64 | UART GPIO | Escolha geral recomendada. |
| Raspberry Pi 3 | arm64 | UART GPIO | Adequada para telemetria e uma câmera em configurações moderadas. |
| Raspberry Pi Zero 2 W | arm64 | UART GPIO | Funciona, mas a instalação é lenta e o vídeo é limitado. Uma câmera, em baixa resolução. |
| Raspberry Pi Compute Module | arm64 | Depende da placa de expansão | Suporte do instalador corrigido na v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` no cabeçalho de 40 pinos | Câmeras USB. Câmeras CSI do Jetson não são tratadas pelo servidor de câmera; exigem um **Pipeline personalizado** escrito manualmente. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, depende do modelo | Câmeras USB. A UART pode precisar ser ativada na device tree. |
| Banana Pi e outras placas arm64 | arm64 | Depende do modelo | Câmeras USB. |
| Mini PC x86, Intel NUC, notebook | amd64 | Adaptador USB-serial | Câmeras USB. |

> **Placas arm64 que não são Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi e outras placas arm64 que não são Raspberry Pi precisam do UAVcast-Pro 6.5.3 ou posterior. Instaladores antigos param nelas com *Device is not a Raspberry Pi*.

**Somente Raspberry Pi:** câmeras CSI (rpicam/libcamera) exigem um Raspberry Pi. Em um Pi, o instalador ativa a UART, remove o console serial e, nos modelos Pi 3/4/Zero 2 W, desativa o Bluetooth para que a UART completa fique livre.

## Sistemas operacionais

| SO | Status |
| --- | --- |
| Raspberry Pi OS (64 bits) | Recomendado no Raspberry Pi. Necessário para câmeras CSI. |
| Debian (64 bits) | Suportado. |
| Ubuntu (64 bits), incluindo Ubuntu para Raspberry Pi | Suportado. Câmeras CSI em um Pi não funcionam no Ubuntu, porque a pilha de câmeras do Raspberry Pi não é empacotada; câmeras USB funcionam. |
| Qualquer SO de 32 bits | **Não suportado.** O instalador para com *No installation candidate*. |

## Controladores de voo

O UAVcast-Pro v6 funciona com qualquer controlador de voo MAVLink por USB ou porta TELEM: ArduPilot (Copter, Plane, Rover, VTOL e outros tipos de veículo) e PX4, em placas das famílias Pixhawk e Cube, Matek, Holybro, CUAV e outras. Os nomes dos modos de voo e os botões de modo no Mapa de Voo e no Fleet Manager seguem o ArduPilot; com PX4, altere os modos pela sua estação de controle terrestre.

## Câmeras

| Tipo | Exemplos | Observações |
| --- | --- | --- |
| CSI do Raspberry Pi | Camera Module 2 e 3, HQ Camera, outros sensores libcamera (imx219, imx708 …) | Raspberry Pi OS ou Debian. Duas câmeras CSI em placas com dois conectores (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 e a maioria das webcams UVC | Qualquer SO. |
| Câmeras de rede | Câmeras IP e gimbals com RTSP (H.264, H.265, MJPEG) | Adicionadas como [câmera de rede](https://docs.uavmatrix.com/pt/uavcast-pro/camera/network-camera/). |
| Outras fontes | Captura HDMI | Por meio de um **Pipeline personalizado**. |

Até duas câmeras, alternadas ou transmitidas ao mesmo tempo. Áudio de um microfone USB ou do microfone embutido de uma câmera.

## Modems LTE / 4G

| Tipo | Como funciona | Exemplos |
| --- | --- | --- |
| **HiLink** | O modem é um pequeno roteador e aparece como adaptador de rede (drivers `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradicional (PPP)** | Gerenciado pelo ModemManager; o UAVcast-Pro o conecta, escolhe o APN e reconecta | Huawei E3372s, módulos Quectel e Sierra Wireless em placas USB |

Modems tradicionais devem ser suportados pelo ModemManager: veja a [lista de dispositivos suportados pelo ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Escolha um modelo cujas bandas correspondam às da sua operadora.

## Receptores GPS RTK

As correções NTRIP exigem um receptor compatível com RTK (de fase de portadora) no controlador de voo, por exemplo módulos baseados no u-blox ZED-F9P, CubePilot Here3+ ou Septentrio Mosaic. Módulos de navegação padrão, como M8N, M9N ou M10, não conseguem usar correções RTK.

Source: https://docs.uavmatrix.com/pt/reference/supported-hardware/
