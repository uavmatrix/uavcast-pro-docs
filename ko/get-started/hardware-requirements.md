# 하드웨어 요구 사항

> UAVcast-Pro와 호환되는 Raspberry Pi 또는 Linux 컴퓨터, 비행 컨트롤러, 카메라, 4G/LTE 모뎀과 배선, 전원, 저장 공간 요구 사항.

UAVcast-Pro는 어떤 MAVLink 비행 컨트롤러(ArduPilot 또는 PX4)에 연결된 64비트 Linux 동반 컴퓨터에서 실행됩니다. 영상을 보려면 카메라를, Wi-Fi 범위를 벗어나 비행하려면 4G/LTE 모뎀을 추가하세요. 가장 흔한 구성은 Pi 카메라와 USB 모뎀을 붙인 Raspberry Pi 4 또는 5입니다.

## 동반 컴퓨터

Raspberry Pi OS, Debian 또는 Ubuntu를 실행하는 **64비트** 보드나 PC에 UAVcast-Pro를 설치할 수 있습니다. CPU는 **arm64** 또는 **amd64 (x86-64)** 중 하나여야 합니다. 32비트 시스템(`armv7l`, `i686`)은 지원하지 않습니다.

| 보드 | 상태 | 비고 |
| --- | --- | --- |
| Raspberry Pi 5 | 지원 | 하드웨어 H.264 인코더가 없습니다. 영상은 소프트웨어로 인코딩되므로, 높은 해상도나 두 개의 스트림을 사용할 때는 카메라 페이지의 **시스템 부하** 표시를 확인하세요. |
| Raspberry Pi 4 | 지원, 권장 | CPU, 전력 소비, 가격의 균형이 좋습니다. RAM 2 GB 이상. |
| Raspberry Pi 3 / 3B+ | 지원 | 텔레메트리와 720p 스트림 하나에 충분합니다. 설치에 약 30분이 걸립니다. |
| Raspberry Pi Zero 2 W | 지원 | 가장 작고 가볍습니다. 설치에 약 30분이 걸리니 영상은 적당한 수준으로 유지하세요. |
| Raspberry Pi Compute Module 3+/4 | 지원 | 같은 모델의 Pi와 동일합니다. |
| NVIDIA Jetson, Orange Pi, Banana Pi 및 기타 arm64 보드 | 지원 | 제조사의 64비트 Ubuntu 또는 Debian 이미지를 사용하세요. UAVcast-Pro가 이런 보드를 인식하고 비행 컨트롤러용 시리얼 포트를 추천합니다. USB 카메라를 사용하세요(Raspberry Pi CSI 카메라는 Pi가 필요합니다). |
| x86-64 PC (Intel NUC, 미니 PC, 노트북) | 지원 | amd64 빌드를 사용합니다. USB 시리얼 어댑터는 `/dev/ttyUSB*` 또는 `/dev/ttyACM*`로 표시됩니다. |

보드에서 `uname -m`을 실행해 아키텍처를 확인하세요. 결과가 `aarch64` 또는 `x86_64`여야 합니다.

> **라즈베리 파이가 아닌 arm64 보드**
>
> Jetson, Orange Pi, Banana Pi 등 Raspberry Pi가 아닌 arm64 보드에는 UAVcast-Pro 6.5.3 이상이 필요합니다. 이전 설치 프로그램은 이런 보드에서 *Device is not a Raspberry Pi*라는 메시지와 함께 멈춥니다.

### 저장 공간

