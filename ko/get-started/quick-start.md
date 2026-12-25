# 빠른 시작

> MAVLink 비행 컨트롤러를 UAVcast-Pro에 연결하고 Mission Planner나 QGroundControl에서 텔레메트리와 실시간 영상을 받으세요. 먼저 로컬 네트워크에서, 그다음 4G/LTE로 진행합니다.

이 가이드는 UAVcast-Pro가 설치된 드론에서 실시간 텔레메트리와 영상을 Mission Planner나 QGroundControl로 받을 때까지 안내합니다. 문제가 생길 요소가 적은 로컬 네트워크에서 먼저 진행한 뒤 4G/LTE로 전환합니다. 로컬 부분은 약 10분이 걸립니다.

## 시작하기 전에

- UAVcast-Pro가 설치되어 있고 장치를 재부팅한 상태여야 합니다. [설치](https://docs.uavmatrix.com/ko/get-started/installation/)를 참고하세요.
- 라이선스 키가 필요합니다. [라이선스와 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)를 참고하세요.
- 비행 컨트롤러가 USB 또는 TELEM 포트로 동반 컴퓨터에 연결되어 있고 전원이 들어와 있어야 합니다.
- 카메라 (선택 사항).
- Mission Planner 또는 QGroundControl을 설치한 노트북이 드론과 **같은 네트워크**에 있어야 합니다. 노트북의 IP 주소를 확인하세요(Windows에서는 `ipconfig`, Linux에서는 `ip a`, macOS에서는 **시스템 설정 → 네트워크**).

## 1. 라이선스 활성화

> 드론을 활성화하려면 UAVcast-Pro 라이선스가 필요합니다. UAVmatrix 스토어에서 구매하세요.
>
> [UAVcast-Pro 구매](https://uavmatrix.com/ko/checkout) · [요금제와 가격 보기](https://uavmatrix.com/ko/products)

1. 브라우저에서 `http://<drone-ip>`를 여세요. **애플리케이션**이 열립니다.
2. **라이선스 키 입력** 칸에 키를 붙여 넣고 **확인**을 선택하세요.

사이드바가 열립니다. 이제 **사용자**로 이동해 **사용자 추가**를 선택하고 관리자 계정을 만드세요. 그래야 네트워크의 누구든 웹 인터페이스를 열 수 있는 상태가 되지 않습니다.

## 2. 비행 컨트롤러 연결

1. **비행 컨트롤러 → 연결**로 이동하세요.
2. **링크 유형** 아래에서 배선에 맞게 **USB** 또는 **UART / Serial**을 고르세요.
3. **포트**와 **전송 속도**는 **자동**으로 두세요.
4. 상태 패널에 **링크 중지됨**이 보이면 **연결**을 선택하세요.
5. 상태가 **연결됨**으로 바뀔 때까지 기다리세요. **MAVLink 정보**에 기체 종류, 비행 모드, GPS, 배터리가 채워지고 상단 바에 **FC 연결됨**이 표시됩니다.

![비행 컨트롤러 연결 페이지. USB로 연결됨 상태, 네 단계가 모두 통과한 연결 확인 패널, MAVLink 검사기가 표시되어 있습니다](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*정상 동작하는 USB 링크가 있는 비행 컨트롤러 → 연결 화면입니다.*

**장치 대기 중**, **보드레이트 감지 중**, **하트비트 없음**에서 멈췄나요? **자동 감지**를 선택하고 **연결 확인** 패널을 읽어 보세요. 패널이 가장 먼저 잘못된 항목을 알려 줍니다. 자세한 내용은 [비행 컨트롤러](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/)를 참고하세요.

## 3. 텔레메트리와 영상을 노트북으로 보내기

1. **지상국**으로 이동하세요. 비어 있는 대상 카드가 이미 하나 있습니다.
2. **이름**에 예를 들어 `Laptop`처럼 입력하세요.
3. **대상 IP 또는 호스트**에 노트북의 IPv4 주소(예: `192.168.1.20`)를 입력하고 Enter를 누르세요. 녹색 체크가 보이면 저장된 것입니다.
4. **텔레메트리 포트**는 `14550`, **영상 포트**는 `5600`으로 그대로 두세요.
5. **텔레메트리 사용**을 켜세요.
6. 카메라가 있다면 **영상 사용**을 켜세요.

입력한 값은 칸을 벗어날 때 자동으로 저장됩니다. 저장 버튼은 없습니다.

## 4. 카메라 시작하기

카메라가 없다면 이 단계는 건너뛰세요.

1. **카메라 → 카메라 설정**으로 이동하세요.
2. **카메라를 사용할까요?** 항목을 **예**로 설정하세요.
3. **CAM 1** 슬롯을 클릭하고 카메라를 고르세요. 예: *Raspberry Pi Camera - imx708 (CSI)* 또는 USB 웹캠.
4. **카메라 설정**에서 **해상도**를 고르세요. `1280x720` 또는 카메라가 지원하는 가장 가까운 크기로 시작하세요.
5. **FPS를 선택하세요**는 **자동**으로, **비트레이트**는 `0`(자동)으로 두세요.
6. **스트림 설정**에서 **실시간 미리보기를 사용할까요?** 항목을 체크하고 **시작**을 선택하세요. **실시간 미리보기**에 화면이 나타납니다.

## 5. 지상국 열기

**QGroundControl**

QGroundControl은 기본적으로 UDP 14550을 듣기 때문에, 몇 초 안에 드론이 저절로 나타납니다.

영상을 설정하려면 **Q** 아이콘 → **Application Settings** → **Video**로 가세요(이전 버전에서는 **General**의 **Video** 섹션). **Source**를 **UDP h.264 Video Stream**으로 설정하고 기본 UDP 포트 `5600`을 그대로 두세요. 영상은 Fly 화면에 표시됩니다.

**Mission Planner**

오른쪽 위 모서리에서 **UDP**를 고르고 **Connect**를 선택한 뒤 포트 `14550`을 확인하세요.

![UDP로 연결된 Mission Planner Flight Data 화면. 오른쪽 위 연결 상자에 UDP, 링크 UDP14550-1-QUADRO, DISCONNECT 버튼이 보이고, HUD에는 DISARMED, Unhealthy AHRS, GPS: No Fix가 표시됩니다](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*UDP 14550으로 연결된 Mission Planner입니다. 오른쪽 위 연결 상자에 링크와 DISCONNECT가 보입니다. GPS가 없는 테스트 환경이라 HUD에 Unhealthy AHRS와 GPS: No Fix가 표시됩니다.*

영상을 보려면 HUD를 마우스 오른쪽 버튼으로 클릭 → **Video** → **Set GStreamer Source**를 선택하고, 아래 내용을 붙여 넣으세요:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

스크린샷과 해결 방법이 담긴 전체 안내는 다음을 참고하세요: [Mission Planner](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/qgroundcontrol/), [안드로이드](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/android/), 그리고 [Windows](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-macos/)용 GStreamer.

> **Windows 방화벽**
>
> 앱이 예외를 요청하지 않으면 Windows는 수신 UDP를 차단합니다. 텔레메트리나 영상이 도착하지 않는다면 **개인 네트워크와 공용 네트워크** 모두에서 Mission Planner 또는 QGroundControl이 방화벽을 통과하도록 허용하거나, UDP 14550과 5600 포트를 여세요.

이제 로컬 네트워크에서 텔레메트리와 영상을 받고 있습니다. 대시보드의 **지상국** 항목에 *전송 중 · … packets/s*가 표시됩니다.

## 6. 4G/LTE로 비행하기

이동통신망에서는 드론에 노트북이 접근할 수 있는 주소가 없으므로, 둘 다 같은 VPN에 참여합니다. Fleet Manager VPN은 라이선스에 포함되어 있습니다.

1. 모뎀을 꽂으세요. **모뎀**에서 **모뎀 유형**을 **HiLink** 또는 **기존 방식 (PPP)** 중 하나로 설정하세요. **액세스 포인트 이름 (APN, 선택 사항)** 칸은 비워 두세요. UAVcast-Pro가 APN을 찾습니다. [이동통신 모뎀](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/cellular-modem/)을 참고하세요.
2. [Fleet Manager](https://fleet-manager.uavmatrix.com/)에 로그인하고 **네트워크**를 열어, 아직 켜져 있지 않다면 **VPN 네트워크 사용**을 선택하세요.
3. 드론을 페어링하세요. UAVcast-Pro에서 **관리 → 플리트 관리 → Fleet Manager에 연결**로 가세요. 그다음 Fleet Manager의 **편대 → 장치 페어링**에서 코드를 입력하세요. **이 UAV에 VPN 사용**은 체크된 상태로 두세요.
4. 노트북을 VPN에 연결하세요. Tailscale을 설치하고, Fleet Manager의 **네트워크** 페이지에서 **GCS 연결 명령**을 실행한 뒤, 노트북을 **지상 관제소 (GCS)** 유형으로 표시하세요.
5. **네트워크 → 스트림 바인딩**에서 드론에서 노트북으로 가는 바인딩을 추가하세요. Fleet Manager가 대상 정보를 드론에 보내며, **포트** 열에 수신할 포트가 표시됩니다.
6. **네트워크**에서 **모뎀 우선 (실외 모드)** 옵션을 선택하세요. 그러면 Wi-Fi가 끊길 때 트래픽이 모뎀으로 전송됩니다.

전체 안내는 [4G로 가시권 밖 비행하기](https://docs.uavmatrix.com/ko/guides/bvlos-4g/)를 참고하세요. 직접 운영하는 Tailscale이나 ZeroTier 네트워크가 이미 있다면, 드론과 노트북을 그 네트워크에 참여시키고 노트북의 VPN IP를 대상으로 사용하세요. [VPN](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)을 참고하세요.

> **LTE로 비행하기 전에 GCS 페일세이프를 설정하세요**
>
> 이동통신 링크는 끊어질 수 있습니다. 비행 컨트롤러에 GCS 페일세이프가 설정되어 있는지 확인하세요(ArduPilot에서는 `FS_GCS_ENABLE`, PX4에서는 `NAV_DLL_ACT`). 상단 바에 **GCS 페일세이프를 켰습니다** 또는 **GCS 페일세이프를 껐습니다**가 표시됩니다.

## 다음 단계

- [카메라 두 대, RC 전환, 듀얼 스트림](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)
- [비행마다 드론에 녹화하기](https://docs.uavmatrix.com/ko/uavcast-pro/camera/recordings/)
- [NTRIP으로 4G에서 RTK 보정 받기](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/ntrip-rtk/)
- [Fleet Manager에 드론 페어링하기](https://docs.uavmatrix.com/ko/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ko/get-started/quick-start/
