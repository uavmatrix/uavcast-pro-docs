# UAVcast-Pro란?

> UAVcast-Pro는 Raspberry Pi나 Linux 동반 컴퓨터를 MAVLink 텔레메트리와 H.264 영상용 4G/LTE 링크로 바꿔 줍니다. Fleet Manager와 함께 동작하는 방식을 알아보세요.

UAVcast-Pro는 드론에 실린 동반 컴퓨터, 보통 Raspberry Pi에서 실행되는 소프트웨어입니다. 어떤 MAVLink 비행 컨트롤러(ArduPilot 또는 PX4)에서든 MAVLink를 읽고, 카메라 한두 대의 H.264 영상을 스트리밍하며, 두 데이터를 Wi-Fi, 이더넷 또는 4G/LTE 모뎀을 통해 지상국으로 보냅니다. 설정과 모니터링은 드론에서 실행되는 웹 인터페이스로 합니다.

UAVmatrix Fleet Manager는 UAVcast-Pro와 함께 쓰는 클라우드 대시보드입니다. UAVcast-Pro를 실행하는 드론을 Fleet Manager에 페어링하면 드론 플릿 전체를 하나의 지도에서 볼 수 있습니다. 원격 터미널을 열고, 미션을 계획하고, 포트 포워딩 없이 영상과 텔레메트리를 지상국으로 보낼 수 있습니다. Fleet Manager는 모든 UAVcast-Pro 라이선스에 포함되어 있습니다.

## 구성 요소의 연결 방식

```text
 Flight controller ──USB/UART──►  Companion computer running UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, camera server, modem,
 Camera(s) ──CSI/USB────────────►  │  VPN, NTRIP client, recorder, web UI
                                   │
                                   ├── UDP 14550 (telemetry) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   over LAN, VPN or 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (optional)
```

- **드론에서**: UAVcast-Pro가 비행 컨트롤러의 시리얼 포트를 관리하고, 추가한 모든 지상국으로 MAVLink를 전달합니다. 카메라 서버는 H.264로 인코딩한 영상을 같은 지상국으로 UDP를 통해 RTP로 보냅니다. 직접 추가하지 않는 한 들어오는 텔레메트리 연결을 받는 것은 없습니다.
- **드론과 지상 사이**: 로컬 네트워크에서는 지상국의 IP 주소만으로 충분합니다. 4G에서는 드론에 공인 주소가 없으므로 양쪽을 VPN에 연결해야 합니다. 모든 라이선스에 포함된 [Fleet Manager VPN](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)이 이 작업을 대신해 줍니다. UAVcast-Pro는 직접 운영하는 Tailscale이나 ZeroTier 네트워크에 참여할 수도 있습니다.
- **클라우드에서**: 페어링되면 드론은 인증서로 보호되는 MQTT 연결을 Fleet Manager로 계속 유지합니다. 연결은 드론에서 나가는 방향입니다. [Fleet Manager에 드론 페어링하기](https://docs.uavmatrix.com/ko/uavcast-pro/fleet-pairing/)를 참고하세요.

## 할 수 있는 일

| 영역 | 기능 | 페이지 |
| --- | --- | --- |
| 텔레메트리 | 비행 컨트롤러의 포트와 보드레이트를 자동으로 감지하고, MAVLink를 원하는 만큼의 지상국으로 전달합니다. 선택에 따라 읽기 전용 대상을 둘 수도 있습니다. | [비행 컨트롤러](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/), [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/) |
| 영상 | Raspberry Pi CSI 및 USB 카메라, RC 전환이나 듀얼 스트림을 쓰는 카메라 두 대, 오디오, 사용자 지정 GStreamer 파이프라인 | [카메라와 영상](https://docs.uavmatrix.com/ko/uavcast-pro/camera/) |
| 녹화 | 비행마다 영상과 텔레메트리를 드론에 기록하며, 비행 분석 재생기를 제공합니다 | [녹화](https://docs.uavmatrix.com/ko/uavcast-pro/camera/recordings/) |
| 비행 지도 | 실시간 지도, 조종석형 HUD, 무장과 무장 해제, RTL과 LOITER, 미션 계획기, MAVLink 검사기, 로그 분석 | [비행 지도](https://docs.uavmatrix.com/ko/uavcast-pro/flight-map/) |
| 연결 | 자동 APN을 쓰는 4G/LTE 모뎀, Fleet Manager VPN 또는 직접 운영하는 Tailscale이나 ZeroTier 네트워크, 동적 DNS, Wi-Fi와 모뎀 중 우선순위 | [연결](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/) |
| RTK | RTCM3 보정 데이터를 비행 컨트롤러로 보내는 NTRIP 클라이언트 | [NTRIP / RTK](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/ntrip-rtk/) |
| 사용자 지정 데이터 | 센서와 스크립트를 MAVLink로 연결하고 차트로 표시합니다 | [인젝터](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/injectors/), [데이터 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/data-streams/) |

## 준비물

- 64비트 Linux 동반 컴퓨터(arm64 또는 amd64). Raspberry Pi 3, 4, 5, Zero 2 W가 흔히 쓰입니다. x86 미니 PC도 쓸 수 있으며, NVIDIA Jetson, Orange Pi 등 다른 arm64 보드는 UAVcast-Pro 6.5.3부터 지원합니다. [하드웨어 요구 사항](https://docs.uavmatrix.com/ko/get-started/hardware-requirements/)을 참고하세요.
- MAVLink 비행 컨트롤러: ArduPilot 또는 PX4. 비행 모드 버튼은 ArduPilot의 모드 이름을 따릅니다.
- [UAVmatrix 스토어](https://uavmatrix.com/products/)에서 구매한 UAVcast-Pro 라이선스. [라이선스와 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)를 참고하세요.
- Wi-Fi 범위를 벗어나 비행하려면 4G/LTE 모뎀과 데이터 SIM이 필요합니다.

## 다음 단계

[빠른 시작새 Raspberry Pi에서 Mission Planner나 QGroundControl로 텔레메트리와 영상까지 진행합니다.](https://docs.uavmatrix.com/ko/get-started/quick-start/)[UAVcast-Pro 설치Raspberry Pi OS, Debian, Ubuntu(arm64 및 amd64)에서 명령 한 줄로 설치합니다.](https://docs.uavmatrix.com/ko/get-started/installation/)[라이선스 활성화장치에 활성화하고, 장치 슬롯을 확인하고, 라이선스를 새 하드웨어로 옮깁니다.](https://docs.uavmatrix.com/ko/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ko/get-started/overview/
