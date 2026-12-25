# 포트와 프로토콜

> UAVcast-Pro와 Fleet Manager가 쓰는 모든 포트: MAVLink UDP 14550, 영상 UDP 5600, 카메라 2와 오디오, 웹, 미리보기, RTSP, NTRIP, MQTT 8883.

지상국, 드론 네트워크, 회사 네트워크에서 방화벽을 설정할 때 이 페이지를 사용하세요. 기본값을 표시했으며, 포트를 바꿀 수 있는 경우에는 설정 이름도 함께 적었습니다.

## 지상국: 들어오는 트래픽

UAVcast-Pro는 텔레메트리와 영상을 각 지상국으로 **보냅니다**. 지상국은 들어오는 UDP만 허용하면 됩니다. 드론에서 이를 위해 수신 대기할 필요는 없습니다.

| 포트 (기본값) | 프로토콜 | 내용 | 설정 |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink 텔레메트리. GCS가 응답하면 양방향 | **지상국 → 텔레메트리 포트** |
| **5600** | UDP | 영상: 페이로드 타입 96의 RTP에 담긴 H.264 | **영상 포트** |
| **영상 포트 + 1** (5601) | UDP | **듀얼 스트림**이 켜져 있을 때의 카메라 2 영상 | **영상 포트 (카메라 2)** (비워 두면 영상 포트 + 1) |
| **영상 포트 + 2** (5602) | UDP | 오디오: RTP에 담긴 Opus(페이로드 타입 97) 또는 AAC(98). **오디오를 지상국으로 전송**이 켜져 있을 때 | 영상 포트를 따릅니다 |

> **TCP 5760은 닫혀 있습니다**
>
> v6.5.0부터 텔레메트리 라우터는 TCP 5760을 듣지 않습니다. 지상국은 추가한 대상으로 UDP를 통해 연결합니다.

**Fleet Manager 스트림 바인딩을 쓰면**, 지상국에 처음 바인딩된 드론은 5600/14550을 사용합니다. 추가로 바인딩된 드론마다 자체 포트 묶음을 받으며, 영상 포트 뒤에는 카메라 2와 오디오를 위한 자리가 있고 텔레메트리 포트도 하나 있습니다. 각 바인딩의 포트를 확인하세요.

## 드론: 연결할 서비스

| 포트 | 프로토콜 | 내용 | 비고 |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | 웹 인터페이스 | **애플리케이션 → 설정 → 서버 포트**에서 변경합니다(80 이상). |
| **8889** | TCP (HTTP) | 브라우저의 실시간 미리보기(WebRTC) | **카메라 → 실시간 미리보기**와 비행 지도의 영상 창에서 사용합니다. |
| 8189 | UDP | 실시간 미리보기용 WebRTC 미디어 | 미디어 서버 기본값. |
| **9996** | TCP (HTTP) | 녹화 재생 | 녹화 라이브러리와 비행 분석 재생기에서 사용합니다. |
| **8554** | TCP (RTSP) | 카메라 스트림의 RTSP 복사본(`/camera`, `/camera2`) | 실시간 미리보기나 녹화가 켜져 있는 동안 사용할 수 있습니다. |
| 8888 | TCP (HTTP) | 카메라 스트림의 HLS 복사본 | 웹 인터페이스에서는 사용하지 않습니다. |
| HTTP 인젝터 | TCP (HTTP) | `http://<drone>/api/inject/<token>` | 웹 인터페이스 포트에서 제공됩니다. [인젝터](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/injectors/)를 참고하세요. |
| UDP 인젝터 | UDP | 원하는 포트 (14600이 안전한 기본값) | **비행 컨트롤러 → 인젝터**에서 인젝터마다 설정합니다. |

VPN을 통할 때는 이 포트들이 드론의 VPN 주소에서 접근 가능해야 합니다. 이동통신 쪽에서는 포트 포워딩이 필요 없습니다.

## 드론: 나가는 트래픽

드론이 이 연결들을 직접 엽니다. 웹 트래픽만 허용하는 네트워크에서는 일부가 차단됩니다.

| 대상 | 포트 | 프로토콜 | 내용 |
| --- | --- | --- | --- |
| 지상국 | 14550, 5600 (+1, +2) | UDP | 텔레메트리, 영상, 오디오 |
| `uavmatrix.com` | 443 | HTTPS | 라이선스 활성화와 주기적 확인 |
| `install.uavmatrix.com` | 443 | HTTPS | 설치 프로그램과 업데이트 |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Fleet Manager 페어링 |
| Fleet Manager 브로커 | **8883** | TLS를 쓰는 MQTT (클라이언트 인증서) | Fleet Manager 상태, 텔레메트리, 명령 |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Fleet Manager VPN 로그인 서버 |
| 사용하는 NTRIP 캐스터 | 2101 (또는 설정한 값) | TCP, 선택적 TLS | RTCM 보정 데이터 |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (및 443 대체 포트) | UDP | VPN 터널 |
| 사용하는 DNS 제공업체 | 443 | HTTPS | 동적 DNS 업데이트 |

## 드론 내부 (로컬 전용)

다음 포트는 UAVcast-Pro 서비스끼리 사용하며, 방화벽 규칙이 필요하지 않습니다:

| 포트 | 내용 |
| --- | --- |
| 6379 | Redis, 내부 메시지 버스 |
| 12550, 12551 | UAVcast-Pro 앱과 NTRIP 클라이언트로 가는 텔레메트리 라우터 |
| 8090 | 인젝터 HTTP 수신기(80번 포트의 `/api/inject/…`를 거쳐 접근) |
| 9997 | 미디어 서버 API |
| 5000 | 웹 인터페이스가 사용하는 UAVcast-Pro 백그라운드 서비스 API |

## 지상국의 방화벽 규칙

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

다른 텔레메트리나 영상 포트를 쓰거나, Fleet Manager 스트림 바인딩으로 여러 드론을 쓴다면 포트를 더 추가하세요.

Source: https://docs.uavmatrix.com/ko/reference/ports-and-protocols/
