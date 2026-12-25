# QGroundControl이나 Mission Planner에 영상이 없을 때

> 텔레메트리는 들어오는데 QGroundControl이나 Mission Planner 영상이 검게 나온다면? 카메라, 영상 사용, 대상 IP, UDP 5600, 지상국 설정을 확인하세요.

텔레메트리가 들어오고 드론이 지도에 보이지만 영상 영역이 검게 남아 있거나, QGroundControl의 영상 창에 **WAITING FOR VIDEO**가 표시됩니다. 점검을 순서대로 따라가세요. 대부분의 경우 점검 2나 3에서 해결됩니다.

![ArduPilot 기체에 연결된 QGroundControl 비행 화면: 툴바에 Not Ready와 Stabilize가 보이고, 지도에는 웨이포인트 5개로 된 미션과 No GPS Lock for Vehicle이 표시되며, 왼쪽 아래 영상 창에 WAITING FOR VIDEO가 표시됨](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*QGroundControl에서 보이는 증상: 텔레메트리는 들어옵니다(툴바의 Not Ready, Stabilize, 이 벤치 설정에는 GPS가 없어서 No GPS Lock). 하지만 왼쪽 아래 영상 창에는 WAITING FOR VIDEO가 표시됩니다.*

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 지상국과 UAVcast-Pro 실시간 미리보기 모두에서 영상이 검게 나옴 | 드론에서 카메라가 실행되지 않고 있음 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-1) |
| 실시간 미리보기는 나오지만 지상국은 검은 화면 | 이 지상국의 영상 사용이 꺼져 있거나 IP가 잘못됨 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-2) |
| 집 Wi-Fi에서는 됐지만 4G에서는 검게 나옴 | 대상이 VPN IP 대신 로컬 IP를 사용함 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-2) |
| Windows에서 설정은 맞아 보이지만 여전히 검은 화면 | 방화벽이 포트 5600의 수신 UDP를 차단함 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl에는 영상이 나오지만 Mission Planner에는 나오지 않음 | Mission Planner에 GStreamer 소스가 설정되지 않음 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-4) |

## 점검 1: 드론에서 카메라가 스트리밍 중인지 확인

드론이 영상을 만들지 않으면 어떤 지상국 설정도 도움이 되지 않습니다.

