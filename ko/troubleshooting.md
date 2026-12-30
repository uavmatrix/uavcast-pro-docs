# 문제 해결

> 영상이 나오지 않음, MAVLink 하트비트 없음, 모뎀과 VPN 문제, 라이선스 오류, Fleet Manager 페어링 문제를 해결하세요. 화면에 보이는 증상부터 시작해 점검 순서를 따르세요.

증상에서 시작하세요. 아래 각 페이지에는 현장에서 자주 생기는 순서대로 가능한 원인이 나오고, UAVcast-Pro와 Fleet Manager 화면에 표시된 정확한 이름을 사용하는 번호 매긴 점검 항목이 있습니다.

> **대시보드를 먼저 확인하세요**
>
> UAVcast-Pro에서 **대시보드**를 여세요. 상태 카드는 드론의 상태를 한 줄로 요약합니다(**모든 시스템 정상**, 또는 문제와 경고의 개수). 카드에는 **비행 컨트롤러**, **지상국**, **셀룰러**, **VPN**, **RTK 보정**, **영상**, **전원 공급** 행이 각각 있습니다. 보통 빨간색으로 표시된 첫 번째 행부터 확인하면 됩니다.

![상태 카드에 문제 2개가 표시된 UAVcast-Pro 대시보드: GPS 위치 고정 없음, VPN 연결 안 됨](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*대시보드 → 상태 카드. 문제가 있는 행은 빨간색으로 바뀌고 문제 개수 표시에 포함됩니다. 여기서는 GPS(위치 고정 없음)와 VPN(연결 안 됨)입니다.*

## 증상으로 찾기

| 보이는 증상 | 가능한 원인 | 이동할 곳 |
| --- | --- | --- |
| 텔레메트리는 들어오는데 QGroundControl이나 Mission Planner의 영상 영역이 검게 보임 | 해당 지상국의 **영상 사용**이 꺼져 있음, IP 잘못 입력, 또는 방화벽 | [지상국에 영상이 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-video-in-gcs/) |
| 영상이 멈추거나, 회색으로 번지거나, 몇 초씩 늦음 | 연결에 비해 비트레이트가 너무 높거나, 키프레임 간격이 너무 멂 | [영상이 끊기거나 지연될 때](https://docs.uavmatrix.com/ko/troubleshooting/choppy-or-delayed-video/) |
| 비행 컨트롤러 페이지에 **하트비트 없음**, **장치 대기 중** 또는 **보드레이트 감지 중**이 표시됨 | 케이블, 배선, 포트 또는 보드레이트 | [MAVLink 하트비트가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro에 비행 컨트롤러가 **연결됨**으로 나타나는데 지상국은 연결을 기다림 | 텔레메트리가 지상국으로 전송되지 않거나, 지상국이 수신 대기를 하지 않음 | [지상국에 텔레메트리가 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/) |
| **카메라 선택**에 **사용 가능한 카메라가 없습니다**라고 표시됨 | CSI 카메라 스택 누락, 리본 케이블 문제, 또는 USB 카메라가 인식되지 않음 | [카메라가 감지되지 않음](https://docs.uavmatrix.com/ko/troubleshooting/camera-not-detected/) |
| **잘못된 라이선스 키입니다**, **최대 활성화 수에 도달했습니다** 또는 **라이선스 활성화에 실패했습니다**가 표시됨 | 키 입력 오류, 남은 장치 슬롯 없음, 또는 인터넷 없음 | [라이선스가 활성화되지 않음](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/) |
| 모뎀에 신호와 통신사가 표시되지만 아무것도 불러오지 못함 | APN, 네트워크 우선순위 또는 SIM 데이터 | [모뎀에 인터넷이 없음](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/) |
| 설치 후 브라우저에서 `http://<device-ip>/`에 접속되지 않음 | 주소 오류, 서비스가 실행되지 않음, 또는 포트가 바뀜 | [웹 인터페이스가 열리지 않음](https://docs.uavmatrix.com/ko/troubleshooting/web-interface-wont-open/) |
| 설치 프로그램이 오류와 함께 멈춤 | 32비트 운영체제, 인터넷 없음, 또는 디스크 공간 부족 | [설치 실패](https://docs.uavmatrix.com/ko/troubleshooting/installation-fails/) |
| ZeroTier나 Tailscale에 연결됨으로 표시되지만 드론에 ping을 보내거나 열 수 없음 | 네트워크 멤버가 승인되지 않음, 잘못된 네트워크, 또는 지상국이 VPN에 연결되지 않음 | [VPN은 연결됐지만 드론에 닿지 않음](https://docs.uavmatrix.com/ko/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP 상태가 **보정 데이터 전송 중**이 아니거나, 고정 상태가 **RTK Fixed**가 되지 않음 | 캐스터 설정, GGA, 또는 RTK를 지원하지 않는 수신기 | [RTK 보정 데이터가 도착하지 않음](https://docs.uavmatrix.com/ko/troubleshooting/rtk-corrections-not-arriving/) |
| **전압이 너무 낮습니다 - 더 강력한 전원 공급 장치를 사용하세요** 또는 **감속됨 (발열 또는 전력)** 메시지가 표시됨 | 약한 전원 공급 장치나 케이블, 과열 | [저전압과 스로틀링](https://docs.uavmatrix.com/ko/troubleshooting/undervoltage-and-throttling/) |
| Fleet Manager에서 드론이 **오프라인**으로 표시됨 | 드론에 인터넷이 없음, MQTT 포트 차단, 또는 재페어링 필요 | [Fleet Manager에서 드론 오프라인](https://docs.uavmatrix.com/ko/troubleshooting/drone-offline-fleet-manager/) |
| **잘못된 페어링 코드입니다**, **만료된 페어링 코드입니다** 또는 **이 조직의 구성원 중 라이선스를 소유한 사람이 없습니다**가 나타남 | 코드를 잘못 입력했거나 너무 오래됨, 또는 라이선스가 조직 밖의 사람 소유임 | [페어링 코드가 잘못되었거나 만료됨](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/) |

## 그래도 해결되지 않나요?

1. [로그 파일을 수집하세요](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/). 다운로드 파일에는 설정과 하드웨어 상태를 담은 `diagnostics.txt`가 들어 있으므로, 지원팀이 따로 물어볼 필요가 없습니다.
2. 로그 파일을 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요. 이때 UAVcast-Pro 버전, 사용 중인 하드웨어, 이미 시도한 내용을 함께 알려 주세요. [UAVmatrix Discord](https://discord.gg/xwqMTXh)에서 질문할 수도 있습니다.

자주 묻는 질문에 대한 짧은 답은 [FAQ](https://docs.uavmatrix.com/ko/troubleshooting/faq/)에 있습니다.

Source: https://docs.uavmatrix.com/ko/troubleshooting/