- 루트 디스크에 **최소 500 MB의 여유 공간**이 있어야 합니다. 그렇지 않으면 설치 프로그램이 중단됩니다. 실제로는 8 GB 이상의 카드가 최소이며, 드론에 영상을 녹화한다면 32 GB 이상을 사용하세요.
- 좋은 A1/A2 등급 microSD 카드를 사용하거나 SSD에서 부팅하세요. 녹화 파일은 USB 드라이브나 SSD에도 저장할 수 있습니다 ([녹화](https://docs.uavmatrix.com/ko/uavcast-pro/camera/recordings/) 참고).

> **라이선스는 저장 장치에 연결됩니다**
>
> UAVcast-Pro는 CPU 시리얼 번호와 부팅 디스크(SD 카드 또는 SSD)의 시리얼 번호로 장치를 식별합니다. 새 SD 카드로 바꾸면 새 장치로 간주됩니다. 먼저 이전 장치를 등록 해제하세요. [새 하드웨어로 라이선스 옮기기](https://docs.uavmatrix.com/ko/get-started/license-activation/#move-to-new-hardware)를 참고하세요.

### 전원

Raspberry Pi에는 Pi와 USB 포트에 연결한 모든 장치를 감당할 수 있는 안정적인 **5.1 V** 전원이 필요합니다. 4G 모뎀은 송신할 때 500 mA를 훨씬 넘게 소비할 수 있으며, USB 카메라를 붙이면 더 늘어납니다.

- Pi는 전체 부하를 감당할 수 있는 전용 5 V BEC나 레귤레이터로 전원을 공급하세요. 비행 컨트롤러의 TELEM 포트나 USB 포트로는 Pi에 전원을 공급할 수 없습니다.
- 모뎀 때문에 Pi의 전압이 떨어지면, 전원이 공급되는 USB 허브나 별도의 5 V 전원을 사용하세요.
- [대시보드](https://docs.uavmatrix.com/ko/uavcast-pro/dashboard/)의 **전원 공급** 항목을 확인하세요. *전압이 너무 낮습니다 - 더 강력한 전원 공급 장치를 사용하세요*는 지금 Pi의 전압이 부족하다는 뜻입니다. *감속됨 (발열 또는 전력)*은 CPU 속도가 제한되고 있다는 뜻입니다.

## 비행 컨트롤러

UAVcast-Pro는 **어떤 MAVLink 비행 컨트롤러**와도 동작합니다. ArduPilot(Copter, Plane, Rover, Sub)과 PX4를 지원하며, Pixhawk와 Cube 계열, Matek, Holybro, CUAV, mRo 및 그 밖의 대부분의 보드에서 쓸 수 있습니다. MAVLink 2를 권장합니다.

비행 모드 이름과 모드 버튼(비행 지도와 Fleet Manager)은 Copter, Plane, Rover, Sub에서 ArduPilot의 모드를 따릅니다. PX4 비행 컨트롤러에서도 텔레메트리, 영상, 지상국으로의 전송, 지도와 HUD는 같은 방식으로 동작합니다. PX4의 비행 모드는 지상국 소프트웨어에서 바꾸세요.

두 가지 방법 중 하나로 연결하세요:

| 링크 | 배선 | 사용할 때 |
| --- | --- | --- |
| **USB** | 비행 컨트롤러의 USB 포트에서 동반 컴퓨터로 USB 케이블을 연결합니다. | 가장 쉽습니다. 보드레이트를 설정할 필요가 없습니다. 짧고 품질 좋은 데이터 케이블을 사용하세요. |
| **UART / Serial** | TELEM 포트 TX → 컴퓨터 RX, RX → 컴퓨터 TX, GND → GND. 또는 USB-시리얼(FTDI) 케이블. | USB 포트를 다른 용도로 쓰고 있거나 설치를 더 깔끔하게 하고 싶을 때. 해당 포트에서 MAVLink를 켜세요: ArduPilot에서는 `SERIALx_PROTOCOL = 2`(MAVLink2), PX4에서는 `MAV_x_CONFIG`. |

**Raspberry Pi 전용:** GPIO UART는 `/dev/serial0`입니다(GPIO 14 TX, GPIO 15 RX). 설치 프로그램이 이 포트를 비행 컨트롤러가 쓸 수 있도록 비워 줍니다. 시리얼 로그인 콘솔을 끄고, Pi 3, 4, Zero 2 W에서는 Bluetooth를 UART에서 옮깁니다. 두 장치가 각자 전원을 쓰는 경우에는 비행 컨트롤러의 5 V 핀을 Pi에 절대 연결하지 마세요.

다른 보드에서는 보드의 UART(예: Jetson의 `ttyTHS*`, Orange Pi의 `ttyS*`)나 USB-시리얼 어댑터를 사용하세요.

| 비행 컨트롤러 TELEM 포트 | Raspberry Pi GPIO 헤더 |
| --- | --- |
| TX | GPIO 15 (RXD), 핀 10 |
| RX | GPIO 14 (TXD), 핀 8 |
| GND | GND, 예: 핀 6 |

TX는 항상 RX로 연결합니다. TELEM 포트의 5 V 핀은 연결하지 마세요.

UAVcast-Pro는 포트와 보드레이트를 자동으로 찾습니다. [비행 컨트롤러 연결](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/)을 참고하세요.

## 카메라

| 카메라 | 비고 |
| --- | --- |
| Raspberry Pi 카메라 모듈(v1, v2, v3, HQ, Global Shutter) 및 기타 libcamera CSI 카메라 | 지연 시간이 가장 짧습니다. Raspberry Pi 5와 Compute Module은 CSI 카메라 두 대를 동시에 사용할 수 있습니다. |
| Logitech C920 또는 C615 같은 USB(UVC) 웹캠 | 꽂으면 바로 사용할 수 있습니다. `/dev/video*`로 인식됩니다. |
| HDMI 소스(GoPro, 카메라 짐벌) | HDMI-CSI 변환기(CSI 카메라로 인식됨)나 USB HDMI 캡처 스틱(USB 카메라로 인식됨)을 통해 연결합니다. |
| RTSP를 지원하는 IP 카메라와 짐벌 | [네트워크 카메라](https://docs.uavmatrix.com/ko/uavcast-pro/camera/network-camera/)로 추가합니다. |
| GStreamer로 읽을 수 있는 그 밖의 장치 | [사용자 지정 파이프라인](https://docs.uavmatrix.com/ko/uavcast-pro/camera/custom-pipeline/)을 통해 연결합니다. |

카메라 두 대를 동시에 사용할 수 있습니다. RC 채널로 전환하거나 함께 스트리밍할 수 있습니다. [카메라 두 대와 RC 전환](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)을 참고하세요. 오디오는 USB 마이크나 내장 마이크가 있는 웹캠이면 모두 사용할 수 있습니다. [오디오](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/)를 참고하세요.

## 4G/LTE 모뎀

UAVcast-Pro는 두 종류의 USB 모뎀을 지원합니다:

| 유형 | 동작 방식 | 예 |
| --- | --- | --- |
| **HiLink** | 모뎀이 작은 라우터 역할을 합니다. 네트워크 카드(보통 `eth1` 또는 `usb0`)로 표시되며 스스로 연결됩니다. UAVcast-Pro에서 따로 설정할 것은 없습니다. | Huawei E3372**h** (HiLink 펌웨어), E8372, 웹 UI가 있는 대부분의 LTE USB 동글 |
| **기존 방식 (PPP)** | ModemManager와 NetworkManager가 관리합니다. UAVcast-Pro가 연결하고, APN을 찾아 연결이 끊기면 다시 연결합니다. | Huawei E3372**s** (스틱 펌웨어), USB 어댑터에 든 Quectel EC25 / EG25 / EM06과 Sierra Wireless 모듈 |

[ModemManager 지원 기기 목록](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/)에 있는 모뎀이라면 모두 기존 방식(PPP) 모뎀으로 동작해야 합니다. 지역에서 쓸 수 있는 데이터 요금제가 있는 SIM을 사용하고, 이동통신사가 외부에서 들어오는 트래픽을 막는지 확인하세요(VPN으로 우회할 수 있습니다). [이동통신 모뎀](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/cellular-modem/)을 참고하세요.

## 지상국 컴퓨터

Mission Planner, QGroundControl 또는 다른 MAVLink 지상국을 실행하는 컴퓨터라면 모두 사용할 수 있습니다. 기본값으로 텔레메트리는 UDP 14550으로, 영상은 UDP 5600으로 받습니다. Mission Planner에서 영상을 보려면 GStreamer를 설치해야 합니다. QGroundControl에는 GStreamer가 내장되어 있습니다.

Source: https://docs.uavmatrix.com/ko/get-started/hardware-requirements/
