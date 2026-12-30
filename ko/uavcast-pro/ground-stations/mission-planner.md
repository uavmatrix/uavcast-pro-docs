# Mission Planner

> UDP 14550으로 Mission Planner에 UAVcast-Pro 드론을 연결하고, 정확한 GStreamer 소스로 HUD에 H.264 영상을 표시하세요. Windows 방화벽, 두 번째 카메라, 흔한 오류도 다룹니다.

Mission Planner는 UDP 포트 14550으로 UAVcast-Pro 텔레메트리를 받고, 포트 5600의 GStreamer 소스를 통해 HUD에 실시간 영상을 표시합니다. 텔레메트리는 클릭 한 번이면 되고, 영상은 파이프라인을 한 번 붙여넣으면 됩니다. Mission Planner가 이를 기억합니다.

## 시작하기 전에

- 드론에서 [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)에 이 PC의 IP 주소(4G에서는 VPN 주소)로 대상을 추가하고, **텔레메트리 사용**을 켜세요. 영상을 보려면 **영상 사용**도 켜세요.
- 카메라 스트리밍은 **카메라 → 카메라 설정**에서 켜져 있어야 합니다.
- Windows용 최신 Mission Planner. 명령 프롬프트에서 `ipconfig`로 이 PC의 IP를 찾으세요.

## 텔레메트리 연결

1. Mission Planner 오른쪽 위 모서리의 연결 드롭다운에서 **UDP**를 고르세요. 보드레이트는 무시됩니다.
2. **Connect**를 선택하세요.
3. 듣기 포트를 물으면 `14550`(또는 드론에서 설정한 **텔레메트리 포트**)을 그대로 두고 **OK**를 선택하세요.
4. Mission Planner가 파라미터를 내려받고, 드론이 지도에 나타납니다.

![UDP로 연결된 Mission Planner Flight Data 보기: 오른쪽 위 연결 상자에 UDP, 링크 UDP14550-1-QUADRO, DISCONNECT 버튼이 있고, HUD에 DISARMED, Unhealthy AHRS, GPS: No Fix가 표시됨](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*연결됨. 오른쪽 위 상자에 UDP와 링크 UDP14550-1-QUADRO가 표시되고, 버튼은 DISCONNECT로 바뀌었습니다. GPS가 없는 벤치 설정이라 HUD에 DISARMED, Unhealthy AHRS, GPS: No Fix가 표시됩니다.*

## HUD에 영상 표시

1. HUD(인공 수평선)을 오른쪽 클릭하고 **Video → Set GStreamer Source**를 선택하세요.

2. 이 파이프라인을 붙여넣고 **OK**를 선택하세요:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. 몇 초 안에 영상이 HUD 배경을 대신합니다. 비행 데이터는 그 위에 그대로 보입니다.

*Mission Planner 그림: HUD에서 마우스 오른쪽 버튼 메뉴의 영상이 강조되고, 하위 메뉴 항목 GStreamer 소스 설정이 있는 모습.*

*그림 Mission Planner, 간략히. (1) HUD 오른쪽 클릭, (2) Video, (3) Set GStreamer Source, 그다음 파이프라인 붙여넣기.*

Mission Planner는 HUD에 자체 GStreamer 사본을 쓰므로, 이를 위해 [Windows의 GStreamer](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/)를 따로 설치할 필요는 없습니다. Mission Planner가 GStreamer 다운로드를 제안하면 받으세요.

파이프라인 끝부분은 보여 준 그대로 유지하세요. Mission Planner가 화면을 그리려면 `video/x-raw,format=BGRA ! appsink name=outsink`가 필요합니다. 포트만 바꾸세요.

### 지연 줄이기

`rtpjitterbuffer`는 늦게 도착하는 패킷을 부드럽게 해 주지만, 약 200 ms의 지연을 감수해야 합니다. 링크가 좋다면 이를 줄일 수 있습니다:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

약한 4G 링크에서는 기본 지터 버퍼를 유지하세요. 화면이 덜 끊깁니다.

## Windows 방화벽에서 Mission Planner 허용

Mission Planner가 처음 네트워크를 듣기 시작하면 Windows가 묻습니다. **Private**과 **Public** 네트워크 모두에서 허용하세요. ZeroTier나 Tailscale 어댑터는 흔히 **Public**으로 분류되므로, Private만 체크하면 VPN이 차단됩니다.

프롬프트를 닫았다면, 관리자 PowerShell에서 포트를 여세요:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## 두 번째 카메라 (듀얼 스트림)

[듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)을 켜면 카메라 2는 **영상 포트 (카메라 2)** 설정으로 보내며, 기본값은 `5601`입니다. Mission Planner의 HUD는 소스를 하나만 보여 줍니다. 카메라 2가 필요할 때는 HUD 소스를 포트 5601로 바꾸거나, 별도의 GStreamer 창에서 카메라 2를 보세요. [Windows의 GStreamer](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/)를 참고하세요.

오디오(영상 포트 + 2)는 Mission Planner가 무시합니다. GStreamer로 재생하세요.

## 자주 생기는 문제

| 증상 | 원인과 해결 |
| --- | --- |
| Wi-Fi에서는 연결되는데 4G에서는 아무것도 없음 | 대상이 LAN IP를 쓰고 있습니다. 이 PC의 VPN IP를 쓰세요. |
| *No heartbeat packets received* | 드론이 이 PC로 보내지 않고 있습니다. IP가 틀렸거나, **텔레메트리 사용**이 꺼져 있거나, 방화벽이 UDP 14550을 막고 있습니다. |
| 텔레메트리는 되지만 HUD가 검은 화면 | 이 대상의 **영상 사용**이 꺼져 있거나, 카메라가 실행 중이 아니거나, UDP 5600이 막혀 있습니다. [Windows의 GStreamer](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/)로 시험하세요. |
| 영상이 멈추거나 회색으로 번짐 | 패킷 손실입니다. 드론에서 비트레이트를 낮추고 **스트림 복구 속도**를 15–30 프레임으로 설정하세요. |
| 다른 프로그램을 열면 영상이 멈춤 | UDP 포트 하나는 한 프로그램만 들을 수 있습니다. 5600도 쓰는 GStreamer 창이나 QGroundControl을 닫으세요. |

더 확인할 내용: [QGroundControl이나 Mission Planner에 영상이 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/)과 [지상국에 텔레메트리가 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/
