# 4G 영상이 끊기거나 지연되거나 회색으로 나올 때

> LTE나 VPN에서 UAVcast-Pro 영상이 끊기고 회색 얼룩과 지연이 생길 때, 비트레이트, 해상도, FPS, 스트림 복구 속도를 연결 상태에 맞게 조절하는 방법.

화면은 들어오지만 끊기거나, 멈추거나, 회색 블록이 화면에 번지거나, 몇 초씩 뒤처집니다. 거의 항상 스트림이 연결이 감당할 수 있는 것보다 많은 데이터를 요구하거나, 인코더가 키프레임을 너무 드물게 보내서 손실된 패킷을 복구하지 못하는 경우입니다.

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 회색이나 녹색 얼룩이 1–2초 뒤에 사라짐 | 패킷 손실이 있고, 복구할 키프레임이 너무 적음 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/choppy-or-delayed-video/#check-2) |
| Wi-Fi에서는 부드럽지만 LTE에서는 끊기거나 멈춤 | 셀룰러 업링크가 감당할 수 있는 것보다 높은 비트레이트 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/choppy-or-delayed-video/#check-1) |
| 로컬 네트워크에서도 끊김 | 드론의 CPU 한계, 또는 지상국이 충분히 빠르게 디코딩하지 못함 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/choppy-or-delayed-video/#check-3) |
| 영상이 드론보다 몇 초 뒤처짐 | 브라우저 미리보기를 보고 있거나, 지상국이 버퍼링함 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/choppy-or-delayed-video/#check-4) |

## 점검 1: 비트레이트와 해상도 낮추기

셀룰러 업링크는 다운로드 속도보다 훨씬 느리고, 드론이 기지국 사이를 이동하면서 달라집니다. 낮게 시작해서 조금씩 올리세요.

1. **카메라 → 카메라 설정**으로 가세요.
2. **해상도**를 1280×720 이하로 설정하세요.
3. **FPS를 선택하세요**에서 15 또는 20을 고르세요.
4. **비트레이트:** 슬라이더를 약 1000–1500 kbps로 옮기세요. `0`은 자동을 뜻합니다.
5. 값을 바꾸면 설정이 바로 저장되고 카메라에 적용됩니다.
6. 확인하려는 경로로 비행하거나 주행하세요. 잘 버티면 한 번에 값 하나씩 올리세요.

![Resolution, Select FPS, Bitrate, Stream Recovery Rate가 보이는 카메라 설정 카드](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*카메라 → 카메라 설정: 연결에 맞춰 조절할 값은 해상도, FPS 선택, 비트레이트, 스트림 복구 속도입니다.*

> **링크가 실제로 얼마나 감당하나요?**
>
> **대시보드 → 네트워크 트래픽**에 인터페이스별 실시간 TX 속도가 표시됩니다. 어떤 비트레이트를 설정하든 모뎀 인터페이스가 같은 상한에 머문다면, 그 상한이 바로 업링크입니다.

## 점검 2: 스트림 복구 속도 올리기

회색 덮개는 손실된 패킷 때문에 생깁니다. 디코더는 다음 키프레임에서만 화면을 복구할 수 있습니다. **스트림 복구 속도**는 키프레임을 얼마나 자주 보낼지 정합니다.

1. **카메라 → 카메라 설정**에서 **스트림 복구 속도**를 찾으세요.
2. 슬라이더를 **자동**에서 **초고속** 쪽으로 옮기세요. 키프레임 사이의 프레임 수가 적을수록 화면이 더 빨리 복구되지만 대역폭을 더 씁니다. **대역폭 절약** 쪽은 대역폭을 아끼지만 복구가 느립니다. 슬라이더 아래 힌트(예: *VPN/WiFi에 적합*)가 각 위치가 어떤 환경에 맞는지 알려 줍니다.
3. 저장한 뒤 비교하세요. 연결이 아주 느리다면 빠른 복구 속도와 낮은 비트레이트(점검 1)를 함께 쓰세요.

**자동**일 때 UAVcast-Pro는 1초에 키프레임 하나를 보냅니다(*FPS* 프레임마다 하나, FPS가 자동이면 30프레임마다 하나).

## 점검 3: CPU 부하 확인

UAVcast-Pro는 H.264를 소프트웨어로 인코딩합니다. Raspberry Pi Zero 2 W에서, 또는 카메라 두 대를 동시에 스트리밍하면 CPU가 부족해질 수 있습니다.

1. **카메라 → 카메라 설정**을 열고 **시스템 부하** 카드를 확인하세요.
2. **CPU가 한계에 가깝습니다. 해상도 또는 비트레이트를 낮추세요.** 메시지가 표시되면 그 말대로 하세요.
3. **듀얼 스트림**을 켠 상태라면 한 스트림의 해상도나 비트레이트를 낮추거나, 두 번째 스트림을 끄세요.
4. **대시보드**의 **전원 공급** 아래에 **감속됨 (발열 또는 전력)** 표시가 있는지 확인하세요. 스로틀링된 CPU는 인코딩이 느려집니다. [저전압과 스로틀링](https://docs.uavmatrix.com/ko/troubleshooting/undervoltage-and-throttling/)을 참고하세요.

## 점검 4: 지금 보고 있는 스트림 구분하기

브라우저의 **실시간 미리보기**와 **비행 지도**의 영상 창은 내장 미디어 서버를 거치므로 지연이 생깁니다. 이들은 설정용이며 비행 중에 보는 용도가 아닙니다. 지상국으로 가는 스트림은 UDP로 곧바로 전달되므로 지연이 훨씬 적습니다.

지상국 자체에서 지연이 생긴다면:

- QGroundControl에서는 영상 설정에서 저지연 모드가 켜져 있는지 확인하세요.
- GStreamer 파이프라인에서는 [테스트 명령](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/#check-5)처럼 영상 싱크에 `sync=false`를 쓰세요.
- VPN을 쓰는 경우, ZeroTier나 Tailscale이 중계를 거치지 않고 드론에 직접 연결되는지 확인하세요. Tailscale은 사용 중인 중계를 **가상 사설망 (VPN)** 페이지의 **중계** 항목에 표시합니다.

## 점검 5: 이동통신 신호 확인

**모뎀**으로 가서 **모뎀 정보** 아래의 **신호 품질**과 **통신 기술**을 확인하세요. 신호가 약하거나 LTE에서 3G로 떨어지면 업링크가 끊깁니다. 모뎀을 비행 컨트롤러, ESC, 전원선에서 떨어뜨려 놓거나, 외장 안테나가 달린 모뎀을 사용하세요.

## 그래도 끊기나요?

[로그를 내려받고](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/)(**카메라 서버**, 최근 30분) **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요. 이때 카메라 모델, 해상도, FPS, 비트레이트, 비행하는 연결 종류도 함께 알려 주세요.

관련 문서: [카메라 설정](https://docs.uavmatrix.com/ko/uavcast-pro/camera/) · [셀룰러 모뎀](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/choppy-or-delayed-video/
