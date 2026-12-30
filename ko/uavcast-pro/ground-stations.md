# 지상국

> UAVcast-Pro에 지상국 대상을 추가해 MAVLink 텔레메트리(UDP 14550)와 H.264 영상(UDP 5600)을 Mission Planner, QGroundControl 또는 여러 PC로 보내세요.

대상은 UAVcast-Pro가 텔레메트리와 영상을 보낼 곳을 알려 줍니다. 각 대상은 IP 주소, 텔레메트리 포트, 영상 포트로 이루어집니다. UAVcast-Pro는 활성화된 모든 대상에 UDP로 동시에 보내므로, 노트북의 Mission Planner와 태블릿의 QGroundControl이 함께 드론을 받을 수 있습니다. 사이드바에서 **지상국**을 여세요.

![지상국 페이지: 대상 카드 두 개와 대상 추가 버튼](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*대상 카드 두 개입니다. 비활성화되고 비어 있는 카드와, 텔레메트리와 영상이 켜진 활성 대상입니다.*

## 대상 추가

1. **대상 추가**를 선택하세요. 새 카드가 나타납니다. (새로 설치하면 빈 카드가 이미 하나 있습니다.)
2. **이름**을 입력하세요(예: `Pilot laptop`).
3. 지상국 컴퓨터의 IPv4 주소를 **대상 IP 또는 호스트**에 입력하고 Enter를 누르세요. 녹색 체크 표시가 나오면 저장된 것입니다.
4. **텔레메트리 포트**(기본값 `14550`)와 **영상 포트**(기본값 `5600`)를 확인하세요. 지상국이 듣는 포트를 사용하세요.
5. **텔레메트리 사용**을 켜고, 영상을 원한다면 **영상 사용**도 켜세요.

모든 필드는 Enter를 누르거나 필드를 벗어날 때 저장됩니다. 저장 버튼은 없습니다. 텔레메트리 전송 경로는 몇 초 안에 변경을 반영합니다.

> **호스트 이름이 아니라 IPv4 주소를 쓰세요**
>
> **대상 IP 또는 호스트**라는 이름과 달리 UAVcast-Pro는 `192.168.1.20` 같은 IPv4 주소나 `10.147.17.5` 같은 VPN 주소만 받습니다. 호스트 이름은 *올바른 IPv4 주소를 입력하세요. 예: 192.168.1.10.*이라는 메시지와 함께 거부됩니다.

## 수신 IP 주소 선택

| 지상국의 위치 | 사용할 주소 |
| --- | --- |
| 드론과 같은 Wi-Fi 또는 이더넷 네트워크 | 지상국의 LAN 주소. 예: `192.168.1.20` |
| 어디서든, 4G/LTE 사용 | 지상국의 **VPN** 주소(자체 ZeroTier 또는 Tailscale 네트워크). [VPN](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)을 참고하세요. |
| 여러 대의 컴퓨터 | 컴퓨터마다 대상 하나씩. |

## 대상 설정

| 설정 | 기본값 | 값 | 참고 |
| --- | --- | --- | --- |
| **엔드포인트 사용** | 켬 | 켬, 끔 | 주 스위치입니다. 끄면 이 대상으로 가는 텔레메트리, 영상, 오디오가 멈추지만 설정은 유지됩니다. |
| **이름** | 비어 있음 | 최대 49자 | 카드와 대시보드에 표시됩니다. |
| **대상 IP 또는 호스트** | 비어 있음 | IPv4 주소 | 텔레메트리나 영상을 켜려면 먼저 필요합니다. |
| **텔레메트리 포트** | `14550` | 1–65535 | 지상국이 MAVLink를 듣는 UDP 포트입니다. |
| **영상 포트** | `5600` | 1–65535 | H.264 RTP 영상용 UDP 포트(카메라 1)입니다. |
| **영상 포트 (카메라 2)** | 비어 있음 = 영상 포트 + 1 | 1–65535 | [듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)을 켰을 때만 표시됩니다. |
| **영상 사용** | 끔 | 켬, 끔 | 이 대상으로 카메라 스트림을 보냅니다. |
| **텔레메트리 사용** | 끔 | 켬, 끔 | 이 대상으로 MAVLink를 보내고, 이 대상에서 오는 명령을 받습니다. |
| **읽기 전용** | 끔 | 켬, 끔 | **텔레메트리 사용**이 켜져 있어야 합니다. 지상국은 텔레메트리를 받지만 기체에서 아무것도 바꿀 수 없습니다. 지상국에서 오는 명령, 무장, 모드 변경, 파라미터 쓰기, 임무 쓰기, RC 오버라이드, 수동 조종은 모두 차단됩니다. 이는 UAVcast-Pro 6.5.3부터 적용되며, 이전 버전에서는 읽기 전용이 파라미터 쓰기를 차단하지 않습니다. |

카메라 페이지에서 **오디오를 지상국으로 전송**을 켜면, 오디오는 영상을 받는 모든 대상으로 **영상 포트 + 2**(예: `5602`)에 전송됩니다. [오디오](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/)를 참고하세요.

따라서 대상 하나는 영상 쪽 포트 세 개를 씁니다. **영상 포트**, +1(카메라 2), +2(오디오). 두 대상이 같은 컴퓨터를 가리키면 영상 포트를 3씩 떨어뜨리세요. 예: `5600`과 `5603`. [한 컴퓨터에 지상국 두 개](https://docs.uavmatrix.com/ko/guides/multiple-ground-stations/#3-two-stations-on-one-computer)를 참고하세요.

## 수신 측 설정

지상에서 사용하는 프로그램을 고르세요. 각 페이지에 정확한 설정, 방화벽 단계, 흔한 오류의 해결 방법이 있습니다.

| 지상국 | 텔레메트리 | 영상 | 페이지 |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | 5600의 GStreamer 소스 | [Mission Planner](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, 자동으로 연결 | 5600의 UDP h.264 | [QGroundControl](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android 태블릿 또는 휴대폰 | QGroundControl, UDP 14550 | 5600의 UDP h.264 | [Android 및 태블릿](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/android/) |
| Windows의 GStreamer | – | 5600에서 `gst-launch-1.0` | [Windows의 GStreamer](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/) |
| Linux의 GStreamer | – | 5600에서 `gst-launch-1.0` | [Linux의 GStreamer](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-linux/) |
| macOS의 GStreamer | – | 5600에서 `gst-launch-1.0` | [macOS의 GStreamer](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, 또는 드론에서 RTSP 가져오기 | – | SDP 파일 또는 8554의 RTSP | [VLC 및 RTSP](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### 드론이 보내는 데이터

| 스트림 | 형식 | 지상국의 포트 |
| --- | --- | --- |
| 텔레메트리 | UDP 위의 MAVLink | **텔레메트리 포트** (기본값 `14550`) |
| 카메라 1 영상 | UDP 위의 RTP에 담긴 H.264, payload type 96 | **영상 포트** (기본값 `5600`) |
| 카메라 2 영상 (듀얼 스트림) | UDP 위의 RTP에 담긴 H.264, payload type 96 | **영상 포트 (카메라 2)** (기본값은 영상 포트 + 1, `5601`) |
| 오디오 (선택 사항) | UDP 위의 RTP에 담긴 Opus, payload type 97, 48 kHz. [AAC](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/#aac)를 쓰면 payload type 98 | 영상 포트 + 2 (`5602`) |

드론이 모든 스트림을 대상으로 밀어 보냅니다. 드론에 연결할 필요는 없지만, 지상국의 방화벽이 UDP 패킷을 들여보내야 합니다.

## 여러 지상국

컴퓨터마다 대상을 하나씩 추가하세요. 두 지상국이 **같은** 컴퓨터에서 돌아간다면(예: QGroundControl과 로깅 도구), `14550`과 `14551`처럼 서로 다른 텔레메트리 포트를 주고, 각 앱을 자기 포트에 맞게 설정하세요.

관찰자, 페이로드 운영자, 두 번째 화면에는 **읽기 전용**을 사용하세요. 이들은 모든 것을 보지만 기체에 명령을 내릴 수는 없습니다.

## Fleet Manager에서 온 Direct link 승인

드론이 Fleet Manager와 페어링되어 있으면, MavCraft 지상국이 드론의 **Direct link**로 접속하도록 허용할 수 있습니다. 대기 중인 요청은 이 페이지의 **Direct link** 아래에 나타납니다. **Allow**를 선택하고 6자리 코드를 확인하면 승인됩니다. [Fleet Manager에 지상국 연결하기](https://docs.uavmatrix.com/ko/fleet-manager/connect-gcs/)를 참고하세요.

## 데이터가 흐르는지 확인

- [대시보드](https://docs.uavmatrix.com/ko/uavcast-pro/dashboard/)의 **지상국** 행에는 *전송 중 · 16 packets/s* 또는 *2곳으로 전송 중 · … packets/s*가 표시됩니다.
- **비행 컨트롤러 → 연결 → 연결 확인**에 각 대상과 패킷 속도가 나열됩니다.
- *1개 설정됨 · 비행 컨트롤러 대기 중*은 대상은 정상이지만 비행 컨트롤러에서 텔레메트리가 아직 오지 않는다는 뜻입니다.

읽기 전용 사용자는 이 페이지를 볼 수 있지만 바꿀 수는 없습니다.

## 문제 해결

- [지상국에 텔레메트리가 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/)
- [QGroundControl이나 Mission Planner에 영상이 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/
