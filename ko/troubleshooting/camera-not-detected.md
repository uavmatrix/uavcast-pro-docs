# 카메라가 감지되지 않음

> UAVcast-Pro에 사용 가능한 카메라가 없다고 나오나요? CSI 리본 케이블, rpicam-hello, Ubuntu 카메라 지원, USB 카메라의 v4l2-ctl을 확인하세요.

**카메라 → 카메라 설정**의 **카메라 선택**에 **사용 가능한 카메라가 없습니다**가 표시되거나, 원하는 카메라가 목록에 없거나, **작업 로그**에 *No camera detected*가 나타날 수 있습니다.

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| Raspberry Pi CSI 카메라(리본 케이블)가 없음 | 케이블, 커넥터 또는 카메라 스택 문제 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/camera-not-detected/#check-1) |
| Ubuntu의 CSI 카메라 | Ubuntu에는 기본으로 Raspberry Pi 카메라 스택이 없음 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/camera-not-detected/#check-2) |
| USB 카메라가 없음 | Linux가 인식하지 못했거나 영상 캡처 장치가 아님 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/camera-not-detected/#check-3) |
| 카메라는 목록에 있지만 영상이 시작되지 않음 | 지원하지 않는 해상도이거나 다른 프로그램이 카메라를 사용 중 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/camera-not-detected/#check-4) |

## 점검 1: Raspberry Pi CSI 카메라

1. Pi의 전원을 끄고, 리본 케이블을 양쪽 끝 모두 다시 끼우세요. 이때 접점 방향을 맞추고 커넥터 래치를 닫으세요. Pi 5와 Pi Zero 2 W에는 더 좁은 22핀 케이블이 필요합니다.

2. 부팅한 뒤 Pi에서 다음을 실행하세요:

   ```bash
   rpicam-hello --list-cameras
   ```

   오래된 Raspberry Pi OS 이미지에서는 명령이 `libcamera-hello --list-cameras`입니다.

3. 여기에 카메라가 나오지 않으면 Linux가 카메라를 인식하지 못하는 것입니다. UAVcast-Pro에서 아무것도 바꾸기 전에 다른 케이블이나 카메라를 시도하세요.

4. 목록에 나오면 카메라 페이지에서 카메라를 재시작하고(**재시작**, 또는 **정지** 후 **시작**), **카메라 선택**을 다시 여세요. CSI 카메라는 각각 별도 항목으로 나타납니다. 예를 들어 *CSI Camera 0 - imx708 (libcamera)*처럼 표시됩니다.

> **CSI 카메라 두 대 사용 시**
>
> 카메라 두 대를 쓰려면 카메라 드라이버에 더 많은 메모리가 필요합니다. v6.2.2부터는 다중 카메라 구성에서 설치 프로그램이 `config.txt`의 CMA 메모리 할당량을 자동으로 올립니다. 두 번째 카메라를 나중에 추가했다면 설치 후 재부팅하세요.

## 점검 2: Ubuntu 또는 Debian의 CSI 카메라

UAVcast-Pro는 CSI 카메라에 `rpicam-vid`를 사용합니다. 설치 프로그램은 Raspberry Pi OS와 Debian에서 `rpicam-apps`(또는 `rpicam-apps-core`)를 설치합니다. Ubuntu에는 Raspberry Pi 카메라 스택이 패키지로 제공되지 않으며, 로그에는 *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*가 나타납니다.

CSI 카메라가 필요하다면 Raspberry Pi OS 64비트를 사용하세요. Ubuntu에서는 USB 카메라를 사용하세요.

## 점검 3: USB 카메라

1. 카메라를 컴퓨터에 직접 연결하세요. 전원이 없는 허브를 거치지 마세요.

2. 다음을 실행하세요:

   ```bash
   v4l2-ctl --list-devices
   ```

3. 카메라가 없으면 Linux가 인식하지 못한 것입니다. `lsusb`를 확인하고 다른 포트와 케이블을 시도하세요.

4. 목록에 나오면 카메라 페이지에서 **재시작**을 눌러 카메라를 다시 시작하고, **카메라 선택**을 다시 여세요.

대부분의 UVC 웹캠이 동작합니다. 예를 들어 Logitech C920과 C615가 있습니다. 인코더가 처리할 수 없는 형식만 출력하는 카메라나, 영상 캡처 장치가 아닌 장치(일부 캡처 카드)는 목록에 나타나지 않습니다.

## 점검 4: 목록에는 있지만 영상이 시작되지 않음

- 로그에 *Camera … does not support …x… - streaming at …x… instead*가 나오면 **해상도**에서 카메라가 지원하는 해상도를 고르세요.
- 카메라를 사용하는 다른 프로그램을 모두 닫으세요. 한 번에 한 프로그램만 카메라를 열 수 있습니다.
- **카메라를 사용할까요?** 옆에 *Insufficient permissions*가 표시되면 v6.5.2 이상으로 업데이트하세요. 이 버전에서 해결되었습니다.

## 아직 감지되지 않나요?

**모든 로그**를 선택한 상태로 [로그를 내려받고](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/), `rpicam-hello --list-cameras` 또는 `v4l2-ctl --list-devices`의 출력을 덧붙인 뒤, 모두 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요.

관련 문서: [카메라 설정](https://docs.uavmatrix.com/ko/uavcast-pro/camera/) · [지원 하드웨어](https://docs.uavmatrix.com/ko/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/camera-not-detected/
