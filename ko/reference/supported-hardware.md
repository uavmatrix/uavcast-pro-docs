# 지원 하드웨어

> UAVcast-Pro v6와 호환되는 보드, 운영체제, 비행 컨트롤러, 카메라, LTE 모뎀, RTK 수신기: Raspberry Pi, Jetson 등 arm64 보드와 x86 PC.

UAVcast-Pro v6는 Raspberry Pi OS, Debian 또는 Ubuntu를 실행하는 64비트 Linux 컴퓨터라면 **arm64** 또는 **amd64**에서 모두 실행됩니다(Raspberry Pi가 아닌 arm64 보드는 UAVcast-Pro 6.5.3부터 지원합니다). 아래 표에는 감지되고 테스트된 항목이 정리되어 있습니다. 전원 공급, 배선, 구매 조언은 [하드웨어 요구 사항](https://docs.uavmatrix.com/ko/get-started/hardware-requirements/)을 참고하세요.

## 동반 컴퓨터

| 보드 | 아키텍처 | TELEM용 시리얼 포트 | 비고 |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | 영상 성능이 가장 좋습니다. 연속 인코딩에는 능동 냉각이 필요합니다. |
| Raspberry Pi 4 | arm64 | GPIO UART | 가장 무난하게 권장하는 선택입니다. |
| Raspberry Pi 3 | arm64 | GPIO UART | 적당한 설정이면 텔레메트리와 카메라 한 대에 충분합니다. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | 동작하지만 설치가 느리고 영상 성능이 제한적입니다. 카메라 한 대, 낮은 해상도에 적합합니다. |
| Raspberry Pi Compute Module | arm64 | 캐리어 보드에 따라 다름 | 설치 프로그램 지원은 v6.3.1에서 고쳐졌습니다. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | 40핀 헤더의 `ttyTHS*` | USB 카메라. Jetson CSI 카메라는 카메라 서버가 처리하지 않으므로, 직접 작성한 **사용자 지정 파이프라인**이 필요합니다. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | 모델에 따라 `ttyS*` | USB 카메라. 디바이스 트리에서 UART를 켜야 할 수 있습니다. |
| Banana Pi 및 기타 arm64 보드 | arm64 | 모델에 따라 다름 | USB 카메라. |
| x86 미니 PC, Intel NUC, 노트북 | amd64 | USB-시리얼 어댑터 | USB 카메라. |

> **라즈베리 파이가 아닌 arm64 보드**
>
> Jetson, Orange Pi, Banana Pi 등 Raspberry Pi가 아닌 arm64 보드에는 UAVcast-Pro 6.5.3 이상이 필요합니다. 이전 설치 프로그램은 이런 보드에서 *Device is not a Raspberry Pi*라는 메시지와 함께 멈춥니다.

**Raspberry Pi 전용:** CSI 카메라(rpicam/libcamera)에는 Raspberry Pi가 필요합니다. Pi에서는 설치 프로그램이 UART를 켜고 시리얼 콘솔을 제거하며, Pi 3/4/Zero 2 W에서는 UART 전체를 쓸 수 있도록 Bluetooth를 끕니다.

## 운영체제

| 운영체제 | 상태 |
| --- | --- |
| Raspberry Pi OS (64비트) | Raspberry Pi에서 권장합니다. CSI 카메라에 필요합니다. |
| Debian (64비트) | 지원합니다. |
| Raspberry Pi용 Ubuntu를 포함한 Ubuntu (64비트) | 지원합니다. Ubuntu에서는 Pi의 CSI 카메라가 동작하지 않습니다. Raspberry Pi 카메라 스택이 패키지로 제공되지 않기 때문입니다. USB 카메라는 동작합니다. |
| 모든 32비트 OS | **지원하지 않습니다.** 설치 프로그램이 *No installation candidate*라는 메시지와 함께 멈춥니다. |

## 비행 컨트롤러

UAVcast-Pro v6는 USB나 TELEM 포트를 통해 어떤 MAVLink 비행 컨트롤러와도 동작합니다. Pixhawk와 Cube 계열 보드, Matek, Holybro, CUAV 등에서 ArduPilot(Copter, Plane, Rover, VTOL 및 기타 기체 종류)과 PX4를 지원합니다. 비행 지도와 Fleet Manager의 비행 모드 이름과 모드 버튼은 ArduPilot을 따릅니다. PX4에서는 지상국에서 모드를 바꾸세요.

## 카메라

| 유형 | 예 | 비고 |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 및 3, HQ Camera, 기타 libcamera 센서(imx219, imx708 …) | Raspberry Pi OS 또는 Debian. 커넥터가 두 개인 보드(Pi 5, Compute Module)에서는 CSI 카메라 두 대를 쓸 수 있습니다. |
| USB (UVC) | Logitech C920, C615 및 대부분의 UVC 웹캠 | 모든 OS. |
| 네트워크 카메라 | RTSP를 지원하는 IP 카메라와 짐벌 (H.264, H.265, MJPEG) | [네트워크 카메라](https://docs.uavmatrix.com/ko/uavcast-pro/camera/network-camera/)로 추가합니다. |
| 기타 소스 | HDMI 캡처 | **사용자 지정 파이프라인**을 통해 연결합니다. |

카메라는 최대 두 대까지 지원하며, 전환하거나 동시에 스트리밍할 수 있습니다. 오디오는 USB 마이크나 카메라 내장 마이크로 받을 수 있습니다.

## LTE / 4G 모뎀

| 유형 | 동작 방식 | 예 |
| --- | --- | --- |
| **HiLink** | 모뎀은 작은 라우터이며 네트워크 어댑터로 표시됩니다(`cdc_ether`, `huawei_cdc_ncm`, `rndis_host` 드라이버). | Huawei E3372h, E8372h |
| **기존 방식 (PPP)** | ModemManager가 관리합니다. UAVcast-Pro가 연결하고, APN을 고르고, 다시 연결합니다. | Huawei E3372s, USB 캐리어 보드의 Quectel 및 Sierra Wireless 모듈 |

기존 방식(PPP) 모뎀은 ModemManager가 지원해야 합니다. [ModemManager 지원 기기 목록](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/)을 확인하세요. 이용하는 이동통신사의 주파수 대역과 맞는 모델을 고르세요.

## RTK GPS 수신기

NTRIP 보정 데이터를 쓰려면 비행 컨트롤러에 연결된 RTK(반송파 위상) 지원 수신기가 필요합니다. 예: u-blox ZED-F9P 기반 모듈, CubePilot Here3+, Septentrio Mosaic. M8N, M9N, M10 같은 일반 항법 모듈은 RTK 보정 데이터를 사용할 수 없습니다.

Source: https://docs.uavmatrix.com/ko/reference/supported-hardware/
