# 네트워크 (IP) 카메라

> SIYI, ViewPro, Hikvision, Dahua, Axis 등의 RTSP IP 카메라나 짐벌을 UAVcast-Pro에 추가하고, H.264나 H.265 영상을 다시 인코딩하지 않고 지상국으로 보내세요.

네트워크 카메라는 RTSP로 Ethernet을 통해 영상을 보내는 IP 카메라나 짐벌입니다. SIYI와 ViewPro 짐벌, 열화상 카메라, Hikvision, Dahua, Axis 등의 보안 카메라가 여기에 해당합니다. UAVcast-Pro는 이 영상을 다른 카메라와 똑같이 처리합니다. 지상국 목록, 직접 링크, 실시간 미리보기, 녹화기로 보냅니다. 단독으로 쓸 수도 있고, [RC 전환과 듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)과 함께 쓰거나, USB나 CSI 카메라와 나란히 쓸 수도 있습니다.

H.264와 H.265 영상은 그대로 전달됩니다. 드론이 디코딩도 인코딩도 하지 않으므로 지연과 CPU 부하가 거의 늘지 않습니다.

네트워크 카메라를 쓰려면 UAVcast-Pro v6.6.7 이상 버전이 필요합니다.

## 카메라 연결하기

카메라를 드론의 Ethernet 포트나, 드론도 연결된 스위치에 꽂으세요. 드론과 카메라는 같은 서브넷의 주소를 가져야 합니다. 고정 IP 주소를 가진 카메라(예: `192.168.144.25`의 SIYI 짐벌)는 드론의 Ethernet 포트를 그 대역 안의 주소(예: `192.168.144.20`)로 설정해야 합니다.

NetworkManager를 쓰는 보드(Raspberry Pi OS 및 대부분의 다른 시스템)에서는 SSH로 한 번만 설정하세요:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

첫 번째 명령은 연결 이름을 나열합니다. 나머지 두 명령에서는 `eth0` 또는 `end0`에 해당하는 이름을 쓰세요.

> **카메라에 쓰는 Ethernet 포트만 해당**
>
> 이 명령은 Ethernet 포트에 게이트웨이 없이 고정 IP 주소를 부여합니다. 지금 이 포트로 드론이나 인터넷에 접속하고 있다면 그 연결이 끊깁니다. 인터넷을 4G 모뎀이나 Wi-Fi로 쓴다면 다른 것은 바뀌지 않습니다.

`ping 192.168.144.25`를 실행해 드론이 카메라에 닿는지 확인하세요.

## 카메라 추가하기

1. **카메라 → 카메라 설정**으로 가세요.
2. **CAM 1** 슬롯을 클릭하거나, 두 번째 카메라라면 **카메라 추가**를 클릭한 뒤 **네트워크 카메라 (RTSP)…**를 고르세요.
3. **카메라 모델**에서 카메라를 고르세요. 그러면 **카메라 주소**가 채워집니다. IP 카메라라면 `CAMERA-IP`를 카메라의 IP 주소로 바꾸세요. 목록에 카메라가 없다면 매뉴얼에 있는 RTSP 주소를 입력하세요.
4. 카메라가 로그인을 요구하면 **사용자 이름**과 **비밀번호**를 입력하세요.
5. **연결 테스트**를 선택하세요. 몇 초 뒤 **카메라가 응답합니다**와 함께 형식, 크기, 프레임 속도가 나타납니다. 문제가 있다면 무엇이 잘못됐는지와 무엇을 확인해야 하는지가 나타납니다.
6. **카메라 추가**를 선택하세요.