1. UAVcast-Pro 웹 인터페이스를 열고 **카메라 → 카메라 설정**으로 가세요.
2. **카메라를 사용할까요?** 항목이 **예**인지, **카메라 선택**에서 카메라가 골라져 있는지 확인하세요.
3. 카메라가 실행 중인지 확인하세요. 대시보드의 **영상** 행에 **실행 중**이라고 나와야 합니다. 멈춰 있다면 카메라 페이지에서 **시작**을 누르세요(카메라가 실행 중일 때는 버튼이 **재시작**으로 바뀝니다).
4. **실시간 미리보기를 사용할까요?** 옵션을 켜고 **실시간 미리보기**를 확인하세요. 화면이 보이면 카메라는 정상이니 점검 2로 넘어가세요.
5. **카메라 선택**에 **사용 가능한 카메라가 없습니다**라고 나오면 [카메라가 감지되지 않음](https://docs.uavmatrix.com/ko/troubleshooting/camera-not-detected/)으로 가세요.

![CAM 1이 켜진 UAVcast-Pro 카메라 설정 페이지, 실시간 미리보기 패널에 No Video Available 표시](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*카메라 → 카메라 설정에서 CAM 1이 켜진 상태. 실시간 미리보기를 사용할까요? 항목을 체크하기 전까지 실시간 미리보기에는 No Video Available이 표시됩니다.*

> **미리보기는 지상국 스트림이 아닙니다**
>
> 브라우저 미리보기는 내장 미디어 서버(포트 8889의 WebRTC)를 거칩니다. 지상국은 UDP로 별도의 H.264 스트림을 받습니다. 미리보기가 된다는 것은 카메라가 동작한다는 뜻이지, UDP 스트림이 노트북까지 도달한다는 뜻은 아닙니다.

카메라 페이지의 **작업 로그**에 카메라가 어떤 해상도를 *does not support*라고 나오면, **해상도**에서 다른 값을 고르세요. UAVcast-Pro는 지원되는 가장 큰 크기로 바꾸고, 실제로 쓴 크기를 로그에 남깁니다.

## 점검 2: 지상국 대상 확인

UAVcast-Pro는 영상 옵션이 켜진 대상에만 영상을 보냅니다. 텔레메트리와 영상은 스위치가 따로 있으며, **새 대상에서는 둘 다 꺼져 있습니다**.

1. **지상국**에서 지상국 소프트웨어를 실행하는 컴퓨터의 카드를 찾으세요.
2. **엔드포인트 사용**과 **영상 사용**이 모두 켜져 있는지 확인하세요.
3. **대상 IP 또는 호스트**를 확인하세요. 드론에서 보이는 지상국 컴퓨터의 IPv4 주소여야 합니다. 호스트 이름은 받지 않습니다.
4. **영상 포트**가 `5600`이거나, 지상국이 듣고 있는 포트인지 확인하세요.
5. 필드는 벗어나거나 Enter를 누르면 저장됩니다. 초록색 체크 표시가 저장되었음을 알려 줍니다.

![영상 포트 5600과 영상 사용 스위치가 켜진 상태](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*지상국: 영상 사용이 켜져 있고 영상 포트가 5600인 대상.*

> **4G로 비행하나요? VPN IP를 쓰세요**
>
> 셀룰러 연결에서는 드론이 노트북의 로컬 주소(예: `192.168.1.20`)에 닿지 못합니다. 노트북이 VPN(Fleet Manager VPN, Tailscale 또는 ZeroTier)에서 가진 주소를 쓰세요. Windows에서는 `ipconfig`를 실행하고 Tailscale이나 ZeroTier 어댑터를 찾으세요.

Fleet Manager를 사용하나요? 스트림 바인딩을 추가하면 대상이 자동으로 만들어지며, 같은 지상국에 연결된 드론마다 포트가 따로 할당됩니다. 5600이 아니라 바인딩에 표시된 영상 포트를 확인하세요. [스트림 바인딩](https://docs.uavmatrix.com/ko/fleet-manager/network/stream-bindings/)을 참고하세요.

## 점검 3: 방화벽에서 UDP 5600 허용하기

영상은 수신 UDP 트래픽으로 도착합니다. Windows에서는 기본적으로 차단됩니다. 지상국이 예외를 요청해서 텔레메트리는 통과하더라도, 영상은 여전히 차단될 수 있습니다.

**Windows**

**PowerShell as Administrator**를 열고 다음을 실행하세요:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

ZeroTier와 Tailscale 어댑터는 *Public* 네트워크로 분류되는 경우가 많습니다. 이 방식으로 만든 규칙은 모든 프로필에 적용됩니다.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

macOS 방화벽은 사용자가 승인한 앱에 대해서만 수신 UDP를 허용합니다. QGroundControl을 처음 실행했을 때 *거부*를 눌렀다면, **시스템 설정 → 네트워크 → 방화벽 → 옵션**에서 다시 허용하세요.

## 점검 4: 지상국에서 영상 설정하기

**QGroundControl**

1. **Q** 아이콘을 클릭한 다음 **Application Settings**를 클릭하세요.
2. 영상 설정을 여세요(**Video**, 또는 이전 버전에서는 **General → Video**).
3. **Source**를 **UDP h.264 Video Stream**으로 설정하고, UDP 주소가 포트 `5600`을 쓰는지 확인하세요(최신 버전에서는 **UDP URL** `0.0.0.0:5600`, 이전 버전에서는 **UDP Port** `5600`).
4. 비행 화면으로 돌아가세요. 몇 초 안에 영상 타일에 화면이 나와야 합니다.

**Mission Planner**

Mission Planner는 HUD에 영상을 표시합니다. 계속 검은 화면이면 소스를 직접 설정하세요:

1. HUD를 마우스 오른쪽 버튼으로 클릭하고 **Video → Set GStreamer Source**를 선택하세요.
2. 아래 파이프라인을 붙여 넣고 확인하세요:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## 점검 5: 지상국 없이 스트림 테스트하기

이 방법은 지상국 소프트웨어를 제외합니다. 영상이 나오는 창이 열리면 드론, 네트워크, 방화벽은 정상이고 문제는 지상국 설정에 있습니다.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: Complete 설치 선택**
>
> GStreamer(MSVC 64비트 런타임)를 설치할 때 **Complete**를 선택하세요. Typical 설치에는 H.264 디코더가 빠져 있어서, 명령이 `no element "avdec_h264"`와 함께 실패합니다.

지상국을 다시 열기 전에 테스트를 닫으세요. 포트 5600은 한 번에 한 프로그램만 수신할 수 있습니다. 단계별 수신 설정은 [Mission Planner](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/mission-planner/)와 [QGroundControl](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/qgroundcontrol/)을 참고하고, GStreamer는 [Windows](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/gstreamer-macos/)에서 각각 설정하세요.

> **영상은 나오는데 4G에서 끊기나요?**
>
> [영상이 끊기거나 지연될 때](https://docs.uavmatrix.com/ko/troubleshooting/choppy-or-delayed-video/)를 참고하세요.

## 그래도 영상이 없나요?

목록에서 **카메라 서버**를 선택한 상태로 [로그를 내려받고](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/), UAVcast-Pro 버전, 카메라 모델, 사용 중인 지상국과 함께 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요.

관련 문서: [카메라 설정](https://docs.uavmatrix.com/ko/uavcast-pro/camera/) · [지상국](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/
