# 서비스, 파일, 설치 프로그램 옵션

> UAVcast-Pro가 설치하는 systemd 서비스, 데이터베이스·로그·녹화 파일의 위치, 버전 설치 옵션, 유용한 SSH 명령어.

SSH로 장치에서 작업할 때 참고하세요. UAVcast-Pro를 이루는 서비스, 파일 위치, 특정 버전을 설치하는 방법을 정리했습니다.

## 서비스

UAVcast-Pro는 systemd 서비스 집합으로 실행됩니다. 각 서비스는 실패하면 스스로 재시작합니다.

| 서비스 | 역할 |
| --- | --- |
| `uavcast-web` | 웹 인터페이스(Node.js). **서버 포트**를 바꾸지 않았다면 80번 포트에서 듣습니다. |
| `uavcast-factory` | 백그라운드 API: 라이선스, 모뎀, VPN, 네트워크, 로그, 녹화 저장소, Fleet Manager 연결을 담당합니다. |
| `mavlink-manager` | 비행 컨트롤러 링크와 지상국으로 가는 텔레메트리 라우터입니다. 인터넷을 기다리지 않고 시작합니다. |
| `uavcast-camera` | 카메라 캡처, H.264 인코딩, UDP 영상 스트림을 담당합니다. 인터넷을 기다리지 않고 시작합니다. |
| `mediamtx` | 브라우저 미리보기, RTSP, 녹화를 위한 미디어 서버입니다. |
| `uavcast-ntrip` | RTK 보정 데이터를 위한 NTRIP 클라이언트입니다. |
| `uavcast-dns` | 동적 DNS 업데이터입니다. |
| `redis-server` | 다른 서비스가 의존하는 내부 메시지 버스입니다. |
| `zerotier-one`, `tailscaled` | 설치 프로그램이 설치한 VPN 클라이언트입니다. |

유용한 명령어:

```bash
sudo systemctl status uavcast-web            # 실행 중인가요?
sudo systemctl restart uavcast-camera        # 서비스 하나 재시작
journalctl -u mavlink-manager -f             # 서비스 로그를 실시간으로 보기
journalctl -u uavcast-web --since yesterday  # 최근 기록 읽기
```

## 파일과 폴더

모든 파일은 `/opt/uavcast-pro` 아래에 있습니다.

| 경로 | 내용 |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | 설정 데이터베이스(SQLite). **애플리케이션 → 데이터베이스 → 데이터베이스 백업**에서 백업합니다. |
| `/opt/uavcast-pro/logs/` | 서비스 로그. 자동으로 순환됩니다. **애플리케이션 → 로깅**에서 내려받을 수 있습니다. |
| `/opt/uavcast-pro/recordings/` | 내부 저장소의 카메라 녹화와 텔레메트리 로그입니다(**저장 위치**를 USB 드라이브나 다른 폴더로 지정하지 않았을 때). |
| `/opt/uavcast-pro/missions/` | 저장된 미션입니다. |
| `/opt/uavcast-pro/installer.log` | 마지막 설치의 로그입니다. |
| `/etc/systemd/system/uavcast-web.service` | 웹 인터페이스 서비스 파일. `SERVER_PORT`가 들어 있습니다. |

## 설치 프로그램 옵션

설치 프로그램은 명령 한 줄입니다. 설치를 복구하거나 업데이트하려면 언제든 다시 실행하세요.

```bash
# 최신 버전으로 설치 또는 업데이트
curl -fsSL https://install.uavmatrix.com | sudo bash

# 이 장치의 아키텍처에서 사용할 수 있는 버전 목록
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# 특정 버전 설치
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| 옵션 | 의미 |
| --- | --- |
| `-l` | 이 아키텍처(arm64 또는 amd64)에서 사용할 수 있는 버전 목록을 표시합니다. |
| `-b <version>` | 최신 버전 대신 지정한 버전을 설치합니다. |

설치 프로그램은 아키텍처와 OS를 확인하고, 시스템 패키지, ZeroTier, Tailscale, 카메라 패키지를 설치합니다. 또한 Raspberry Pi UART를 설정하고, 서비스를 구성한 뒤 웹 인터페이스를 시작합니다. 로그는 `/opt/uavcast-pro/installer.log`에 있습니다.

웹 인터페이스에서도 업데이트할 수 있습니다. **애플리케이션 → 애플리케이션 업데이트**에서 **업데이트할 버전 선택**으로 버전을 고른 뒤 **지금 업데이트**를 선택하세요.

## 연동 지점

UAVcast-Pro에는 공개 REST API가 없습니다. 연동하려면 다음을 사용하세요:

- 각 지상국 대상으로 보내는 **UDP 기반 MAVLink**(기본 포트 14550). MAVLink를 지원하는 모든 소프트웨어에서 쓸 수 있습니다.
- RTP/UDP(포트 5600) 또는 드론에서 나오는 RTSP(포트 8554)를 통한 **영상**. [VLC와 RTSP](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/vlc-and-rtsp/)를 참고하세요.
- 직접 가진 센서 값을 HTTP, UDP 또는 시리얼로 MAVLink 스트림에 넣는 **인젝터**. [인젝터](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/injectors/)를 참고하세요.

Source: https://docs.uavmatrix.com/ko/reference/services-and-files/