![카메라 주소, 사용자 이름, 저장된 비밀번호가 있고 H.264, 1280×720, 30 fps로 연결 테스트를 통과한 네트워크 카메라 대화상자](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*테스트를 통과하면 카메라가 보내는 내용이 보입니다. 이 카메라의 H.264 영상은 그대로 전달됩니다.*

스트림은 자동으로 시작합니다. 네트워크 카메라마다 카메라 슬롯 아래에 자신의 행이 있고, 주소, 상태, 보내는 내용이 표시됩니다. **편집**을 누르면 설정을 다시 엽니다.

![Gimbal과 Thermal 두 네트워크 카메라가 모두 실시간 상태이며, 각각 주소, 형식, 크기, 프레임 속도가 표시된 화면](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*듀얼 스트림으로 동작하는 네트워크 카메라 두 대. 녹색 점과 실시간 표시는 카메라가 보내고 있다는 뜻입니다.*

### 카메라 주소

**카메라 모델**이 알고 있는 주소입니다. 많은 카메라는 전체 크기의 메인 스트림과 더 작은 서브 스트림을 가집니다. 4G에서는 서브 스트림이 더 나은 선택인 경우가 많습니다.

| 카메라 | 주소 |
| --- | --- |
| SIYI A8 mini, ZR10 외 | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (열화상), `/video2` (주간) |
| ViewPro (T 시리즈) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (서브 스트림: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (서브 스트림: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (서브 스트림: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

이 주소들은 제조사의 기본 주소입니다. 설정을 바꾸었거나 다른 펌웨어를 쓰는 카메라는 다른 주소를 쓸 수 있습니다. 정확한 주소는 카메라 매뉴얼이나 카메라 자체의 설정 화면에 나와 있습니다.

## 그대로 전달 또는 다시 인코딩

**영상** 아래에서 카메라 영상을 드론이 어떻게 처리할지 고릅니다:

| 선택 | 동작 | 사용할 때 |
| --- | --- | --- |
| **그대로 전달** (기본값) | 영상은 카메라가 보낸 그대로 지상국에 전달됩니다. 지연이 가장 짧고 CPU 부하도 거의 없습니다. | 대부분의 경우입니다. 크기, 프레임 속도, 비트레이트는 카메라에서 설정하세요. |
| **드론에서 다시 인코딩** | 드론이 영상을 디코딩한 뒤, 카메라 페이지에서 고른 **해상도**, **프레임 속도**, **비트레이트**로 H.264에 다시 인코딩합니다. 화면을 뒤집거나 회전할 수도 있습니다. CPU를 쓰고 지연이 조금 늘어납니다. | 카메라 비트레이트가 링크에 비해 너무 높은데 카메라에서 낮출 수 없거나, 지상국이 H.265를 재생하지 못할 때. |

카메라 영상을 그대로 전달하는 동안에는 드론이 영상을 바꾸지 않으므로, 카메라 페이지에서 **해상도**, **프레임 속도**, **비트레이트**, 뒤집기와 회전 설정이 숨겨집니다. **드론에서 다시 인코딩**을 고르면 다시 나타납니다.

영상은 다음 두 경우에 항상 다시 인코딩됩니다:

- 카메라가 MJPEG를 보내는 경우. 드론이 이를 H.264로 인코딩합니다. 카메라가 H.264나 H.265를 보낼 수 있다면, CPU를 아끼기 위해 카메라에서 그쪽을 고르세요.
- [RC 전환](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)을 쓰는 카메라 두 대. 전환에는 하나로 맞춘 영상이 필요합니다. 듀얼 스트림에서는 각 카메라가 그대로 전달됩니다.

### H.265 카메라

H.265는 H.265 그대로 전달되므로, 수신 측도 이를 받을 준비가 되어 있어야 합니다:

- **MavCraft GCS**는 같은 포트에서 H.264와 H.265를 모두 재생합니다. 바꿀 것은 없습니다.
- **QGroundControl**: **Source**를 **UDP h.264 Video Stream** 대신 **UDP h.265 Video Stream**으로 설정하세요. [QGroundControl](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/qgroundcontrol/)을 참고하세요.
- **Mission Planner**: HUD를 오른쪽 클릭하고 **Video → Set GStreamer Source**를 고른 뒤 이 파이프라인을 입력하세요. [Mission Planner](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/)를 참고하세요.

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

일부 브라우저는 H.265를 재생하지 못합니다. 이때 실시간 미리보기는 검은 화면으로 남고, 카메라 페이지에 그 사실이 표시됩니다. 지상국은 여전히 영상을 받습니다. H.265 카메라의 녹화 파일은 H.265 파일입니다. 브라우저에서 재생되지 않으면 VLC로 재생하세요.

## 추가 설정

| 설정 | 기본값 | 값 | 참고 |
| --- | --- | --- | --- |
| **이름** | 비움 | 자유 입력 | 카메라 슬롯과 미리보기에 표시됩니다(예: *Gimbal*). |
| **연결** | **자동 (UDP, 이후 TCP)** | 자동, **UDP (가장 짧은 지연)**, **TCP (패킷 손실 없음)** | 드론이 카메라에서 영상을 받는 방식입니다. 카메라와 드론 사이에서 화면이 끊기면 TCP를 고르세요. |
| **버퍼** | **없음 (가장 짧은 지연)** | 없음, 100 ms, 300 ms, 1000 ms | 끊기는 카메라 영상을 부드럽게 합니다. 그만큼 지연이 늘어납니다. |

## 카메라가 응답하지 않을 때

드론은 네트워크 카메라를 기다리며 멈추지 않습니다. 부팅할 때 카메라가 응답하면 바로 스트림을 시작하고, 비행 중에 카메라가 끊기면 스스로 다시 연결합니다. 듀얼 스트림과 RC 전환을 쓸 때는 그동안 다른 카메라가 계속 스트리밍합니다. 카메라 행에 이유가 표시됩니다:

| 메시지 | 확인할 것 |
| --- | --- |
| 카메라 주소**에서 응답이 없습니다** | 케이블, 카메라 전원, 그리고 드론이 카메라와 같은 서브넷의 주소를 가지고 있는지. [카메라 연결하기](https://docs.uavmatrix.com/ko/uavcast-pro/camera/network-camera/#connect-the-camera)를 참고하세요. |
| **카메라가 로그인을 거부했습니다** | 사용자 이름과 비밀번호. |
| **카메라는 응답하지만 이 주소에는 영상이 없습니다** | IP 주소 뒤의 부분입니다. 카메라 모델마다 다릅니다. |
| **카메라가 응답했지만 제때 영상이 도착하지 않았습니다** | 다시 시도하세요. 계속 발생하면 **연결**을 TCP로 설정하세요. |
| **카메라가 사용할 수 없는 영상 형식을 보내고 있습니다** | 카메라 자체 설정에서 H.264 또는 H.265로 바꾸세요. |
| **카메라가 전송을 멈췄습니다** | 케이블과 카메라 전원. |

## 비밀번호

카메라 비밀번호는 드론에만 저장됩니다. 브라우저로 돌려보내지 않고 로그에도 쓰지 않으므로, 나중에 웹 인터페이스에서 읽을 수 없습니다. 바꾸려면 **편집**을 열고 새 비밀번호를 입력하세요. 입력란을 비워 두면 저장된 비밀번호가 유지되고, **삭제**를 누르면 지워집니다.

## 제한 사항

- 네트워크 카메라의 소리는 전달되지 않습니다. 소리가 필요하면 드론에 마이크를 추가하세요: [오디오](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/)를 참고하세요.
- 카메라는 자동으로 찾지 않습니다. 주소를 직접 입력하거나 카메라 모델을 고르세요.
- RTSP 카메라만 지원합니다. 다른 방식으로 보내는 카메라라면 [사용자 지정 파이프라인](https://docs.uavmatrix.com/ko/uavcast-pro/camera/custom-pipeline/)을 쓰세요.

## 관련 문서

- [카메라 설정](https://docs.uavmatrix.com/ko/uavcast-pro/camera/)
- [카메라 두 대: RC 전환과 듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)
- [녹화와 비행 리뷰](https://docs.uavmatrix.com/ko/uavcast-pro/camera/recordings/)
- [문제 해결: 지상국에 영상이 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/ko/uavcast-pro/camera/network-camera/
