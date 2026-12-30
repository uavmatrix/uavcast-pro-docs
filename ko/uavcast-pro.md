# UAVcast-Pro

> UAVcast-Pro 웹 인터페이스 안내: 대시보드, 비행 컨트롤러, 비행 지도, 지상국, 카메라, 모뎀, VPN, Fleet Manager 페어링, 사용자, 설정.

이 섹션은 UAVcast-Pro 웹 인터페이스의 모든 페이지를 앱 사이드바 순서대로 설명합니다. 각 페이지에서는 화면의 용도, 설정 방법, 기본값을 포함한 모든 설정을 확인할 수 있습니다. UAVcast-Pro가 처음이라면 [빠른 시작](https://docs.uavmatrix.com/ko/get-started/quick-start/)부터 보세요.

## 운영

[대시보드비행 컨트롤러, GPS, 링크, 영상, 전원 상태를 한눈에 보여 줍니다.](https://docs.uavmatrix.com/ko/uavcast-pro/dashboard/)[데이터 스트림MAVLink 값이나 센서 값을 위한 맞춤 실시간 대시보드.](https://docs.uavmatrix.com/ko/uavcast-pro/data-streams/)[비행 컨트롤러포트와 보드레이트를 자동으로 찾는 USB 또는 UART 링크, NTRIP/RTK, 인젝터.](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/)[비행 지도실시간 지도, 조종석 HUD, 무장/무장 해제, 모드, 미션, 무선, 인스펙터, 로그 분석.](https://docs.uavmatrix.com/ko/uavcast-pro/flight-map/)[지상국과 영상대상 설정과 함께 Mission Planner, QGroundControl, GStreamer, Android, VLC 설정 단계별 안내.](https://docs.uavmatrix.com/ko/uavcast-pro/ground-stations/)

## 연결

[모뎀HiLink 및 일반 4G/LTE 모뎀, APN 자동 설정.](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/cellular-modem/)[VPN직접 설정한 Tailscale이나 ZeroTier 네트워크, 4G에서도 텔레메트리와 영상이 동작하게 합니다.](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/vpn/)[동적 DNS호스트 이름이 드론의 공인 IP를 계속 가리키도록 유지합니다.](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/dynamic-dns/)[네트워크인터페이스와 Wi-Fi 또는 모뎀 우선순위.](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/networks/)

## 미디어

[카메라 설정CSI 및 USB 카메라, 해상도, 비트레이트, UDP로 보내는 저지연 H.264.](https://docs.uavmatrix.com/ko/uavcast-pro/camera/)[카메라 두 대RC 채널 전환 또는 듀얼 스트림.](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)[오디오미리보기와 지상국으로 보내는 마이크 소리.](https://docs.uavmatrix.com/ko/uavcast-pro/camera/audio/)[녹화드론에서 영상과 텔레메트리를 녹화하고 비행 리뷰를 제공합니다.](https://docs.uavmatrix.com/ko/uavcast-pro/camera/recordings/)

## 관리

[플리트 관리드론을 UAVmatrix Fleet Manager에 페어링합니다.](https://docs.uavmatrix.com/ko/uavcast-pro/fleet-pairing/)[사용자관리자 로그인과 읽기 전용 사용자.](https://docs.uavmatrix.com/ko/uavcast-pro/users/)[애플리케이션포트, 언어, 지원용 로그, 데이터베이스 백업과 복원.](https://docs.uavmatrix.com/ko/uavcast-pro/application-settings/)

## 포트 한눈에 보기

| 포트 | 방향 | 용도 |
| --- | --- | --- |
| TCP 80 | 브라우저 → 드론 | 웹 인터페이스(변경 가능) 및 HTTP 인젝터 |
| UDP 14550 | 드론 → 지상국 | MAVLink 텔레메트리(대상마다, 변경 가능) |
| UDP 5600 | 드론 → 지상국 | 영상, 카메라 1(대상마다, 변경 가능) |
| UDP 5601 | 드론 → 지상국 | 듀얼 스트림의 영상, 카메라 2(기본값은 Video Port + 1) |
| UDP 5602 | 드론 → 지상국 | 오디오(Video Port + 2) |
| TCP 8889, UDP 8189 | 브라우저 → 드론 | 실시간 미리보기(WebRTC 신호와 미디어) |
| TCP 8883 | 드론 → Fleet Manager | Fleet Manager 연결(TLS 위의 MQTT) |
| TCP 2101 | 드론 → NTRIP 캐스터 | RTK 보정(캐스터의 포트) |
| UDP 14600 | 센서 → 드론 | UDP 인젝터(기본값, 변경 가능) |

Source: https://docs.uavmatrix.com/ko/uavcast-pro/
