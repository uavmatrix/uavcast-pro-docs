# QGroundControl

> Windows, macOS, Linux의 QGroundControl에서 UAVcast-Pro 텔레메트리와 실시간 H.264 영상을 받으세요. UDP 14550 자동 연결, 포트 5600의 UDP h.264 영상 소스, 저지연 모드, 문제 해결을 다룹니다.

QGroundControl은 기본적으로 UDP 포트 14550에서 MAVLink를 기다리므로, 텔레메트리가 도착하는 순간 UAVcast-Pro 드론이 나타납니다. 영상은 한 번만 포트 5600의 영상 소스를 **UDP h.264 Video Stream**으로 설정하면 됩니다. QGroundControl에는 GStreamer가 내장되어 있어 따로 설치할 것이 없습니다. Windows, macOS, Linux에서 모두 같은 방법으로 동작하며, 태블릿은 [Android 및 태블릿](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/android/)을 참고하세요.

## 시작하기 전에

- 드론에서 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)에 이 컴퓨터의 IP 주소(4G에서는 VPN 주소)로 대상을 추가하고, **텔레메트리 사용**을 켜세요. 영상을 보려면 **영상 사용**도 켜세요.
- 카메라 스트리밍은 **카메라 → 카메라 설정**에서 켜져 있어야 합니다.
- [qgroundcontrol.com](https://qgroundcontrol.com/)의 QGroundControl.

## 텔레메트리

QGroundControl을 시작하세요. 첫 패킷이 도착하고 몇 초 안에 기체가 나타나며, 도구 모음에 비행 모드와 배터리가 표시됩니다.

![ArduPilot 기체에 연결된 QGroundControl Fly 보기: 도구 모음에 Not Ready와 Stabilize, 지도에 5개 웨이포인트 임무, 기체의 No GPS Lock for Vehicle 표시, 왼쪽 아래 모서리에 WAITING FOR VIDEO가 있는 영상 창](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*텔레메트리가 작동하는 모습입니다. 도구 모음에 기체 상태와 비행 모드(Not Ready, Stabilize)가 보입니다. GPS가 없는 벤치 설정이라 No GPS Lock for Vehicle이 표시됩니다. 아래의 영상 설정을 마치기 전까지 영상 창(왼쪽 아래)에는 WAITING FOR VIDEO가 표시됩니다.*

아무것도 나타나지 않나요? 자동 UDP 연결이 켜져 있는지 확인하세요: **Q** 아이콘 → **Application Settings**, 그다음 **AutoConnect to the following devices** → **UDP** 체크(기본값). QGroundControl 버전에 따라 AutoConnect 목록은 **Comm Links** 페이지나 **General** 페이지에 있습니다. 드론에서 14550이 아닌 **텔레메트리 포트**를 설정했다면 대신 링크를 추가하세요: **Application Settings** → **Comm Links** → **Add**를 선택하고, **UDP**를 고른 다음 설정한 포트를 입력하고 **Connect**를 선택하세요.

## 영상

1. 왼쪽 위 **Q** 아이콘 → **Application Settings**를 클릭하세요.
2. **Video** 페이지를 여세요. 이전 버전에서는 **General** 페이지의 **Video** 섹션입니다.
3. **Source**를 **UDP h.264 Video Stream**으로 설정하세요.
4. UDP 주소를 확인하세요. 기본값 `0.0.0.0:5600`은 포트 5600에서 듣는데, 이는 드론의 기본 **영상 포트**와 맞습니다. 드론에서 **영상 포트**를 바꿨다면 여기서도 그 포트를 쓰세요. 최신 버전은 이 칸을 **UDP URL**이라고 부르고, 이전 버전은 **UDP Port** 숫자를 보여 줍니다.
5. **Fly** 보기로 돌아가세요. 영상이 구석의 작은 창에 나타납니다. 창을 클릭하면 영상과 지도가 바뀝니다.

*QGroundControl 애플리케이션 설정 그림: 소스가 UDP h.264 Video Stream으로, UDP 주소가 0.0.0.0:5600으로 설정되고 저지연 모드가 켜진 영상 페이지.*

*그림 QGroundControl, 간략히. (1) Q 아이콘 → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) 포트 5600의 UDP URL.*

### 저지연 모드

같은 영상 설정에서 **Low Latency Mode**를 켜세요. 그러면 QGroundControl은 늦은 프레임을 버퍼에 쌓지 않고 버립니다. 링크가 좋으면 지연이 눈에 띄게 줄어듭니다. 약한 4G 링크에서는 화면이 끊겨 보일 수 있으니, 그러면 다시 끄세요.

## 방화벽

- **Windows**: Windows가 물으면 QGroundControl을 **Private**과 **Public** 네트워크에서 허용하세요. VPN 어댑터(ZeroTier, Tailscale)는 흔히 Public으로 분류됩니다. 포트를 직접 열려면 [Mission Planner: Windows 방화벽](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall)을 참고하세요. 같은 규칙이 적용됩니다.
- **macOS**: macOS가 물으면 QGroundControl의 들어오는 연결을 허용하세요.
- **Linux**: `ufw`가 활성화되어 있다면 `sudo ufw allow 14550/udp`와 `sudo ufw allow 5600:5602/udp`를 실행하세요.

## 두 번째 카메라와 오디오

QGroundControl은 영상 스트림을 하나만 재생합니다. [듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)을 켜면 카메라 2는 포트 5601로 갑니다. 보려면 UDP 포트를 `5601`로 바꾸거나, QGroundControl 옆의 GStreamer 창([Windows](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-macos/))에서 카메라 2를 여세요.

QGroundControl은 오디오를 무시합니다. 영상 포트 + 2(`5602`)의 오디오는 GStreamer로 재생하세요.

## 자주 생기는 문제

| 증상 | 원인과 해결 |
| --- | --- |
| *Waiting For Vehicle Connection* | 이 컴퓨터에 텔레메트리가 도착하지 않습니다. 대상 IP(4G에서는 VPN IP), **텔레메트리 사용**, 방화벽을 확인하세요. |
| 텔레메트리는 되지만 영상 창에 영상이 없다고 표시 | **영상 사용**이 꺼져 있거나, 카메라가 실행 중이 아니거나, 소스가 **UDP h.264 Video Stream**이 아니거나, UDP 5600이 막혀 있습니다. |
| 영상이 나타났다가 4G에서 멈춤 | 패킷 손실입니다. 드론에서 비트레이트를 낮추고, **스트림 복구 속도**를 15–30 프레임으로 설정하고, **Low Latency Mode**를 끄세요. |
| 기체가 두 번 나타남 | 대상 두 개가 이 컴퓨터를 가리키거나, 두 번째 링크가 자동 연결을 중복시킵니다. 하나를 제거하세요. |
| GStreamer 테스트를 시작하면 영상이 멈춤 | UDP 포트는 한 프로그램만 들을 수 있습니다. 둘 중 하나를 닫으세요. |

더 확인할 내용: [QGroundControl이나 Mission Planner에 영상이 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/qgroundcontrol/
